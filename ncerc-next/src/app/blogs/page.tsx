"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
    ArrowUpRight,
    ChevronRight,
    Search,
    Sparkles,
} from "lucide-react";
import Image from "next/image";
import SiteHeader from "@/components/header/SiteHeader";
import FooterSection from "@/components/home/FooterSection";
import { asset } from "@/lib/asset";

type Blog = {
    id: string;
    date: string;
    category: string;
    title: string;
    image: string;
    href: string;
};

const blogs: Blog[] = [
    {
        id: "01",
        date: "12 December 2026",
        category: "NCERC",
        title:
            "Is KEAM Compulsory for B.Tech Admission in Kerala? Why Are NAAC & Autonomous Status Important When Choosing the Best Engineering College",
        image: asset("/images/blogs/Is-KEAM-Compulsory-for-B-Tech-Admission-in-Kerala/is-keam-compulsory.webp"),
        href: "/blogs/is-keam-compulsory-for-b.tech-admission-in-kerala",
    },
    {
        id: "02",
        date: "14 December 2026",
        category: "Computer Science and Engineering",
        title:
            "Things to Consider Before Joining an Engineering College?",
        image: asset("/images/blogs/14122026.webp"),
        href: "/blogs/things-to-consider-before-joining-an-engineering-college",
    },
    {
        id: "03",
        date: "14 December 2026",
        category: "Mech Engg",
        title:
            "Why Opt for B.Tech Mechanical Engineering (Industry Integrated) Instead of Conventional B.Tech Mechanical Engineering?",
        image: asset("/images/blogs/1412202601.webp"),
        href: "/blogs/why-opt-btech-mechanical-engineering-industry-integrated-instead-of-conventional-btech-mechanical-engineering",
    },
    {
        id: "04",
        date: "14 December 2026",
        category: "Mech Engg",
        title:
            "Is Studying Mechanical Engineering a Good Choice for the Future?",
        image: asset("/images/blogs/1412202602.webp"),
        href: "/blogs/mechanical-engineering-a-good-choice-for-the-future",
    },
    {
        id: "05",
        date: "14 December 2026",
        category: "NCERC",
        title:
            "How Industry Integrated Engineering Programs Help Students Master Emerging Technologies and Build Successful Engineering Careers in Kerala",
        image: asset("/images/blogs/1412202603.webp"),
        href: "/blogs/how-industry-integrated-engineering-programs-help-students-master-emerging-technologies-and-build-successful-engineering-careers-in-kerala",
    },
    {
        id: "06",
        date: "14 December 2026",
        category: "MTE",
        title:
            "Why B.Tech Mechatronics Engineering at NCERC Is The Future of Smart Manufacturing Careers",
        image: asset("/images/blogs/1412202604.webp"),
        href: "/blogs/why-b.tech-mechatronics-engineering-at-NCERC-is-the-future-of-smart-manufacturing-careers",
    },
    {
        id: "07",
        date: "15 December 2026",
        category: "MTE",
        title:
            "Is Mechatronics Engineering Your Pathway to Securing Tomorrow's Opportunities?",
        image: asset("/images/blogs/15122026.webp"),
        href: "/blogs/mechatronics-engineering-your-pathway-to-securing-tomorrows-opportunities",
    },
    {
        id: "08",
        date: "15 December 2026",
        category: "NCERC",
        title:
            "The Rise of Smart Infrastructure and Career Opportunities for Engineering Students at NCERC",
        image: asset("/images/blogs/1512202601.webp"),
        href: "/blogs/the-rise-of-smart-infrastructure-and-career-opportunities-for-engineering-students-at-ncerc",
    },
    {
        id: "09",
        date: "15 December 2026",
        category: "M.Tech",
        title:
            "Why M.Tech CSE is the Best Choice for Tech Careers & the Best CSE Colleges in Kerala You Should Opt For",
        image: asset("/images/blogs/1512202602.webp"),
        href: "/blogs/why-mtech-cse-is-the-best-choice-for-tech-career-and-the-best-cse-colleges-in-kerala-you-should-opt-for",
    },
    {
        id: "10",
        date: "15 December 2026",
        category: "EEE",
        title:
            "Start Your Engineering Journey with the Best EEE College in Kerala",
        image: asset("/images/blogs/1512202603.webp"),
        href: "/blogs/start-your-engineering-journey-with-the-best-eee-college-in-kerala",
    },
    {
        id: "11",
        date: "15 December 2026",
        category: "ECE",
        title:
            "Start Your Engineering Journey with the Best EEE College in Kerala",
        image: asset("/images/blogs/1512202604.webp"),
        href: "/blogs/best-electronics-and-communication-engineering-colleges-in-kerala-how-to-choose-the-right-one",
    },
    {
        id: "12",
        date: "15 December 2026",
        category: "M.Tech",
        title:
            "How M.Tech in VLSI Design Opens Global Career Opportunities & Best College for M.Tech VLSI Design in Kerala",
        image: asset("/images/blogs/1512202605.webp"),
        href: "/blogs/how-mtech-in-vlsi-design-opens-global-career-opportunities-and-best-college-for-mtech-vlsi-design-in-kerala",
    },
    {
        id: "13",
        date: "15 December 2026",
        category: "NCERC",
        title:
            "Engineering Courses With Excellent Career Scope in Kerala & Top Engineering Colleges in Kerala You Should Choose",
        image: asset("/images/blogs/1512202606.webp"),
        href: "/blogs/engineering-courses-with-excellent-career-scope-in-kerala-and-top-engineering-colleges-in-kerala-you-should-choose",
    },




];

const categories = [
    "All",
    "NCERC",
    "Computer Science and Engineering",
    "MBA",
    "EEE",
    "Mech Engg",
    "MTE",
    "M.Tech",
    "ECE",
];

function BlogImage({
    src,
    alt,
    className = "",
}: {
    src: string;
    alt: string;
    className?: string;
}) {
    return (
        <div
            className={`
                relative
                overflow-hidden
                bg-[#e9e5dc]
                ${className}
            `}
        >
            <Image
                src={src}
                alt={alt}
                loading="lazy"
                fill
                sizes="(min-width: 1024px) 330px, 100vw"
                className="
                    h-full
                    w-full
                    object-cover
                    transition-transform
                    duration-700
                    ease-out
                    group-hover:scale-[1.045]
                "
            />

            <div
                className="
                    pointer-events-none
                    absolute
                    inset-0
                    bg-gradient-to-t
                    from-[#20235A]/20
                    via-transparent
                    to-transparent
                    opacity-70
                "
            />
        </div>
    );
}

function BlogCard({
    blog,
    index,
}: {
    blog: Blog;
    index: number;
}) {
    return (
        <article className="group relative flex h-full flex-col">
            <Link
                href={blog.href}
                target="_blank"
                rel="noopener noreferrer"
                className="block"
            >
                <BlogImage
                    src={blog.image}
                    alt={blog.title}
                    className="
                        aspect-[16/10]
                        rounded-[22px]
                    "
                />
            </Link>

            <div className="flex flex-1 flex-col pt-5">
                <div className="flex items-center justify-between gap-3">
                    <span
                        className="
                            inline-flex
                            items-center
                            rounded-full
                            border
                            border-[#20235A]/10
                            bg-[#20235A]/[0.035]
                            px-3
                            py-1.5
                            text-[9px]
                            font-semibold
                            uppercase
                            tracking-[0.16em]
                            text-[#20235A]
                        "
                    >
                        {blog.category}
                    </span>

                    <span className="text-[10px] font-medium tracking-[0.12em] text-slate-400">
                        {blog.date}
                    </span>
                </div>

                <Link
                    href={blog.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="
                        mt-4
                        block
                        font-serif
                        text-[21px]
                        font-medium
                        leading-[1.2]
                        tracking-[-0.015em]
                        text-[#20235A]
                        transition-colors
                        duration-200
                        group-hover:text-[#9b7a39]
                    "
                >
                    {blog.title}
                </Link>

                <div className="mt-auto pt-5">
                    <Link
                        href={blog.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="
                            inline-flex
                            items-center
                            gap-2
                            text-[10px]
                            font-semibold
                            uppercase
                            tracking-[0.16em]
                            text-[#20235A]
                        "
                    >
                        Read Story

                        <ArrowUpRight
                            size={14}
                            strokeWidth={1.7}
                            className="
                                transition-transform
                                duration-200
                                group-hover:translate-x-0.5
                                group-hover:-translate-y-0.5
                            "
                        />
                    </Link>
                </div>
            </div>

            <span
                className="
                    pointer-events-none
                    absolute
                    -left-3
                    top-0
                    font-serif
                    text-[10px]
                    font-semibold
                    tracking-[0.15em]
                    text-[#20235A]/20
                "
            >
                {String(index + 1).padStart(2, "0")}
            </span>
        </article>
    );
}

export default function Page() {
    const [activeCategory, setActiveCategory] =
        useState("All");

    const [searchQuery, setSearchQuery] = useState("");
    const [currentPage, setCurrentPage] = useState(1);

    const blogsPerPage = 9;

    const filteredBlogs = useMemo(() => {
        return blogs.filter((blog) => {
            const matchesCategory =
                activeCategory === "All" ||
                blog.category === activeCategory;

            const matchesSearch =
                blog.title
                    .toLowerCase()
                    .includes(searchQuery.toLowerCase()) ||
                blog.category
                    .toLowerCase()
                    .includes(searchQuery.toLowerCase());

            return matchesCategory && matchesSearch;
        });
    }, [activeCategory, searchQuery]);

    // Reset to the first page whenever the search or category changes.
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
        document.getElementById("all-stories")?.scrollIntoView({
            behavior: "smooth",
            block: "start",
        });
    };

    const featuredBlog = blogs[0];

    return (
        <main className="min-h-screen bg-[#faf7f2] text-[#20235A]">
            <SiteHeader />

            {/* ======================================================
                HERO
            ====================================================== */}

            <section className="relative overflow-hidden bg-[#20235A]">
                <div
                    className="
                        pointer-events-none
                        absolute
                        -right-28
                        -top-32
                        h-[430px]
                        w-[430px]
                        rounded-full
                        border
                        border-[#D2B87C]/15
                    "
                />

                <div
                    className="
                        pointer-events-none
                        absolute
                        -right-12
                        top-0
                        h-[300px]
                        w-[300px]
                        rounded-full
                        border
                        border-[#D2B87C]/10
                    "
                />

                <div
                    className="
                        pointer-events-none
                        absolute
                        bottom-[-100px]
                        left-[-80px]
                        h-[250px]
                        w-[250px]
                        rounded-full
                        bg-[#D2B87C]/5
                        blur-3xl
                    "
                />

                <div className="relative mx-auto max-w-8xl px-6 pb-20 pt-20 sm:px-8 lg:px-12 lg:pb-24 lg:pt-24">
                    <div className="grid items-end gap-12 lg:grid-cols-[1.15fr_0.85fr]">
                        <div>
                            <div className="mb-7 flex items-center gap-3">
                                <span className="h-px w-10 bg-[#D2B87C]" />

                                <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#D2B87C]">
                                    NCERC Journal
                                </span>
                            </div>

                            <h1
                                className="
                                    max-w-4xl
                                    font-serif
                                    text-5xl
                                    font-medium
                                    leading-[0.98]
                                    tracking-[-0.035em]
                                    text-white
                                    sm:text-6xl
                                    lg:text-7xl
                                "
                            >
                                Ideas that
                                <br />
                                <span className="text-[#D2B87C]">
                                    move minds.
                                </span>
                            </h1>

                            <p
                                className="
                                    mt-7
                                    max-w-2xl
                                    text-sm
                                    leading-7
                                    text-white/65
                                    sm:text-base
                                "
                            >
                                Explore perspectives, ideas and stories
                                from the world of engineering, technology,
                                business and education.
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
                                    <span className="text-4xl font-serif text-[#D2B87C]">
                                        {blogs.length}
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

            {/* ======================================================
                FEATURED STORY
            ====================================================== */}

            <section className="mx-auto max-w-8xl px-6 py-16 sm:px-8 lg:px-12 lg:py-24">
                <div className="mb-8 flex items-end justify-between gap-6">
                    <div>
                        <div className="mb-3 flex items-center gap-2">
                            <Sparkles
                                size={13}
                                strokeWidth={1.8}
                                className="text-[#9b7a39]"
                            />

                            <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#9b7a39]">
                                Featured
                            </span>
                        </div>

                        <h2 className="font-serif text-3xl font-medium tracking-[-0.02em] text-[#20235A] sm:text-4xl">
                            From the NCERC Journal
                        </h2>
                    </div>

                    <div className="hidden items-center gap-2 text-[10px] uppercase tracking-[0.16em] text-slate-400 sm:flex">
                        <span>01</span>
                        <span className="h-px w-8 bg-slate-300" />
                        <span>
                            {String(blogs.length).padStart(2, "0")}
                        </span>
                    </div>
                </div>

                <article className="group grid overflow-hidden rounded-[28px] bg-white shadow-[0_20px_70px_rgba(32,35,90,0.08)] lg:grid-cols-[1.08fr_0.92fr]">
                    <Link
                        href={featuredBlog.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block min-h-[320px] lg:min-h-[510px]"
                    >
                        <BlogImage
                            src={featuredBlog.image}
                            alt={featuredBlog.title}
                            className="h-full min-h-[320px] lg:min-h-[510px]"
                        />
                    </Link>

                    <div className="flex flex-col justify-between p-7 sm:p-10 lg:p-12">
                        <div>
                            <div className="flex items-center justify-between gap-4">
                                <span
                                    className="
                                        inline-flex
                                        rounded-full
                                        bg-[#D2B87C]/15
                                        px-3
                                        py-1.5
                                        text-[9px]
                                        font-semibold
                                        uppercase
                                        tracking-[0.16em]
                                        text-[#8d6d30]
                                    "
                                >
                                    {featuredBlog.category}
                                </span>

                                <span className="text-[10px] text-slate-400">
                                    {featuredBlog.date}
                                </span>
                            </div>

                            <div className="mt-10">
                                <p className="font-serif text-5xl leading-none text-[#20235A]/10">
                                    01
                                </p>

                                <h3
                                    className="
                                        mt-4
                                        max-w-xl
                                        font-serif
                                        text-3xl
                                        font-medium
                                        leading-[1.12]
                                        tracking-[-0.025em]
                                        text-[#20235A]
                                        sm:text-4xl
                                    "
                                >
                                    {featuredBlog.title}
                                </h3>
                            </div>
                        </div>

                        <div className="mt-10 border-t border-slate-200 pt-6">
                            <Link
                                href={featuredBlog.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="
                                    inline-flex
                                    items-center
                                    gap-3
                                    text-[10px]
                                    font-semibold
                                    uppercase
                                    tracking-[0.18em]
                                    text-[#20235A]
                                    transition-colors
                                    duration-200
                                    hover:text-[#9b7a39]
                                "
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

            {/* ======================================================
                BLOG DIRECTORY
            ====================================================== */}

            <section
                id="all-stories"
                className="border-t border-[#20235A]/10 bg-white"
            >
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
                                Discover perspectives covering technology,
                                engineering, management, careers and the
                                changing world of higher education.
                            </p>
                        </div>

                        <div
                            className="
                                flex
                                w-full
                                items-center
                                gap-3
                                rounded-full
                                border
                                border-slate-200
                                bg-[#faf7f2]
                                px-4
                                py-3
                                lg:w-[280px]
                            "
                        >
                            <Search
                                size={16}
                                strokeWidth={1.8}
                                className="shrink-0 text-slate-400"
                            />

                            <input
                                type="search"
                                value={searchQuery}
                                onChange={(event) =>
                                    setSearchQuery(event.target.value)
                                }
                                placeholder="Search stories..."
                                className="
                                    w-full
                                    bg-transparent
                                    text-xs
                                    text-[#20235A]
                                    outline-none
                                    placeholder:text-slate-400
                                "
                            />
                        </div>
                    </div>

                    <div className="mt-10 flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
                        {categories.map((category) => {
                            const isActive =
                                activeCategory === category;

                            return (
                                <button
                                    key={category}
                                    type="button"
                                    onClick={() =>
                                        setActiveCategory(category)
                                    }
                                    className={`
                                        shrink-0
                                        rounded-full
                                        border
                                        px-4
                                        py-2.5
                                        text-[10px]
                                        font-semibold
                                        uppercase
                                        tracking-[0.12em]
                                        transition-all
                                        duration-200
                                        ${isActive
                                            ? "border-[#20235A] bg-[#20235A] text-white"
                                            : "border-slate-200 bg-white text-slate-500 hover:border-[#20235A]/30 hover:text-[#20235A]"
                                        }
                                    `}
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

                            {/* PAGINATION */}
                            {totalPages > 1 && (
                                <div className="mt-16 flex flex-col items-center gap-6 border-t border-slate-200 pt-8 sm:flex-row sm:justify-between">
                                    <p className="text-xs text-slate-500">
                                        Showing{" "}
                                        <span className="font-semibold text-[#20235A]">
                                            {(currentPage - 1) * blogsPerPage + 1}
                                        </span>
                                        {" "}to{" "}
                                        <span className="font-semibold text-[#20235A]">
                                            {Math.min(
                                                currentPage * blogsPerPage,
                                                filteredBlogs.length
                                            )}
                                        </span>
                                        {" "}of{" "}
                                        <span className="font-semibold text-[#20235A]">
                                            {filteredBlogs.length}
                                        </span>
                                        {" "}stories
                                    </p>

                                    <nav
                                        aria-label="Blog pagination"
                                        className="flex items-center gap-2"
                                    >
                                        {/* PREVIOUS */}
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

                                        {/* PAGE NUMBERS */}
                                        <div className="flex items-center gap-1.5">
                                            {Array.from(
                                                { length: totalPages },
                                                (_, index) => index + 1
                                            ).map((page) => (
                                                <button
                                                    key={page}
                                                    type="button"
                                                    onClick={() => goToPage(page)}
                                                    aria-label={`Go to page ${page}`}
                                                    aria-current={
                                                        currentPage === page
                                                            ? "page"
                                                            : undefined
                                                    }
                                                    className={`flex h-10 w-10 items-center justify-center rounded-full text-xs font-semibold transition-all duration-200 ${currentPage === page
                                                        ? "bg-[#20235A] text-white shadow-md"
                                                        : "border border-slate-200 bg-white text-slate-500 hover:border-[#D2B87C] hover:text-[#20235A]"
                                                        }`}
                                                >
                                                    {String(page).padStart(2, "0")}
                                                </button>
                                            ))}
                                        </div>

                                        {/* NEXT */}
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
                                <p className="font-serif text-2xl text-[#20235A]">
                                    No stories found
                                </p>

                                <p className="mt-2 text-sm text-slate-400">
                                    Try another search or category.
                                </p>
                            </div>
                        </div>
                    )}
                </div>
            </section>



            <FooterSection />
        </main>
    );
};