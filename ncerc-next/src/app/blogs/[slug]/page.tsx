import { cache, type ReactNode } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import SiteHeader from "@/components/header/SiteHeader";
import FooterSection from "@/components/home/FooterSection";
import {
    BlogApiError,
    fetchBlogBySlug,
    formatBlogDate,
    optimizeBlogImage,
    safeUrl,
    type Blog,
    type BlogLink,
} from "@/lib/blogs";

type Params = { params: Promise<{ slug: string }> };

/** Cached so the page and its metadata share one request. */
const getBlog = cache(async (slug: string): Promise<Blog | null | "error"> => {
    try {
        return await fetchBlogBySlug(slug);
    } catch (e) {
        return e instanceof BlogApiError && e.status === 404 ? null : "error";
    }
});

export async function generateMetadata({ params }: Params): Promise<Metadata> {
    const { slug } = await params;
    const blog = await getBlog(slug);
    if (!blog || blog === "error") return { title: "Blog | NCERC" };

    // Custom meta fields win; otherwise fall back to the normal title and summary.
    const title = blog.metaTitle?.trim() || `${blog.title} | NCERC`;
    const description = blog.metaDescription?.trim() || blog.summary || undefined;
    const keywords = blog.metaKeywords
        ?.split(",")
        .map((k) => k.trim())
        .filter(Boolean);
    const image = blog.coverImage?.url;

    return {
        title,
        description,
        keywords: keywords?.length ? keywords : undefined,
        alternates: { canonical: `https://ncerc.ac.in/blogs/${slug}` },
        openGraph: {
            title,
            description,
            type: "article",
            url: `https://ncerc.ac.in/blogs/${slug}`,
            images: image ? [image] : undefined,
        },
        twitter: {
            card: image ? "summary_large_image" : "summary",
            title,
            description,
            images: image ? [image] : undefined,
        },
    };
}

const INLINE_LINK = /\[([^\]]+)\]\(([^)\s]+)\)/g;

/** Turns [label](https://url) into a link that opens in a new tab. Everything else stays plain text. */
function InlineText({ text }: { text: string }) {
    const parts: ReactNode[] = [];
    let last = 0;

    for (const m of text.matchAll(INLINE_LINK)) {
        const [full, label, url] = m;
        const start = m.index ?? 0;
        if (start > last) parts.push(text.slice(last, start));

        const href = safeUrl(url);
        parts.push(
            href ? (
                <a
                    key={start}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-[#B89552] hover:underline"
                >
                    {label}
                </a>
            ) : (
                label
            ),
        );
        last = start + full.length;
    }

    if (last < text.length) parts.push(text.slice(last));
    return <>{parts}</>;
}

function Paragraphs({ text }: { text?: string }) {
    if (!text?.trim()) return null;
    return (
        <>
            {text.split(/\n{2,}/).map((p, i) => (
                <p key={i} className="mt-4 whitespace-pre-line text-[15px] leading-8 text-slate-600">
                    <InlineText text={p.trim()} />
                </p>
            ))}
        </>
    );
}

function Links({ links }: { links?: BlogLink[] }) {
    const safe = (links ?? []).filter((l) => safeUrl(l.url));
    if (!safe.length) return null;
    return (
        <ul className="mt-5 flex flex-wrap gap-3">
            {safe.map((l, i) => (
                <li key={i}>
                    <a
                        href={safeUrl(l.url)!}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-[#20235A]/15 px-4 py-2 text-xs font-semibold text-[#20235A] transition hover:border-[#D2B87C] hover:text-[#9b7a39]"
                    >
                        {l.label}
                        <ArrowUpRight size={13} />
                    </a>
                </li>
            ))}
        </ul>
    );
}

export default async function BlogDetailPage({ params }: Params) {
    const { slug } = await params;
    const blog = await getBlog(slug);

    if (blog === null) notFound();

    if (blog === "error") {
        return (
            <>
                <SiteHeader />
                <main className="flex min-h-[60vh] items-center justify-center bg-[#faf7f2] px-6">
                    <div className="text-center">
                        <p className="font-serif text-2xl text-[#20235A]">We could not load this story</p>
                        <p className="mt-2 text-sm text-slate-500">Please try again in a moment.</p>
                        <Link
                            href="/blogs"
                            className="mt-6 inline-block text-xs font-semibold uppercase tracking-[0.16em] text-[#20235A]"
                        >
                            Back to all stories
                        </Link>
                    </div>
                </main>
                <FooterSection />
            </>
        );
    }

    const cover = blog.coverImage?.url;

    return (
        <>
            <SiteHeader />

            {/* HERO */}
            <section className="relative overflow-hidden bg-[#20235A]">
                <div className="pointer-events-none absolute -right-28 -top-32 h-[400px] w-[400px] rounded-full border border-[#D2B87C]/15" />
                <div className="relative mx-auto max-w-4xl px-6 pb-14 pt-16 sm:px-8 lg:pt-20">
                    <Link
                        href="/blogs"
                        className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D2B87C]"
                    >
                        <ArrowLeft size={14} /> All stories
                    </Link>

                    <div className="mt-8 flex flex-wrap items-center gap-3 text-[10px] uppercase tracking-[0.16em] text-white/55">
                        {blog.tags[0] && (
                            <span className="rounded-full bg-white/10 px-3 py-1.5 font-semibold text-white/80">
                                {blog.tags[0]}
                            </span>
                        )}
                        {blog.publishedAt && <span>{formatBlogDate(blog.publishedAt)}</span>}
                        {blog.authorName && <span>By {blog.authorName}</span>}
                    </div>

                    <h1 className="mt-5 font-serif text-3xl font-medium leading-[1.12] tracking-[-0.02em] text-white sm:text-5xl">
                        {blog.title}
                    </h1>

                    {blog.summary && (
                        <p className="mt-5 max-w-2xl text-sm leading-7 text-white/70 sm:text-base">
                            {blog.summary}
                        </p>
                    )}
                </div>
            </section>

            {/* BODY */}
            <main className="bg-[#faf7f2] pb-20">
                <article className="mx-auto max-w-3xl px-6 sm:px-8">
                    {cover && (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                            src={optimizeBlogImage(cover, 1400)}
                            alt={blog.title}
                            className="-mt-8 mb-10 w-full rounded-[22px] object-cover shadow-[0_20px_60px_rgba(32,35,90,0.12)]"
                        />
                    )}

                    <Paragraphs text={blog.description} />

                    {(blog.sections ?? []).map((s, i) => (
                        <section key={i} className="mt-12">
                            <h2 className="font-serif text-2xl font-medium tracking-[-0.015em] text-[#20235A] sm:text-3xl">
                                {s.subtitle}
                            </h2>

                            {s.image?.url && (
                                // eslint-disable-next-line @next/next/no-img-element
                                <img
                                    src={optimizeBlogImage(s.image.url, 1200)}
                                    alt={s.subtitle}
                                    loading="lazy"
                                    className="mt-5 w-full rounded-[18px] object-cover"
                                />
                            )}

                            <Paragraphs text={s.content} />
                            <Links links={s.links} />
                        </section>
                    ))}

                    {(blog.links ?? []).length > 0 && (
                        <div className="mt-14 border-t border-slate-200 pt-8">
                            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#9b7a39]">
                                Useful links
                            </p>
                            <Links links={blog.links} />
                        </div>
                    )}

                    <div className="mt-14 border-t border-slate-200 pt-8">
                        <Link
                            href="/blogs"
                            className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#20235A]"
                        >
                            <ArrowLeft size={14} /> Back to all stories
                        </Link>
                    </div>
                </article>
            </main>

            <FooterSection />
        </>
    );
}