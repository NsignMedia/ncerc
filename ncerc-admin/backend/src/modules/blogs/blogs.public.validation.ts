import { z } from 'zod';

export const listPublicBlogsSchema = {
    query: z.object({
        search: z.string().trim().max(100).optional(),
        tag: z.string().trim().max(40).optional(),
        page: z.coerce.number().int().min(1).default(1),
        limit: z.coerce.number().int().min(1).max(50).default(12),
    }),
};
export type ListPublicBlogsQuery = z.infer<typeof listPublicBlogsSchema.query>;

export const blogSlugSchema = {
    params: z.object({ slug: z.string().trim().min(1).max(300) }),
};