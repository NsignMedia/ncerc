import { HydratedDocument, Schema, Types, model } from 'mongoose';

export const GALLERY_STATUSES = ['draft', 'published', 'hidden'] as const;
export type GalleryStatus = (typeof GALLERY_STATUSES)[number];

export interface IGalleryImage {
    url: string; // e.g. https://ngi-group-bucket.s3.ap-southeast-2.amazonaws.com/images/college.webp
    alt?: string;
}

export interface IGallery {
    title: string;
    slug: string;
    category: string; // topic, e.g. "Campus Life"
    date: string; // display text, e.g. "2026"
    coverImage: IGalleryImage;
    images: IGalleryImage[];
    status: GalleryStatus;
    isFeatured: boolean;
    sortOrder: number; // lower number shows first
    createdBy: Types.ObjectId;
    updatedBy: Types.ObjectId;
    publishedAt?: Date | null;
    createdAt: Date;
    updatedAt: Date;
}

const imageSchema = new Schema<IGalleryImage>(
    { url: { type: String, required: true, trim: true }, alt: { type: String, trim: true, maxlength: 200 } },
    { _id: false },
);

const gallerySchema = new Schema<IGallery>(
    {
        title: { type: String, required: true, trim: true, maxlength: 200 },
        slug: { type: String, required: true, unique: true },
        category: { type: String, trim: true, maxlength: 100, default: 'General' },
        date: { type: String, trim: true, maxlength: 50, default: '' },
        coverImage: { type: imageSchema, required: true },
        images: { type: [imageSchema], default: [] },
        status: { type: String, enum: GALLERY_STATUSES, default: 'draft' },
        isFeatured: { type: Boolean, default: false },
        sortOrder: { type: Number, default: 0 },
        createdBy: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
        updatedBy: { type: Schema.Types.ObjectId, ref: 'User', required: true },
        publishedAt: { type: Date, default: null },
    },
    { timestamps: true },
);

gallerySchema.index({ status: 1, sortOrder: 1, publishedAt: -1 });

export type GalleryDoc = HydratedDocument<IGallery>;
export type GalleryLean = IGallery & { _id: Types.ObjectId };
export const Gallery = model<IGallery>('Gallery', gallerySchema);