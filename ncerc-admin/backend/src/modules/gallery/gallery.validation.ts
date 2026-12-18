import { z } from 'zod';
import { GALLERY_STATUSES } from './gallery.model';
import { idParamSchema } from '../../utils/objectId';

const webUrl = z.string().trim().url().refine((u) => /^https:\/\//i.test(u), 'Must start with https://');
const image = z.object({ url: webUrl, alt: z.string().trim().max(200).optional() });

const galleryFields = z.object({
    title: z.string().trim().min(2, 'Title is too short').max(200),
    category: z.string().trim().max(100).default('General'),
    date: z.string().trim().max(50).default(''),
    coverImage: image,
    images: z.array(image).max(200).default([]),
    status: z.enum(GALLERY_STATUSES).default('draft'),
    isFeatured: z.boolean().default(false),
    sortOrder: z.number().int().default(0),
});

export const createGallerySchema = { body: galleryFields };

export const updateGallerySchema = {
    params: idParamSchema,
    body: galleryFields.partial().refine((v) => Object.keys(v).length > 0, 'Nothing to update'),
};

export const updateGalleryStatusSchema = {
    params: idParamSchema,
    body: z.object({ status: z.enum(GALLERY_STATUSES) }),
};

export const addImagesSchema = {
    params: idParamSchema,
    body: z.object({ images: z.array(image).min(1).max(100) }),
};

export const listGallerySchema = {
    query: z.object({
        status: z.enum(GALLERY_STATUSES).optional(),
        search: z.string().trim().max(100).optional(),
        page: z.coerce.number().int().min(1).default(1),
        limit: z.coerce.number().int().min(1).max(100).default(20),
    }),
};

export const listPublicGallerySchema = {
    query: z.object({
        category: z.string().trim().max(100).optional(),
        page: z.coerce.number().int().min(1).default(1),
        limit: z.coerce.number().int().min(1).max(50).default(50),
    }),
};

export const gallerySlugSchema = {
    params: z.object({ slug: z.string().trim().min(1).max(300) }),
};

export type ListGalleryQuery = z.infer<typeof listGallerySchema.query>;
export type ListPublicGalleryQuery = z.infer<typeof listPublicGallerySchema.query>;
export type CreateGalleryInput = z.infer<typeof createGallerySchema.body>;
export type UpdateGalleryInput = z.infer<typeof updateGallerySchema.body>;