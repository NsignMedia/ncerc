const BASE = (process.env.NEXT_PUBLIC_ASSET_URL ?? "").replace(/\/$/, "");

/** asset("/documents/a.pdf") -> "https://.../documents/a.pdf" */
export function asset(path: string): string {
    if (!path || path === "#") return path;
    return `${BASE}/${path.replace(/^\//, "")}`;
}