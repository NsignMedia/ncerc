import { HydratedDocument, Schema, Types, model } from 'mongoose';

export const BLOG_STATUSES = ['draft', 'published', 'hidden'] as const;
export type BlogStatus = (typeof BLOG_STATUSES)[number];

export interface IImage {
    url: string;
    publicId?: string;
}

export interface IBlogLink {
    label: string;
    url: string;
}

/** One sub-title block: heading + text + optional image + optional links. */
export interface IBlogSection {
    subtitle: string;
    content: string;
    image?: IImage | null;
    links: IBlogLink[];
}

export interface IBlog {
    title: string;
    slug: string;
    summary: string;
    description: string;
    coverImage?: IImage | null;
    sections: IBlogSection[];
    links: IBlogLink[];
    tags: string[];
    authorName?: string;
    metaTitle?: string;
    metaDescription?: string;
    metaKeywords?: string;
    status: BlogStatus;
    isFeatured: boolean;
    createdBy: Types.ObjectId;
    updatedBy: Types.ObjectId;
    publishedAt?: Date | null;
    createdAt: Date;
    updatedAt: Date;
}

const imageSchema = new Schema<IImage>(
    { url: { type: String, required: true }, publicId: { type: String } },
    { _id: false },
);

const linkSchema = new Schema<IBlogLink>(
    { label: { type: String, required: true, trim: true, maxlength: 150 }, url: { type: String, required: true, trim: true } },
    { _id: false },
);

const sectionSchema = new Schema<IBlogSection>(
    {
        subtitle: { type: String, required: true, trim: true, maxlength: 250 },
        content: { type: String, default: '' },
        image: { type: imageSchema, default: null },
        links: { type: [linkSchema], default: [] },
    },
    { _id: false },
);

const blogSchema = new Schema<IBlog>(
    {
        title: { type: String, required: true, trim: true, maxlength: 250 },
        slug: { type: String, required: true, unique: true },
        summary: { type: String, default: '', maxlength: 500 },
        description: { type: String, default: '' },
        coverImage: { type: imageSchema, default: null },
        sections: { type: [sectionSchema], default: [] },
        links: { type: [linkSchema], default: [] },
        tags: { type: [String], default: [] },
        authorName: { type: String, trim: true, maxlength: 100 },
        metaTitle: { type: String, trim: true, maxlength: 70, default: '' },
        metaDescription: { type: String, trim: true, maxlength: 320, default: '' },
        metaKeywords: { type: String, trim: true, maxlength: 500, default: '' },
        status: { type: String, enum: BLOG_STATUSES, default: 'draft' },
        isFeatured: { type: Boolean, default: false },
        createdBy: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
        updatedBy: { type: Schema.Types.ObjectId, ref: 'User', required: true },
        publishedAt: { type: Date, default: null },
    },
    { timestamps: true },
);

blogSchema.index({ status: 1, publishedAt: -1 });
blogSchema.index({ status: 1, isFeatured: 1 });

export type BlogDoc = HydratedDocument<IBlog>;
export type BlogLean = IBlog & { _id: Types.ObjectId };
export const Blog = model<IBlog>('Blog', blogSchema);