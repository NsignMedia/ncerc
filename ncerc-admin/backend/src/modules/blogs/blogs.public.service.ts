import { FilterQuery } from 'mongoose';
import { ApiError } from '../../utils/ApiError';
import { andFilters, escapeRegex, paginationMeta } from '../../utils/query';
import { Blog, BlogLean, IBlog } from './blogs.model';
import { ListPublicBlogsQuery } from './blogs.public.validation';

const toPublicDTO = (b: BlogLean, detail: boolean) => {
    // no cover chosen? use the first section image
    const cover = b.coverImage?.url ? b.coverImage : b.sections?.find((s) => s.image?.url)?.image ?? null;
    return {
        id: String(b._id),
        title: b.title,
        slug: b.slug,
        summary: b.summary,
        coverImage: cover ? { url: cover.url } : null,
        tags: b.tags ?? [],
        authorName: b.authorName ?? null,
        isFeatured: b.isFeatured,
        publishedAt: b.publishedAt ?? null,
        ...(detail && {
            description: b.description,
            sections: (b.sections ?? []).map((s) => ({
                subtitle: s.subtitle,
                content: s.content,
                image: s.image?.url ? { url: s.image.url } : null,
                links: s.links ?? [],
            })),
            links: b.links ?? [],
            metaTitle: b.metaTitle ?? '',
            metaDescription: b.metaDescription ?? '',
            metaKeywords: b.metaKeywords ?? '',
        }),
    };
};

export const listPublishedBlogs = async (query: ListPublicBlogsQuery) => {
    const { search, tag, page, limit } = query;
    const conditions: FilterQuery<IBlog>[] = [{ status: 'published' }];
    if (tag) conditions.push({ tags: tag });
    if (search) {
        const rx = new RegExp(escapeRegex(search), 'i');
        conditions.push({ $or: [{ title: rx }, { summary: rx }] });
    }
    const filter = andFilters(conditions);

    const [items, total] = await Promise.all([
        Blog.find(filter)
            .sort({ publishedAt: -1 })
            .skip((page - 1) * limit)
            .limit(limit)
            .lean<BlogLean[]>(),
        Blog.countDocuments(filter),
    ]);
    return { items: items.map((b) => toPublicDTO(b, false)), pagination: paginationMeta(page, limit, total) };
};

export const getPublishedBlog = async (slug: string) => {
    const blog = await Blog.findOne({ slug, status: 'published' }).lean<BlogLean>();
    if (!blog) throw new ApiError(404, 'Blog not found');
    return toPublicDTO(blog, true);
};