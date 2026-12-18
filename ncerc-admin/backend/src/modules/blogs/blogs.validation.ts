import { z } from 'zod';
import { BLOG_STATUSES } from './blogs.model';
import { idParamSchema } from '../../utils/objectId';

const image = z.object({ url: z.string().url(), publicId: z.string().optional() });
const link = z.object({ label: z.string().trim().min(1).max(150), url: z.string().url() });

const section = z.object({
    subtitle: z.string().trim().min(1, 'Sub-title is required').max(250),
    content: z.string().default(''),
    image: image.nullable().optional(),
    links: z.array(link).max(20).default([]),
});

const blogFields = z.object({
    title: z.string().trim().min(3, 'Title is too short').max(250),
    summary: z.string().trim().max(500).default(''),
    description: z.string().default(''),
    coverImage: image.nullable().optional(),
    sections: z.array(section).max(30).default([]),
    links: z.array(link).max(30).default([]),
    tags: z.array(z.string().trim().min(1).max(40)).max(20).default([]),
    authorName: z.string().trim().max(100).optional(),
    metaTitle: z.string().trim().max(70, 'Meta title: 70 characters max').optional(),
    metaDescription: z.string().trim().max(320, 'Meta description: 320 characters max').optional(),
    metaKeywords: z.string().trim().max(500, 'Meta keywords: 500 characters max').optional(),
    status: z.enum(BLOG_STATUSES).default('draft'),
    isFeatured: z.boolean().default(false),
});

export const createBlogSchema = { body: blogFields };

// .partial() keeps absent fields from overwriting stored values
export const updateBlogSchema = {
    params: idParamSchema,
    body: blogFields.partial().refine((v) => Object.keys(v).length > 0, 'Nothing to update'),
};

export const updateBlogStatusSchema = {
    params: idParamSchema,
    body: z.object({ status: z.enum(BLOG_STATUSES) }),
};

export const listBlogsSchema = {
    query: z.object({
        status: z.enum(BLOG_STATUSES).optional(),
        search: z.string().trim().max(100).optional(),
        tag: z.string().trim().max(40).optional(),
        mine: z.enum(['true', 'false']).optional(),
        page: z.coerce.number().int().min(1).default(1),
        limit: z.coerce.number().int().min(1).max(100).default(10),
    }),
};

export type ListBlogsQuery = z.infer<typeof listBlogsSchema.query>;
export type CreateBlogInput = z.infer<typeof createBlogSchema.body>;
export type UpdateBlogInput = z.infer<typeof updateBlogSchema.body>;