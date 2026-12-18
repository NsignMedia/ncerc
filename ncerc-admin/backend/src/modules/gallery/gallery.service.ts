import { FilterQuery, Types } from 'mongoose';
import { ApiError } from '../../utils/ApiError';
import { andFilters, escapeRegex, paginationMeta } from '../../utils/query';
import { slugify } from '../../utils/slugify';
import { Gallery, GalleryDoc, GalleryLean, GalleryStatus, IGallery } from './gallery.model';
import {
    CreateGalleryInput,
    ListGalleryQuery,
    ListPublicGalleryQuery,
    UpdateGalleryInput,
} from './gallery.validation';

type Timestamped = { createdAt: Date; updatedAt: Date };

const uniqueSlug = async (title: string): Promise<string> => {
    const base = slugify(title);
    let slug = base;
    let n = 1;
    while (await Gallery.exists({ slug })) slug = `${base}-${++n}`;
    return slug;
};

const toAdminDTO = (g: GalleryLean & Timestamped) => {
    const { _id, __v, ...rest } = g as GalleryLean & Timestamped & { __v?: number };
    return { id: String(_id), ...rest };
};

const toPublicDTO = (g: GalleryLean) => ({
    id: String(g._id),
    title: g.title,
    slug: g.slug,
    category: g.category,
    date: g.date,
    coverImage: { url: g.coverImage.url },
    images: (g.images ?? []).map((i) => ({ url: i.url, alt: i.alt ?? '' })),
    photoCount: g.images?.length ?? 0,
    isFeatured: g.isFeatured,
    publishedAt: g.publishedAt ?? null,
});

/* ---------------------------- admin ---------------------------- */
export const listGalleries = async (query: ListGalleryQuery) => {
    const { status, search, page, limit } = query;
    const conditions: FilterQuery<IGallery>[] = [];
    if (status) conditions.push({ status });
    if (search) {
        const rx = new RegExp(escapeRegex(search), 'i');
        conditions.push({ $or: [{ title: rx }, { category: rx }] });
    }
    const filter = andFilters(conditions);

    const [items, total] = await Promise.all([
        Gallery.find(filter)
            .sort({ sortOrder: 1, createdAt: -1 })
            .skip((page - 1) * limit)
            .limit(limit)
            .lean<(GalleryLean & Timestamped)[]>(),
        Gallery.countDocuments(filter),
    ]);
    return { items: items.map(toAdminDTO), pagination: paginationMeta(page, limit, total) };
};

export const getGallery = async (id: string) => {
    const g = await Gallery.findById(id).lean<GalleryLean & Timestamped>();
    if (!g) throw new ApiError(404, 'Gallery not found');
    return toAdminDTO(g);
};

export const createGallery = async (userId: string, input: CreateGalleryInput) => {
    const g = await Gallery.create({
        ...input,
        slug: await uniqueSlug(input.title),
        createdBy: userId,
        updatedBy: userId,
        publishedAt: input.status === 'published' ? new Date() : null,
    });
    return getGallery(g.id);
};

const load = async (id: string): Promise<GalleryDoc> => {
    const g = await Gallery.findById(id);
    if (!g) throw new ApiError(404, 'Gallery not found');
    return g;
};

const applyStatus = (g: GalleryDoc, status: GalleryStatus) => {
    g.status = status;
    if (status === 'published' && !g.publishedAt) g.publishedAt = new Date();
};

export const updateGallery = async (id: string, userId: string, input: UpdateGalleryInput) => {
    const g = await load(id);
    const { status, ...fields } = input;
    g.set(fields); // slug is NOT regenerated, so URLs never break
    if (status) applyStatus(g, status);
    g.updatedBy = new Types.ObjectId(userId);
    await g.save();
    return getGallery(g.id);
};

export const addImages = async (id: string, userId: string, images: { url: string; alt?: string }[]) => {
    const g = await load(id);
    g.images.push(...images);
    g.updatedBy = new Types.ObjectId(userId);
    await g.save();
    return getGallery(g.id);
};

export const updateGalleryStatus = async (id: string, userId: string, status: GalleryStatus) => {
    const g = await load(id);
    applyStatus(g, status);
    g.updatedBy = new Types.ObjectId(userId);
    await g.save();
    return getGallery(g.id);
};

/** Deletes the database record only. Files in S3 are not touched. */
export const deleteGallery = async (id: string) => {
    const g = await load(id);
    await g.deleteOne();
};

/* ---------------------------- public ---------------------------- */
export const listPublishedGalleries = async (query: ListPublicGalleryQuery) => {
    const { category, page, limit } = query;
    const conditions: FilterQuery<IGallery>[] = [{ status: 'published' }];
    if (category) conditions.push({ category });
    const filter = andFilters(conditions);

    const [items, total] = await Promise.all([
        Gallery.find(filter)
            .sort({ sortOrder: 1, publishedAt: -1 })
            .skip((page - 1) * limit)
            .limit(limit)
            .lean<GalleryLean[]>(),
        Gallery.countDocuments(filter),
    ]);
    return { items: items.map(toPublicDTO), pagination: paginationMeta(page, limit, total) };
};

export const getPublishedGallery = async (slug: string) => {
    const g = await Gallery.findOne({ slug, status: 'published' }).lean<GalleryLean>();
    if (!g) throw new ApiError(404, 'Gallery not found');
    return toPublicDTO(g);
};