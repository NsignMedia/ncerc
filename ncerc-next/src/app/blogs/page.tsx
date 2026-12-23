"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, ChevronRight, Search, Sparkles } from "lucide-react";
import Image from "next/image";
import SiteHeader from "@/components/header/SiteHeader";
import FooterSection from "@/components/home/FooterSection";
import { asset } from "@/lib/asset";
import { useBlogs } from "@/lib/useBlogs";
import { formatBlogDate, optimizeBlogImage } from "@/lib/blogs";

type BlogItem = {
    id: string;
    date: string;
    category: string;
    title: string;
    image: string;
    href: string;
    featured: boolean;
};

function BlogImage({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
    return (
        <div className={`relative overflow-hidden bg-[#e9e5dc] ${className}`}>
            <Image
                src={src}
                alt={alt}
                loading="lazy"
                fill
                sizes="(min-width: 1024px) 330px, 100vw"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045]"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#20235A]/20 via-transparent to-transparent opacity-70" />
        </div>
    );
}

function BlogCard({ blog, index }: { blog: BlogItem; index: number }) {
    return (
        <article className="group relative flex h-full flex-col">
            <Link href={blog.href} className="block">
                <BlogImage src={blog.image} alt={blog.title} className="aspect-[16/10] rounded-[22px]" />
            </Link>

            <div className="flex flex-1 flex-col pt-5">
                <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center rounded-full border border-[#20235A]/10 bg-[#20235A]/[0.035] px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.16em] text-[#20235A]">
                        {blog.category}
                    </span>
                    <span className="text-[10px] font-medium tracking-[0.12em] text-slate-400">{blog.date}</span>
                </div>

                <Link
                    href={blog.href}
                    className="mt-4 block font-serif text-[21px] font-medium leading-[1.2] tracking-[-0.015em] text-[#20235A] transition-colors duration-200 group-hover:text-[#9b7a39]"
                >
                    {blog.title}
                </Link>

                <div className="mt-auto pt-5">
                    <Link
                        href={blog.href}
                        className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#20235A]"
                    >
                        Read Story
                        <ArrowUpRight
                            size={14}
                            strokeWidth={1.7}
                            className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        />
                    </Link>
                </div>
            </div>

            <span className="pointer-events-none absolute -left-3 top-0 font-serif text-[10px] font-semibold tracking-[0.15em] text-[#20235A]/20">
                {String(index + 1).padStart(2, "0")}
            </span>
        </article>
    );
}

export default function Page() {
    const [activeCategory, setActiveCategory] = useState("All");
    const [searchQuery, setSearchQuery] = useState("");
    const [currentPage, setCurrentPage] = useState(1);

    const blogsPerPage = 6;

    const { blogs: apiBlogs, loading, error } = useBlogs();

    const blogs = useMemo<BlogItem[]>(
        () =>
            apiBlogs.map((b) => ({
                id: b.id,
                date: formatBlogDate(b.publishedAt),
                category: b.tags[0] ?? "NCERC",
                title: b.title,
                image: b.coverImage?.url
                    ? optimizeBlogImage(b.coverImage.url, 900)
                    : asset("/images/empty_image.jpg"),
                href: `/blogs/${b.slug}`,
                featured: b.isFeatured,
            })),
        [apiBlogs]
    );

    const categories = useMemo(
        () => ["All", ...Array.from(new Set(blogs.map((b) => b.category)))],
        [blogs]
    );

    const filteredBlogs = useMemo(() => {
        const q = searchQuery.toLowerCase();
        return blogs.filter((blog) => {
            const matchesCategory = activeCategory === "All" || blog.category === activeCategory;
            const matchesSearch =
                blog.title.toLowerCase().includes(q) || blog.category.toLowerCase().includes(q);
            return matchesCategory && matchesSearch;
        });
    }, [blogs, activeCategory, searchQuery]);

    useEffect(() => {
        setCurrentPage(1);
    }, [activeCategory, searchQuery]);

    const totalPages = Math.ceil(filteredBlogs.length / blogsPerPage);
    const paginatedBlogs = filteredBlogs.slice(
        (currentPage - 1) * blogsPerPage,
        currentPage * blogsPerPage
    );

    const goToPage = (page: number) => {
        setCurrentPage(page);
        document.getElementById("all-stories")?.scrollIntoView({ behavior: "smooth", block: "start" });
    };

    // A blog marked "featured" in the admin wins; otherwise the newest one.
    const featuredBlog = blogs.find((b) => b.featured) ?? blogs[0];

    return (
        <main className="min-h-screen bg-[#faf7f2] text-[#20235A]">
            <SiteHeader />

            {/* HERO */}
            <section className="relative overflow-hidden bg-[#20235A]">
                <div className="pointer-events-none absolute -right-28 -top-32 h-[430px] w-[430px] rounded-full border border-[#D2B87C]/15" />
                <div className="pointer-events-none absolute -right-12 top-0 h-[300px] w-[300px] rounded-full border border-[#D2B87C]/10" />
                <div className="pointer-events-none absolute bottom-[-100px] left-[-80px] h-[250px] w-[250px] rounded-full bg-[#D2B87C]/5 blur-3xl" />

                <div className="relative mx-auto max-w-8xl px-6 pb-20 pt-20 sm:px-8 lg:px-12 lg:pb-24 lg:pt-24">
                    <div className="grid items-end gap-12 lg:grid-cols-[1.15fr_0.85fr]">
                        <div>
                            <div className="mb-7 flex items-center gap-3">
                                <span className="h-px w-10 bg-[#D2B87C]" />
                                <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#D2B87C]">
                                    NCERC Journal
                                </span>
                            </div>

                            <h1 className="max-w-4xl font-serif text-5xl font-medium leading-[0.98] tracking-[-0.035em] text-white sm:text-6xl lg:text-7xl">
                                Ideas that
                                <br />
                                <span className="text-[#D2B87C]">move minds.</span>
                            </h1>

                            <p className="mt-7 max-w-2xl text-sm leading-7 text-white/65 sm:text-base">
                                Explore perspectives, ideas and stories from the world of engineering,
                                technology, business and education.
                            </p>
                        </div>

                        <div className="lg:pb-1 lg:pl-12">
                            <div className="border-l border-white/15 pl-6">
                                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/35">
                                    Latest stories
                                </p>
                                <p className="mt-3 font-serif text-2xl leading-tight text-white">
                                    Knowledge beyond
                                    <br />
                                    the classroom.
                                </p>
                                <div className="mt-6 flex items-center gap-3">
                                    <span className="font-serif text-4xl text-[#D2B87C]">
                                        {loading ? "–" : blogs.length}
                                    </span>
                                    <span className="max-w-[110px] text-[10px] uppercase leading-4 tracking-[0.14em] text-white/45">
                                        Published stories
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* LOADING */}
            {loading && (
                <section className="mx-auto max-w-8xl px-6 py-24 sm:px-8 lg:px-12">
                    <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
                        {[0, 1, 2].map((i) => (
                            <div key={i} className="animate-pulse">
                                <div className="aspect-[16/10] rounded-[22px] bg-[#e9e5dc]" />
                                <div className="mt-5 h-4 w-1/3 rounded bg-[#e9e5dc]" />
                                <div className="mt-4 h-6 w-4/5 rounded bg-[#e9e5dc]" />
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {/* ERROR */}
            {!loading && error && (
                <section className="mx-auto max-w-8xl px-6 py-24 text-center sm:px-8 lg:px-12">
                    <p className="font-serif text-2xl text-[#20235A]">We could not load the stories</p>
                    <p className="mt-2 text-sm text-slate-500">{error}</p>
                    <button
                        type="button"
                        onClick={() => window.location.reload()}
                        className="mt-6 rounded-full bg-[#20235A] px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-white"
                    >
                        Try again
                    </button>
                </section>
            )}

            {/* EMPTY */}
            {!loading && !error && blogs.length === 0 && (
                <section className="mx-auto max-w-8xl px-6 py-24 text-center sm:px-8 lg:px-12">
                    <p className="font-serif text-2xl text-[#20235A]">No stories yet</p>
                    <p className="mt-2 text-sm text-slate-500">New stories will appear here soon.</p>
                </section>
            )}

            {/* FEATURED STORY */}
            {!loading && !error && featuredBlog && (
                <section className="mx-auto max-w-8xl px-6 py-16 sm:px-8 lg:px-12 lg:py-24">
                    <div className="mb-8 flex items-end justify-between gap-6">
                        <div>
                            <div className="mb-3 flex items-center gap-2">
                                <Sparkles size={13} strokeWidth={1.8} className="text-[#9b7a39]" />
                                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#9b7a39]">
                                    Featured
                                </span>
                            </div>
                            <h2 className="font-serif text-3xl font-medium tracking-[-0.02em] text-[#20235A] sm:text-4xl">
                                From the NCERC Journal
                            </h2>
                        </div>
                    </div>

                    <article className="group grid overflow-hidden rounded-[28px] bg-white shadow-[0_20px_70px_rgba(32,35,90,0.08)] lg:grid-cols-[1.08fr_0.92fr]">
                        <Link href={featuredBlog.href} className="block min-h-[320px] lg:min-h-[510px]">
                            <BlogImage
                                src={featuredBlog.image}
                                alt={featuredBlog.title}
                                className="h-full min-h-[320px] lg:min-h-[510px]"
                            />
                        </Link>

                        <div className="flex flex-col justify-between p-7 sm:p-10 lg:p-12">
                            <div>
                                <div className="flex items-center justify-between gap-4">
                                    <span className="inline-flex rounded-full bg-[#D2B87C]/15 px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.16em] text-[#8d6d30]">
                                        {featuredBlog.category}
                                    </span>
                                    <span className="text-[10px] text-slate-400">{featuredBlog.date}</span>
                                </div>

                                <div className="mt-10">
                                    <h3 className="max-w-xl font-serif text-3xl font-medium leading-[1.12] tracking-[-0.025em] text-[#20235A] sm:text-4xl">
                                        {featuredBlog.title}
                                    </h3>
                                </div>
                            </div>

                            <div className="mt-10 border-t border-slate-200 pt-6">
                                <Link
                                    href={featuredBlog.href}
                                    className="inline-flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#20235A] transition-colors duration-200 hover:text-[#9b7a39]"
                                >
                                    Read Featured Story
                                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#20235A] text-white transition-transform duration-200 group-hover:translate-x-1">
                                        <ArrowUpRight size={14} />
                                    </span>
                                </Link>
                            </div>
                        </div>
                    </article>
                </section>
            )}

            {/* BLOG DIRECTORY */}
            {!loading && !error && blogs.length > 0 && (
                <section id="all-stories" className="border-t border-[#20235A]/10 bg-white">
                    <div className="mx-auto max-w-8xl px-6 py-16 sm:px-8 lg:px-12 lg:py-24">
                        <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
                            <div>
                                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#9b7a39]">
                                    Explore the archive
                                </p>
                                <h2 className="mt-3 font-serif text-4xl font-medium tracking-[-0.025em] text-[#20235A] sm:text-5xl">
                                    Stories & Insights
                                </h2>
                                <p className="mt-4 max-w-xl text-sm leading-6 text-slate-500">
                                    Discover perspectives covering technology, engineering, management, careers
                                    and the changing world of higher education.
                                </p>
                            </div>

                            <div className="flex w-full items-center gap-3 rounded-full border border-slate-200 bg-[#faf7f2] px-4 py-3 lg:w-[280px]">
                                <Search size={16} strokeWidth={1.8} className="shrink-0 text-slate-400" />
                                <input
                                    type="search"
                                    value={searchQuery}
                                    onChange={(event) => setSearchQuery(event.target.value)}
                                    placeholder="Search stories..."
                                    className="w-full bg-transparent text-xs text-[#20235A] outline-none placeholder:text-slate-400"
                                />
                            </div>
                        </div>

                        <div className="scrollbar-hide mt-10 flex gap-2 overflow-x-auto pb-2">
                            {categories.map((category) => {
                                const isActive = activeCategory === category;
                                return (
                                    <button
                                        key={category}
                                        type="button"
                                        onClick={() => setActiveCategory(category)}
                                        className={`shrink-0 rounded-full border px-4 py-2.5 text-[10px] font-semibold uppercase tracking-[0.12em] transition-all duration-200 ${isActive
                                                ? "border-[#20235A] bg-[#20235A] text-white"
                                                : "border-slate-200 bg-white text-slate-500 hover:border-[#20235A]/30 hover:text-[#20235A]"
                                            }`}
                                    >
                                        {category}
                                    </button>
                                );
                            })}
                        </div>

                        <div className="mt-10 h-px w-full bg-slate-200" />

                        {filteredBlogs.length > 0 ? (
                            <>
                                <div className="mt-12 grid gap-x-7 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
                                    {paginatedBlogs.map((blog, index) => (
                                        <BlogCard
                                            key={blog.id}
                                            blog={blog}
                                            index={(currentPage - 1) * blogsPerPage + index}
                                        />
                                    ))}
                                </div>

                                {totalPages > 1 && (
                                    <div className="mt-16 flex flex-col items-center gap-6 border-t border-slate-200 pt-8 sm:flex-row sm:justify-between">
                                        <p className="text-xs text-slate-500">
                                            Showing{" "}
                                            <span className="font-semibold text-[#20235A]">
                                                {(currentPage - 1) * blogsPerPage + 1}
                                            </span>{" "}
                                            to{" "}
                                            <span className="font-semibold text-[#20235A]">
                                                {Math.min(currentPage * blogsPerPage, filteredBlogs.length)}
                                            </span>{" "}
                                            of{" "}
                                            <span className="font-semibold text-[#20235A]">{filteredBlogs.length}</span>{" "}
                                            stories
                                        </p>

                                        <nav aria-label="Blog pagination" className="flex items-center gap-2">
                                            <button
                                                type="button"
                                                onClick={() => goToPage(currentPage - 1)}
                                                disabled={currentPage === 1}
                                                aria-label="Go to previous page"
                                                className="flex h-10 items-center gap-2 rounded-full border border-slate-200 px-4 text-xs font-semibold text-[#20235A] transition-all hover:border-[#20235A] hover:bg-[#20235A] hover:text-white disabled:pointer-events-none disabled:opacity-30"
                                            >
                                                <ChevronRight className="h-3.5 w-3.5 rotate-180" />
                                                <span>Previous</span>
                                            </button>

                                            <div className="flex items-center gap-1.5">
                                                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                                                    <button
                                                        key={page}
                                                        type="button"
                                                        onClick={() => goToPage(page)}
                                                        aria-label={`Go to page ${page}`}
                                                        aria-current={currentPage === page ? "page" : undefined}
                                                        className={`flex h-10 w-10 items-center justify-center rounded-full text-xs font-semibold transition-all duration-200 ${currentPage === page
                                                                ? "bg-[#20235A] text-white shadow-md"
                                                                : "border border-slate-200 bg-white text-slate-500 hover:border-[#D2B87C] hover:text-[#20235A]"
                                                            }`}
                                                    >
                                                        {String(page).padStart(2, "0")}
                                                    </button>
                                                ))}
                                            </div>

                                            <button
                                                type="button"
                                                onClick={() => goToPage(currentPage + 1)}
                                                disabled={currentPage === totalPages}
                                                aria-label="Go to next page"
                                                className="flex h-10 items-center gap-2 rounded-full border border-slate-200 px-4 text-xs font-semibold text-[#20235A] transition-all hover:border-[#20235A] hover:bg-[#20235A] hover:text-white disabled:pointer-events-none disabled:opacity-30"
                                            >
                                                <span>Next</span>
                                                <ChevronRight className="h-3.5 w-3.5" />
                                            </button>
                                        </nav>
                                    </div>
                                )}
                            </>
                        ) : (
                            <div className="flex min-h-[300px] items-center justify-center">
                                <div className="text-center">
                                    <p className="font-serif text-2xl text-[#20235A]">No stories found</p>
                                    <p className="mt-2 text-sm text-slate-400">Try another search or category.</p>
                                </div>
                            </div>
                        )}
                    </div>
                </section>
            )}

            <FooterSection />
        </main>
    );
}