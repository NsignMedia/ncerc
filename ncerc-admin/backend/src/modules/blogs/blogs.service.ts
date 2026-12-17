import { FilterQuery, Types } from 'mongoose';
import { deleteImage } from '../../config/cloudinary';
import { hasPermission, PERMISSIONS } from '../../constants/permissions';
import { ApiError } from '../../utils/ApiError';
import { andFilters, escapeRegex, paginationMeta } from '../../utils/query';
import { slugify } from '../../utils/slugify';
import { Blog, BlogDoc, BlogLean, BlogStatus, IBlog } from './blogs.model';
import { CreateBlogInput, ListBlogsQuery, UpdateBlogInput } from './blogs.validation';

type Viewer = Express.User;
type Timestamped = { createdAt: Date; updatedAt: Date };

// ---------- helpers ----------
const ownerIdOf = (b: { createdBy: unknown }): string => {
    const c = b.createdBy as { _id?: Types.ObjectId } | Types.ObjectId;
    return String((c as { _id?: Types.ObjectId })?._id ?? c);
};

const canModify = (viewer: Viewer, b: { createdBy: unknown }): boolean =>
    hasPermission(viewer.role, PERMISSIONS.BLOGS_MANAGE_ANY) ||
    (hasPermission(viewer.role, PERMISSIONS.BLOGS_MANAGE_OWN) && ownerIdOf(b) === viewer.id);

const assertCanModify = (viewer: Viewer, b: { createdBy: unknown }) => {
    if (!canModify(viewer, b)) throw new ApiError(403, 'You can only edit or delete your own blogs');
};

const uniqueSlug = async (title: string): Promise<string> => {
    const base = slugify(title);
    let slug = base;
    let n = 1;
    while (await Blog.exists({ slug })) slug = `${base}-${++n}`;
    return slug;
};

type ImageHolder = {
    coverImage?: { publicId?: string } | null;
    sections?: { image?: { publicId?: string } | null }[];
};

/** Every Cloudinary publicId used by a blog (cover + section images). */
const publicIdsOf = (b: ImageHolder): string[] =>
    [...new Set([b.coverImage?.publicId, ...(b.sections ?? []).map((s) => s.image?.publicId)].filter(Boolean))] as string[];

const toAdminDTO = (b: BlogLean & Timestamped, viewer: Viewer) => {
    const { _id, createdBy, updatedBy, __v, ...rest } = b as BlogLean & Timestamped & { __v?: number };
    const dto: Record<string, unknown> = { id: String(_id), ...rest, canEdit: canModify(viewer, b) };
    if (hasPermission(viewer.role, PERMISSIONS.BLOGS_VIEW_AUDIT)) {
        dto.createdBy = createdBy;
        dto.updatedBy = updatedBy;
    }
    return dto;
};

const findLean = (id: string | Types.ObjectId, viewer: Viewer) => {
    const q = Blog.findById(id);
    if (hasPermission(viewer.role, PERMISSIONS.BLOGS_VIEW_AUDIT)) q.populate('createdBy updatedBy', 'name email');
    return q.lean<BlogLean & Timestamped>();
};

// ---------- queries ----------
export const listBlogs = async (viewer: Viewer, query: ListBlogsQuery) => {
    const { status, search, tag, mine, page, limit } = query;
    const conditions: FilterQuery<IBlog>[] = [];

    if (status) conditions.push({ status });
    if (tag) conditions.push({ tags: tag });
    if (mine === 'true') conditions.push({ createdBy: viewer.id });
    if (search) {
        const rx = new RegExp(escapeRegex(search), 'i');
        conditions.push({ $or: [{ title: rx }, { summary: rx }] });
    }
    const filter = andFilters(conditions);

    const q = Blog.find(filter)
        .sort({ createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(limit);
    if (hasPermission(viewer.role, PERMISSIONS.BLOGS_VIEW_AUDIT)) q.populate('createdBy updatedBy', 'name email');

    const [items, total] = await Promise.all([q.lean<(BlogLean & Timestamped)[]>(), Blog.countDocuments(filter)]);

    return { items: items.map((b) => toAdminDTO(b, viewer)), pagination: paginationMeta(page, limit, total) };
};

export const getBlog = async (id: string, viewer: Viewer) => {
    const blog = await findLean(id, viewer);
    if (!blog) throw new ApiError(404, 'Blog not found');
    return toAdminDTO(blog, viewer);
};

// ---------- commands ----------
export const createBlog = async (viewer: Viewer, input: CreateBlogInput) => {
    const blog = await Blog.create({
        ...input,
        slug: await uniqueSlug(input.title),
        createdBy: viewer.id,
        updatedBy: viewer.id,
        publishedAt: input.status === 'published' ? new Date() : null,
    });
    return getBlog(blog.id, viewer);
};

const loadForModify = async (id: string, viewer: Viewer): Promise<BlogDoc> => {
    const blog = await Blog.findById(id);
    if (!blog) throw new ApiError(404, 'Blog not found');
    assertCanModify(viewer, blog);
    return blog;
};

const applyStatus = (blog: BlogDoc, status: BlogStatus) => {
    blog.status = status;
    if (status === 'published' && !blog.publishedAt) blog.publishedAt = new Date();
};

export const updateBlog = async (id: string, viewer: Viewer, input: UpdateBlogInput) => {
    const blog = await loadForModify(id, viewer);

    const { status, ...fields } = input;
    const before = publicIdsOf(blog.toObject());

    blog.set(fields); // slug is NOT regenerated, so published URLs never break
    if (status) applyStatus(blog, status);
    blog.updatedBy = new Types.ObjectId(viewer.id);
    await blog.save();

    // delete only images that are no longer used anywhere in the blog
    const after = new Set(publicIdsOf(blog.toObject()));
    before.filter((p) => !after.has(p)).forEach((p) => void deleteImage(p));

    return getBlog(blog.id, viewer);
};

/** Publish, hide (status = 'hidden') or move back to draft. */
export const updateBlogStatus = async (id: string, viewer: Viewer, status: BlogStatus) => {
    const blog = await loadForModify(id, viewer);
    applyStatus(blog, status);
    blog.updatedBy = new Types.ObjectId(viewer.id);
    await blog.save();
    return getBlog(blog.id, viewer);
};

export const deleteBlog = async (id: string, viewer: Viewer) => {
    const blog = await loadForModify(id, viewer);
    const publicIds = publicIdsOf(blog.toObject());
    await blog.deleteOne();
    publicIds.forEach((p) => void deleteImage(p));
};