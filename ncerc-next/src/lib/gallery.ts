const API_URL = (process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:5000/api').replace(/\/$/, '');
const BASE = `${API_URL}/public/gallery`;
import { fetchRetry } from './fetchRetry';
const CDN = (process.env.NEXT_PUBLIC_ASSET_URL ?? 'https://dyjws44yo4y63.cloudfront.net').replace(/\/$/, '');
const S3_HOST = 'https://ngi-group-bucket.s3.ap-southeast-2.amazonaws.com';

/** Serve S3 files through CloudFront (the bucket itself is private). Other URLs stay as they are. */
export const cdnUrl = (url: string): string =>
    url.startsWith(S3_HOST) ? `${CDN}${url.slice(S3_HOST.length)}` : url;

export interface GalleryImage {
    url: string;
    alt: string;
}

export interface Gallery {
    id: string;
    title: string;
    slug: string;
    category: string;
    date: string;
    coverImage: { url: string };
    images: GalleryImage[];
    photoCount: number;
    isFeatured: boolean;
    publishedAt: string | null;
}

const withCdn = (g: Gallery): Gallery => ({
    ...g,
    coverImage: { url: cdnUrl(g.coverImage.url) },
    images: (g.images ?? []).map((i) => ({ ...i, url: cdnUrl(i.url) })),
});

async function request(path: string, signal?: AbortSignal) {
    const res = await fetchRetry(`${BASE}${path}`, { signal, cache: 'no-store' }); const json = await res.json().catch(() => null);
    if (!res.ok || !json?.success) throw new Error(json?.message ?? 'Could not load the gallery.');
    return json;
}

export async function fetchAllGalleries(signal?: AbortSignal): Promise<Gallery[]> {
    const json = await request('?limit=50', signal);
    return (json.data as Gallery[]).map(withCdn);
}

export async function fetchGalleryBySlug(slug: string, signal?: AbortSignal): Promise<Gallery> {
    const json = await request(`/${encodeURIComponent(slug)}`, signal);
    return withCdn(json.data.gallery as Gallery);
}