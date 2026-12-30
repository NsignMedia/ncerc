const API_URL = (process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:5000/api').replace(/\/$/, '');
const BASE = `${API_URL}/public/blogs`;
const TZ = 'Asia/Kolkata';
import { fetchRetry } from './fetchRetry';
/* ---------------------------------- types --------------------------------- */
export interface BlogLink {
    label: string;
    url: string;
}

export interface BlogSection {
    subtitle: string;
    content: string;
    image: { url: string } | null;
    links: BlogLink[];
}

export interface Blog {
    id: string;
    title: string;
    slug: string;
    summary: string;
    coverImage: { url: string } | null;
    tags: string[];
    authorName: string | null;
    isFeatured: boolean;
    publishedAt: string | null;
    metaTitle?: string;
    metaDescription?: string;
    metaKeywords?: string;
    // detail endpoint only
    description?: string;
    sections?: BlogSection[];
    links?: BlogLink[];
}

export interface BlogPagination {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
}

export interface BlogListParams {
    page?: number;
    limit?: number;
    search?: string;
    tag?: string;
}

export class BlogApiError extends Error {
    status: number;
    constructor(message: string, status: number) {
        super(message);
        this.name = 'BlogApiError';
        this.status = status;
    }
}

/* --------------------------------- request -------------------------------- */
async function request(path: string, signal?: AbortSignal) {
    const res = await fetchRetry(`${BASE}${path}`, { signal, cache: 'no-store' });
    const json = await res.json().catch(() => null);
    if (!res.ok || !json?.success) {
        throw new BlogApiError(json?.message ?? 'Could not load blogs.', res.status);
    }
    return json;
}

/* ----------------------------------- API ---------------------------------- */

/** GET /api/public/blogs: one page of published blogs. */
export async function fetchBlogPage(params: BlogListParams = {}, signal?: AbortSignal) {
    const q = new URLSearchParams();
    if (params.page) q.set('page', String(params.page));
    if (params.limit) q.set('limit', String(params.limit));
    if (params.search) q.set('search', params.search);
    if (params.tag) q.set('tag', params.tag);
    const qs = q.toString();
    const json = await request(qs ? `?${qs}` : '', signal);
    return { items: json.data as Blog[], pagination: json.pagination as BlogPagination | undefined };
}

/** Every published blog (50 per request, safety cap of 500). */
export async function fetchAllBlogs(signal?: AbortSignal): Promise<Blog[]> {
    const all: Blog[] = [];
    let page = 1;
    let totalPages = 1;
    do {
        const res = await fetchBlogPage({ page, limit: 50 }, signal);
        all.push(...res.items);
        totalPages = res.pagination?.totalPages ?? 1;
        page += 1;
    } while (page <= totalPages && page <= 10);
    return all;
}

/** GET /api/public/blogs/:slug: one published blog. Throws BlogApiError(404) if not found or hidden. */
export async function fetchBlogBySlug(slug: string, signal?: AbortSignal): Promise<Blog> {
    const json = await request(`/${encodeURIComponent(slug)}`, signal);
    return json.data.blog as Blog;
}

/* --------------------------------- helpers -------------------------------- */

/** "12 December 2026" */
export const formatBlogDate = (iso?: string | null) =>
    iso ? new Date(iso).toLocaleDateString('en-GB', { day: '2-digit', month: 'long', year: 'numeric', timeZone: TZ }) : '';

/** Only normal web links (blocks javascript: and similar). */
export const safeUrl = (u?: string | null): string | null => (u && /^https?:\/\//i.test(u) ? u : null);

/** Smaller, optimized Cloudinary copy. Other URLs stay as they are. */
export const optimizeBlogImage = (url: string, width = 800): string => {
    const marker = '/image/upload/';
    const i = url.indexOf(marker);
    if (!url.includes('res.cloudinary.com') || i === -1) return url;
    const rest = url.slice(i + marker.length);
    if (!/^v\d+\//.test(rest)) return url;
    return `${url.slice(0, i + marker.length)}f_auto,q_auto,w_${width}/${rest}`;
};