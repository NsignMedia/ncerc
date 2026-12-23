const API_URL = (process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:5000/api').replace(/\/$/, '');
const BASE = `${API_URL}/public/gallery`;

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

async function request(path: string, signal?: AbortSignal) {
    const res = await fetch(`${BASE}${path}`, { signal, cache: 'no-store' });
    const json = await res.json().catch(() => null);
    if (!res.ok || !json?.success) throw new Error(json?.message ?? 'Could not load the gallery.');
    return json;
}

/** Every published album, newest and featured order as set by sortOrder. */
export async function fetchAllGalleries(signal?: AbortSignal): Promise<Gallery[]> {
    const json = await request('?limit=50', signal);
    return json.data as Gallery[];
}

export async function fetchGalleryBySlug(slug: string, signal?: AbortSignal): Promise<Gallery> {
    const json = await request(`/${encodeURIComponent(slug)}`, signal);
    return json.data.gallery as Gallery;
}