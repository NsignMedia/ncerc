import type { Metadata } from "next";
import Link from "next/link";
import {
    ArrowRight,
    ArrowUpRight,
    BookOpen,
    CalendarDays,
    GraduationCap,
    MapPin,
    CircuitBoard,
} from "lucide-react";

import SiteHeader from "@/components/header/SiteHeader";
import FooterSection from "@/components/home/FooterSection";
import { asset } from "@/lib/asset";

export const metadata: Metadata = {
    title: "Best engineering colleges in Kerala| Engineering college in Palakkad",
    description:
        "Explore industry-focused B.Tech, M.Tech, MBA, and MCA programs at NCERC, one of the best engineering colleges in Kerala, with excellent career opportunities and modern learning facilities.",
    keywords: [
        "best engineering colleges in Kerala",
        "Best engineering college in Kerala",
        "top engineering colleges in kerala",
        "engineering college in Kerala",
        "Top B.Tech Colleges in Kerala",
        "Best colleges for engineering in Kerala",
    ],
};

/* =========================================================
   ARTICLE NAVIGATION
========================================================= */

const articleSections = [
    {
        id: "engineering-courses",
        number: "01",
        title: "Engineering Courses Offered at NCERC",
    },
    {
        id: "why-ncerc",
        number: "02",
        title: "Why NCERC Stands Among the Top Engineering Colleges in Kerala",
    },
    {
        id: "choose-engineering-program",
        number: "03",
        title: "Select the Best Engineering Program for Your Bright Future",
    },
];

const ncercUrl = "/";

/* =========================================================
   PAGE
========================================================= */

export default function BlogpageThirteen() {
    return (
        <main className="overflow-hidden bg-[#faf7f2] text-[#20235A]">
            {/* HEADER */}
            <SiteHeader />

            {/* =====================================================
                EDITORIAL MAGAZINE HERO
            ===================================================== */}

            <section className="relative isolate overflow-hidden bg-[#20235A]">
                {/* Background decoration */}
                <div className="pointer-events-none absolute -left-40 top-20 h-[500px] w-[500px] rounded-full border border-white/[0.06]" />
                <div className="pointer-events-none absolute -left-20 top-40 h-[350px] w-[350px] rounded-full border border-[#D2B87C]/10" />
                <div className="pointer-events-none absolute bottom-0 right-0 h-[400px] w-[400px] rounded-full bg-[#D2B87C]/[0.04] blur-3xl" />

                <div className="relative mx-auto max-w-[1500px] px-6 pb-10 pt-32 sm:px-10 lg:px-16 lg:pb-12 lg:pt-36">
                    {/* Editorial top bar */}
                    <div className="mb-10 flex items-center justify-between gap-4 border-b border-white/15 pb-5 lg:mb-14">
                        <div className="flex items-center gap-3">
                            <span className="h-px w-8 bg-[#D2B87C]" />
                            <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#E4CA91]">
                                NCERC Journal
                            </span>
                        </div>

                        <span className="text-right text-[9px] font-medium uppercase tracking-[0.2em] text-white/60 sm:text-[10px]">
                            Engineering · Technology · Education
                        </span>
                    </div>

                    {/* Main split layout */}
                    <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 xl:gap-20">
                        {/* LEFT: Content */}
                        <div className="relative z-10 max-w-[760px]">
                            {/* Category */}
                            <div className="mb-8 flex flex-wrap items-center gap-3">
                                <span className="rounded-full border border-[#D2B87C]/50 bg-[#D2B87C]/10 px-4 py-2 text-[9px] font-semibold uppercase tracking-[0.22em] text-[#E4CA91]">
                                    Engineering Education
                                </span>

                                <span className="text-[10px] uppercase tracking-[0.18em] text-white/60">
                                    B.Tech · M.Tech · MBA · MCA
                                </span>
                            </div>

                            {/* Main heading */}
                            <h1 className="font-serif text-[clamp(2.6rem,5.1vw,4.2rem)] font-medium leading-[1.04] tracking-[-0.045em] text-white">
                                Engineering Courses
                                <span className="block text-[#E3C98F]">
                                    With Excellent
                                </span>
                                Career Scope
                                <span className="block text-[#E3C98F]">
                                    in Kerala
                                </span>
                            </h1>

                            <h2 className="mt-5 max-w-[650px] font-serif text-[clamp(1.45rem,2.5vw,2.5rem)] leading-[1.2] tracking-[-0.025em] text-white/90">
                                Top Engineering Colleges in Kerala You Should
                                Choose
                            </h2>

                            {/* CTA */}
                            <div className="mt-9 flex flex-col items-start gap-5 sm:flex-row sm:items-center">
                                <Link
                                    href="#article"
                                    className="group inline-flex min-h-12 w-full items-center justify-center gap-4 bg-[#D2B87C] px-7 py-3 text-[10px] font-bold uppercase tracking-[0.18em] text-[#20235A] transition-all duration-300 hover:bg-white sm:w-fit"
                                >
                                    Explore the article
                                    <ArrowRight
                                        size={15}
                                        className="transition-transform duration-300 group-hover:translate-x-1"
                                    />
                                </Link>
                            </div>

                            {/* Bottom content metadata */}
                            <div className="mt-12 flex flex-wrap items-center gap-x-7 gap-y-4 border-t border-white/15 pt-6">
                                <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.15em] text-white/65">
                                    <BookOpen
                                        size={14}
                                        className="text-[#D2B87C]"
                                    />
                                    NCERC Editorial
                                </div>

                                <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.15em] text-white/65">
                                    <GraduationCap
                                        size={15}
                                        className="text-[#D2B87C]"
                                    />
                                    Engineering Programmes
                                </div>
                            </div>
                        </div>

                        {/* RIGHT: Image composition */}
                        <div className="relative mx-auto w-full max-w-[620px] lg:ml-auto">
                            <div className="pointer-events-none absolute inset-0 scale-90 bg-[#D2B87C]/10 blur-[90px]" />

                            <div className="group relative aspect-[4/4.5] overflow-hidden sm:aspect-[5/4.5] lg:aspect-[4/4.8]">
                                <div
                                    className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-105"
                                    style={{
                                        backgroundImage: `url(${asset(
                                            "/images/blogs/1512202606.webp"
                                        )})`,
                                        WebkitMaskImage:
                                            "linear-gradient(to right, transparent 0%, black 12%, black 88%, transparent 100%), linear-gradient(to bottom, transparent 0%, black 10%, black 88%, transparent 100%)",
                                        WebkitMaskComposite: "source-in",
                                        maskImage:
                                            "linear-gradient(to right, transparent 0%, black 12%, black 88%, transparent 100%), linear-gradient(to bottom, transparent 0%, black 10%, black 88%, transparent 100%)",
                                    }}
                                />

                                {/* Atmospheric overlays */}
                                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#20235A]/75 via-transparent to-[#20235A]/20" />
                                <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#20235A]/30 via-transparent to-[#20235A]/10" />

                                {/* Image label */}
                                <div className="absolute left-5 top-5 flex items-center gap-3 border border-white/25 bg-[#20235A]/70 px-4 py-3 backdrop-blur-md sm:left-7 sm:top-7">
                                    <span className="h-2 w-2 rounded-full bg-[#D2B87C]" />
                                    <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-white">
                                        NCERC Journal
                                    </span>
                                </div>

                                {/* Image bottom caption */}
                                <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                                    <span className="text-[9px] font-semibold uppercase tracking-[0.25em] text-[#E3C98F]">
                                        Engineering Education
                                    </span>

                                    <p className="mt-3 max-w-[350px] text-left font-serif text-2xl leading-snug text-white sm:text-3xl">
                                        Engineering Courses at NCERC
                                    </p>

                                    <div className="mt-5 h-px w-16 bg-[#D2B87C]" />
                                </div>
                            </div>

                            {/* Floating NCERC label */}
                            <div className="absolute -bottom-5 -right-3 z-10 flex h-[88px] w-[88px] flex-col items-center justify-center border border-[#D2B87C]/50 bg-[#D2B87C] text-[#20235A] shadow-xl sm:-right-6 sm:h-[105px] sm:w-[105px]">
                                <GraduationCap
                                    size={32}
                                    strokeWidth={1.5}
                                />
                                <span className="mt-2 text-[8px] font-bold uppercase tracking-[0.18em]">
                                    NCERC
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Bottom editorial footer */}
                    <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-6 lg:mt-20">
                        <span className="text-[9px] uppercase tracking-[0.22em] text-white/50">
                            Engineering · Technology · Education
                        </span>

                        <span className="text-[9px] uppercase tracking-[0.22em] text-[#E3C98F]">
                            NCERC Journal
                        </span>
                    </div>
                </div>
            </section>

            {/* =====================================================
                ARTICLE INTRODUCTION
            ===================================================== */}

            <section className="border-b border-[#20235A]/10 bg-[#faf7f2]">
                <div className="mx-auto grid max-w-[1300px] gap-10 px-6 py-20 sm:px-10 lg:grid-cols-[1fr_320px] lg:gap-20 lg:px-16 lg:py-28">
                    {/* Introduction */}
                    <div>
                        <div className="mb-7 flex items-center gap-3">
                            <span className="h-px w-9 bg-[#B89552]" />
                            <span className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#9B7A3F]">
                                The Perspective
                            </span>
                        </div>

                        <h2 className="max-w-[850px] font-serif text-4xl leading-[1.2] tracking-[-0.025em] text-[#20235A] sm:text-5xl lg:text-[58px]">
                            Engineering Courses With Excellent Career Scope in
                            Kerala
                        </h2>

                        <p className="mt-8 max-w-[800px] text-justify text-sm leading-[2] text-[#555D70] sm:text-[15px]">
                            Selecting an appropriate engineering program is a
                            crucial decision that needs to be made by all
                            aspiring students who plan to have a bright future
                            ahead. Kerala State is an excellent choice for
                            technical education owing to its excellent
                            educational facilities, programs that suit industry
                            needs, superior placement, and modern
                            infrastructure. Engineering students searching for
                            the{" "}
                            <Link
                                href={ncercUrl}
                                className="font-medium text-[#B89552] hover:underline"
                            >
                                best engineering college in Kerala
                            </Link>{" "}
                            tend to choose those colleges offering comprehensive
                            learning and engineering programs.
                        </p>

                        <p className="mt-5 max-w-[800px] text-justify text-sm leading-[2] text-[#555D70] sm:text-[15px]">
                            Being one of the{" "}
                            <Link
                                href={ncercUrl}
                                className="font-medium text-[#B89552] hover:underline"
                            >
                                top engineering colleges in Kerala
                            </Link>
                            , the Nehru College of Engineering and Research
                            Centre (NCERC) has gained a good reputation for
                            providing quality education in engineering courses
                            that have immense prospects. The institute is
                            located in Thrissur, where it offers state-of-the-art
                            learning facilities and career opportunities for
                            its students.
                        </p>
                    </div>

                    {/* Article Overview */}
                    <aside className="h-fit border border-[#20235A]/10 bg-white p-7 lg:mt-14 lg:p-8">
                        <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#A4864A]">
                            Article Overview
                        </span>

                        <h3 className="mt-4 font-serif text-2xl text-[#20235A]">
                            Engineering at NCERC
                        </h3>

                        <div className="mt-7 space-y-6">
                            <div className="flex items-start gap-4">
                                <BookOpen className="mt-1 h-5 w-5 shrink-0 text-[#B89552]" />
                                <div>
                                    <p className="text-xs font-semibold text-[#20235A]">
                                        Programmes
                                    </p>
                                    <p className="mt-1 text-xs leading-6 text-[#777D8C]">
                                        B.Tech, M.Tech, MBA and MCA
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <CircuitBoard className="mt-1 h-5 w-5 shrink-0 text-[#B89552]" />
                                <div>
                                    <p className="text-xs font-semibold text-[#20235A]">
                                        Learning
                                    </p>
                                    <p className="mt-1 text-xs leading-6 text-[#777D8C]">
                                        Engineering and technology
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#B89552]" />
                                <div>
                                    <p className="text-xs font-semibold text-[#20235A]">
                                        Location
                                    </p>
                                    <p className="mt-1 text-xs leading-6 text-[#777D8C]">
                                        Thrissur, Kerala
                                    </p>
                                </div>
                            </div>
                        </div>
                    </aside>
                </div>
            </section>

            {/* =====================================================
                ARTICLE BODY + TABLE OF CONTENTS
            ===================================================== */}

            <section
                id="article"
                className="bg-[#fffdfa] lg:h-[100svh] lg:overflow-hidden"
            >
                <div className="mx-auto grid max-w-[1500px] gap-12 px-6 py-14 sm:px-10 lg:h-full lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-16 lg:px-16 lg:py-0">
                    {/* Article navigation */}
                    <aside className="h-fit lg:h-full lg:overflow-y-auto lg:overscroll-contain lg:py-12 lg:pr-3">
                        <div className="border-t-2 border-[#B89552] pt-6">
                            <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#9B7A3F]">
                                In this article
                            </span>

                            <div className="mt-7 space-y-6">
                                {articleSections.map((item) => (
                                    <a
                                        key={item.id}
                                        href={`#${item.id}`}
                                        className="group flex gap-4"
                                    >
                                        <span className="font-serif text-lg text-[#B89552]">
                                            {item.number}
                                        </span>

                                        <span className="text-xs leading-6 text-[#656B7A] transition-colors group-hover:text-[#A4864A]">
                                            {item.title}
                                        </span>
                                    </a>
                                ))}
                            </div>
                        </div>

                        {/* Sidebar CTA */}
                        <div className="mt-12 hidden border border-[#20235A]/10 bg-[#faf7f2] p-6 lg:block">
                            <GraduationCap className="h-7 w-7 text-[#B89552]" />

                            <p className="mt-5 text-left font-serif text-xl text-[#20235A]">
                                NCERC
                            </p>

                            <Link
                                href={ncercUrl}
                                className="mt-5 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.15em] text-[#9B7A3F] hover:text-[#20235A]"
                            >
                                Explore NCERC
                                <ArrowUpRight size={14} />
                            </Link>
                        </div>
                    </aside>

                    {/* Article content panel */}
                    <div
                        className="min-w-0 lg:h-full lg:overflow-y-auto lg:overscroll-contain lg:scroll-smooth lg:py-12 lg:pr-5 lg:[scrollbar-gutter:stable]"
                        aria-label="Article content"
                    >
                        <article className="min-w-0">
                            {/* =================================================
                                01 — ENGINEERING COURSES
                            ================================================= */}

                            <section
                                id="engineering-courses"
                                className="scroll-mt-8"
                            >
                                <div className="mb-6 flex items-center gap-4">
                                    <span className="font-serif text-5xl text-[#D2B87C]">
                                        01
                                    </span>
                                    <div className="h-px flex-1 bg-[#20235A]/10" />
                                </div>

                                <h2 className="font-serif text-3xl leading-[1.2] tracking-[-0.025em] text-[#20235A] sm:text-[42px]">
                                    Engineering Courses Offered at NCERC
                                </h2>

                                <p className="mt-7 text-justify text-sm leading-[2] text-[#555D70] sm:text-[15px]">
                                    Many students seeking the{" "}
                                    <Link
                                        href={ncercUrl}
                                        className="font-medium text-[#B89552] hover:underline"
                                    >
                                        best colleges for engineering in Kerala
                                    </Link>{" "}
                                    tend to prefer colleges that provide
                                    industry-related courses, modern facilities,
                                    and proper assistance with job placements.
                                    The Nehru College of Engineering and
                                    Research Centre (NCERC), NAAC-accredited
                                    (Grade A), AICTE-approved, New Delhi, and
                                    APJ Abdul Kalam Technological University
                                    (KTU) affiliated college is a place where
                                    you can find a lot of future-oriented
                                    courses for you.
                                </p>

                                {/* Bachelor's courses */}
                                <div className="mt-10">
                                    <h3 className="font-serif text-2xl leading-snug text-[#20235A] sm:text-3xl">
                                        Bachelor’s of Technology Courses
                                    </h3>

                                    <div className="my-6 grid gap-3 sm:grid-cols-2">
                                        {[
                                            "Computer Science and Engineering (NBA Accredited)",
                                            "Computer Science and Engineering (AI & ML)",
                                            "Electrical and Computer Engineering (NBA Accredited)",
                                            "Electronics and Communication Engineering (NBA Accredited)",
                                            "Mechanical Engineering (Industry Integrated)",
                                            "Mechatronics Engineering (NBA Accredited)",
                                        ].map((course, index) => (
                                            <div
                                                key={course}
                                                className="flex items-start gap-4 border border-[#20235A]/10 bg-white px-5 py-4"
                                            >
                                                <span className="font-serif text-lg text-[#B89552]">
                                                    {String(index + 1).padStart(
                                                        2,
                                                        "0"
                                                    )}
                                                </span>

                                                <span className="text-sm leading-6 text-[#555D70]">
                                                    {course}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Master's courses */}
                                <div className="mt-12">
                                    <h3 className="font-serif text-2xl leading-snug text-[#20235A] sm:text-3xl">
                                        Master’s of Technology Courses
                                    </h3>

                                    <div className="my-6 grid gap-3 sm:grid-cols-2">
                                        {[
                                            "Computer Science & Engineering",
                                            "Energy Systems",
                                            "VLSI Design",
                                            "Artificial Intelligence & Data Science",
                                        ].map((course, index) => (
                                            <div
                                                key={course}
                                                className="flex items-center gap-4 border border-[#20235A]/10 bg-white px-5 py-4"
                                            >
                                                <span className="font-serif text-lg text-[#B89552]">
                                                    {String(index + 1).padStart(
                                                        2,
                                                        "0"
                                                    )}
                                                </span>

                                                <span className="text-sm text-[#555D70]">
                                                    {course}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Management and computer applications */}
                                <div className="mt-12">
                                    <h3 className="font-serif text-2xl leading-snug text-[#20235A] sm:text-3xl">
                                        Courses in Management and Computer
                                        Applications
                                    </h3>

                                    <div className="my-6 grid gap-3 sm:grid-cols-2">
                                        {[
                                            "Master of Business Administration (MBA)",
                                            "Master of Computer Application (MCA)",
                                        ].map((course, index) => (
                                            <div
                                                key={course}
                                                className="flex items-center gap-4 border border-[#20235A]/10 bg-white px-5 py-4"
                                            >
                                                <span className="font-serif text-lg text-[#B89552]">
                                                    {String(index + 1).padStart(
                                                        2,
                                                        "0"
                                                    )}
                                                </span>

                                                <span className="text-sm text-[#555D70]">
                                                    {course}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <p className="mt-8 text-justify text-sm leading-[2] text-[#555D70] sm:text-[15px]">
                                    It is because of such high-end academic
                                    programs that NCERC is considered one of
                                    the{" "}
                                    <Link
                                        href={ncercUrl}
                                        className="font-medium text-[#B89552] hover:underline"
                                    >
                                        best engineering colleges in Kerala
                                    </Link>
                                    , and a favoured institution for aspiring
                                    candidates seeking the{" "}
                                    <Link
                                        href={ncercUrl}
                                        className="font-medium text-[#B89552] hover:underline"
                                    >
                                        Best B.Tech colleges in Kerala
                                    </Link>
                                    . The institution supports students in
                                    acquiring a bright career in engineering,
                                    technology, management, and research through
                                    innovative and experiential learning under
                                    the guidance of experienced faculty.
                                </p>

                                <p className="mt-5 text-justify text-sm leading-[2] text-[#555D70] sm:text-[15px]">
                                    Prospective candidates searching for the{" "}
                                    <Link
                                        href={ncercUrl}
                                        className="font-medium text-[#B89552] hover:underline"
                                    >
                                        top engineering college in Kerala
                                    </Link>
                                    , or{" "}
                                    <Link
                                        href={ncercUrl}
                                        className="font-medium text-[#B89552] hover:underline"
                                    >
                                        best engineering colleges in Palakkad
                                    </Link>{" "}
                                    will always prefer NCERC due to its high-end
                                    academic programs, modern laboratories,
                                    placement opportunities, and skill-based
                                    training programs.
                                </p>
                            </section>

                            {/* =================================================
                                02 — WHY NCERC
                            ================================================= */}

                            <section
                                id="why-ncerc"
                                className="mt-20 scroll-mt-8"
                            >
                                <div className="mb-6 flex items-center gap-4">
                                    <span className="font-serif text-5xl text-[#D2B87C]">
                                        02
                                    </span>
                                    <div className="h-px flex-1 bg-[#20235A]/10" />
                                </div>

                                <h2 className="font-serif text-3xl leading-[1.2] tracking-[-0.025em] text-[#20235A] sm:text-[42px]">
                                    Why NCERC Stands Among the Top Engineering
                                    Colleges in Kerala
                                </h2>

                                <p className="mt-7 text-justify text-sm leading-[2] text-[#555D70] sm:text-[15px]">
                                    While searching for an{" "}
                                    <Link
                                        href={ncercUrl}
                                        className="font-medium text-[#B89552] hover:underline"
                                    >
                                        engineering college in Kerala
                                    </Link>
                                    , a student’s first preference will be a
                                    combination of these factors. NCERC
                                    provides these factors in abundance through
                                    modern laboratories, experienced teachers,
                                    specialised centres, internships, and
                                    industry connections.
                                </p>

                                <p className="mt-5 text-justify text-sm leading-[2] text-[#555D70] sm:text-[15px]">
                                    The college promotes participation from its
                                    students in technical competitions,
                                    workshops, industrial visits, research work,
                                    and other skill development activities,
                                    which make them more employable. This
                                    hands-on training makes NCERC the{" "}
                                    <Link
                                        href={ncercUrl}
                                        className="font-medium text-[#B89552] hover:underline"
                                    >
                                        best engineering college in Palakkad
                                    </Link>{" "}
                                    as well as one of the most popular among
                                    engineering aspirants.
                                </p>

                                <p className="mt-5 text-justify text-sm leading-[2] text-[#555D70] sm:text-[15px]">
                                    The next benefit of this engineering college
                                    is its futuristic outlook and industry-focused
                                    education. The students are given both
                                    theoretical and practical knowledge about
                                </p>
                            </section>

                            {/* =================================================
                                03 — SELECT THE BEST PROGRAM
                            ================================================= */}

                            <section
                                id="choose-engineering-program"
                                className="mt-20 scroll-mt-8"
                            >
                                <div className="mb-6 flex items-center gap-4">
                                    <span className="font-serif text-5xl text-[#D2B87C]">
                                        03
                                    </span>
                                    <div className="h-px flex-1 bg-[#20235A]/10" />
                                </div>

                                <h2 className="font-serif text-3xl leading-[1.2] tracking-[-0.025em] text-[#20235A] sm:text-[42px]">
                                    Select the Best Engineering Program for
                                    Your Bright Future
                                </h2>

                                <p className="mt-7 text-justify text-sm leading-[2] text-[#555D70] sm:text-[15px]">
                                    Choosing the best specialisation at an
                                    established institution will pave the way
                                    to a successful future. For those aspiring
                                    to attend some of the{" "}
                                    <Link
                                        href={ncercUrl}
                                        className="font-medium text-[#B89552] hover:underline"
                                    >
                                        best engineering college in Kerala
                                    </Link>
                                    , it is vital to choose an institution that
                                    offers quality education, experience, and
                                    opportunities to secure employment.
                                </p>

                                <p className="mt-5 text-justify text-sm leading-[2] text-[#555D70] sm:text-[15px]">
                                    NCERC is still among the most sought-after
                                    institutions in Kerala because of its highly
                                    valued career-based engineering courses,
                                    state-of-the-art facilities, and creation
                                    of well-prepared individuals for the
                                    industry. If you intend to study Computer
                                    Science, Robotics, Civil Engineering,
                                    Artificial Intelligence, or Electronics,
                                    then choosing the best institution will
                                    ensure a bright future.
                                </p>
                            </section>

                            {/* Article closing note */}
                            <div className="mt-16 flex flex-col items-center border-t border-[#20235A]/10 py-10 text-center">
                                <div className="mb-4 h-px w-12 bg-[#D2B87C]" />

                                <span className="text-[9px] font-bold uppercase tracking-[0.28em] text-[#9297A3]">
                                    NCERC Journal
                                </span>

                                <p className="mt-3 font-serif text-lg italic text-[#20235A]">
                                    Engineering Courses at NCERC
                                </p>
                            </div>
                        </article>
                    </div>
                </div>
            </section>

            {/* FOOTER */}
            <FooterSection />
        </main>
    );
}