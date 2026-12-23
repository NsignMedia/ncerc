import type { Metadata } from "next";
import Link from "next/link";
import {
    ArrowRight,
    ArrowUpRight,
    BookOpen,
    CalendarDays,
    GraduationCap,
    Cpu,
    CircuitBoard,
    Microscope,
    BriefcaseBusiness,
    Globe2,
    Award,
    Lightbulb,
    Users,
    CheckCircle2,
} from "lucide-react";

import SiteHeader from "@/components/header/SiteHeader";
import FooterSection from "@/components/home/FooterSection";
import { asset } from "@/lib/asset";

/* =========================================================
   SEO METADATA
========================================================= */

export const metadata: Metadata = {
    title:
        "Best Engineering Colleges for VLSI Design | Best Engineering Colleges in Thrissur",
    description:
        "Looking for the Best College for M.Tech VLSI Design in Kerala? NCERC is one of the top engineering colleges in Thrissur, offering industry-focused M.Tech VLSI Design courses, advanced labs, expert faculty, and excellent placement opportunities.",
    keywords: [
        "Best College for M.Tech VLSI Design in Kerala",
        "M.Tech VLSI Design Admission Kerala",
        "Top M.Tech VLSI Design College in Kerala",
        "Best Engineering College for VLSI Design",
        "M.Tech VLSI Design Course in Kerala",
        "Best VLSI Design College in South India",
    ],
};

/* =========================================================
   ARTICLE NAVIGATION
========================================================= */

const articleSections = [
    {
        id: "global-career-scope",
        number: "01",
        title: "Why M.Tech in VLSI Design Has Excellent Global Career Scope",
    },
    {
        id: "ncerc-vlsi",
        number: "02",
        title: "Why NCERC is the Best College for M.Tech VLSI Design in Kerala",
    },
    {
        id: "placement-opportunities",
        number: "03",
        title: "Yet another significant benefit of opting for NCERC is its excellent placement prospects.",
    },
];

const vlsiCourseUrl = "/visi-design";

/* =========================================================
   PAGE
========================================================= */

export default function BlogpageTwelve() {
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
                            VLSI Design · Semiconductors · Technology
                        </span>
                    </div>

                    {/* Main split layout */}
                    <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 xl:gap-20">

                        {/* LEFT: Content */}
                        <div className="relative z-10 max-w-[760px]">

                            {/* Category */}
                            <div className="mb-8 flex flex-wrap items-center gap-3">
                                <span className="rounded-full border border-[#D2B87C]/50 bg-[#D2B87C]/10 px-4 py-2 text-[9px] font-semibold uppercase tracking-[0.22em] text-[#E4CA91]">
                                    M.Tech VLSI Design
                                </span>

                                <span className="text-[10px] uppercase tracking-[0.18em] text-white/60">
                                    Semiconductors · Chip Design · Technology
                                </span>
                            </div>

                            {/* Main heading */}
                            <h1 className="font-serif text-[clamp(2.6rem,5.1vw,4.2rem)] font-medium leading-[1.04] tracking-[-0.045em] text-white">
                                How M.Tech in
                                <span className="block text-[#E3C98F]">
                                    VLSI Design Opens
                                </span>
                                Global Career
                                <span className="block text-[#E3C98F]">
                                    Opportunities
                                </span>
                            </h1>

                            <h2 className="mt-5 max-w-[650px] font-serif text-[clamp(1.45rem,2.5vw,2.5rem)] leading-[1.2] tracking-[-0.025em] text-white/90">
                                Best College for M.Tech VLSI Design in Kerala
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
                                    <BookOpen size={14} className="text-[#D2B87C]" />
                                    NCERC Editorial
                                </div>

                                <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.15em] text-white/65">
                                    <GraduationCap size={15} className="text-[#D2B87C]" />
                                    M.Tech VLSI Design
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
                                        backgroundImage: `url(${asset("/images/blogs/1512202605.webp")})`,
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
                                        VLSI Design · Semiconductors
                                    </span>

                                    <p className="mt-3 max-w-[350px] text-left font-serif text-2xl leading-snug text-white sm:text-3xl">
                                        M.Tech VLSI Design
                                    </p>

                                    <div className="mt-5 h-px w-16 bg-[#D2B87C]" />
                                </div>
                            </div>

                            {/* Floating edition number */}
                            <div className="absolute -bottom-5 -right-3 z-10 flex h-[88px] w-[88px] flex-col items-center justify-center border border-[#D2B87C]/50 bg-[#D2B87C] text-[#20235A] shadow-xl sm:-right-6 sm:h-[105px] sm:w-[105px]">
                                <span className="font-serif text-3xl leading-none sm:text-4xl">
                                    12
                                </span>
                                <span className="mt-2 text-[8px] font-bold uppercase tracking-[0.18em]">
                                    Edition
                                </span>
                            </div>

                        </div>
                    </div>

                    {/* Bottom editorial footer */}
                    <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-6 lg:mt-20">
                        <span className="text-[9px] uppercase tracking-[0.22em] text-white/50">
                            VLSI Design · Semiconductors · Technology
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
                            How M.Tech in VLSI Design Opens Global Career Opportunities
                        </h2>

                        <p className="mt-8 max-w-[800px] text-justify text-sm leading-[2] text-[#555D70] sm:text-[15px]">
                            The demand for skilled VLSI experts is rising fast globally owing to innovations in the field of semiconductors, embedded system technology, artificial intelligence, robotics, and consumer electronics. Starting from smartphones to medical equipment, automobiles, and aerospace systems, every modern gadget is powered by VLSI technology. The rising demand has led to the growth of{" "}
                            <Link
                                href={vlsiCourseUrl}
                                className="font-medium text-[#B89552] hover:underline"
                            >
                                M.Tech in VLSI Design
                            </Link>{" "}
                            program as one of the brightest career options for engineering graduates aspiring to have a successful career globally.
                        </p>

                        <p className="mt-5 max-w-[800px] text-justify text-sm leading-[2] text-[#555D70] sm:text-[15px]">
                            Among students seeking the{" "}
                            <Link
                                href={vlsiCourseUrl}
                                className="font-medium text-[#B89552] hover:underline"
                            >
                                Best College for M.Tech VLSI Design in Kerala
                            </Link>
                            , the name that comes first is the Nehru College of Engineering & Research Centre (NCERC), which offers quality industry-oriented technical education along with state-of-the-art infrastructure and excellent faculty to help develop skilled engineers who can match global industry standards. Being known as one of the{" "}
                            <Link
                                href={vlsiCourseUrl}
                                className="font-medium text-[#B89552] hover:underline"
                            >
                                Best M.Tech VLSI Design Colleges in Kerala
                            </Link>
                            , NCERC focuses on the technical education of its students.
                        </p>

                    </div>

                    {/* Article Overview */}
                    <aside className="h-fit border border-[#20235A]/10 bg-white p-7 lg:mt-14 lg:p-8">

                        <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#A4864A]">
                            Article Overview
                        </span>

                        <h3 className="mt-4 font-serif text-2xl text-[#20235A]">
                            What You Will Discover
                        </h3>

                        <div className="mt-7 space-y-6">

                            <div className="flex items-start gap-4">
                                <BookOpen className="mt-1 h-5 w-5 shrink-0 text-[#B89552]" />
                                <div>
                                    <p className="text-xs font-semibold text-[#20235A]">
                                        Topic
                                    </p>
                                    <p className="mt-1 text-xs leading-6 text-[#777D8C]">
                                        M.Tech VLSI Design
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <CircuitBoard className="mt-1 h-5 w-5 shrink-0 text-[#B89552]" />
                                <div>
                                    <p className="text-xs font-semibold text-[#20235A]">
                                        Focus
                                    </p>
                                    <p className="mt-1 text-xs leading-6 text-[#777D8C]">
                                        Semiconductors, Chip Design and Embedded Systems
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <CalendarDays className="mt-1 h-5 w-5 shrink-0 text-[#B89552]" />
                                <div>
                                    <p className="text-xs font-semibold text-[#20235A]">
                                        Programme
                                    </p>
                                    <p className="mt-1 text-xs leading-6 text-[#777D8C]">
                                        M.Tech VLSI Design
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
                                M.Tech VLSI Design
                            </p>

                            <Link
                                href={vlsiCourseUrl}
                                className="mt-5 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.15em] text-[#9B7A3F] hover:text-[#20235A]"
                            >
                                Explore VLSI Design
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
                                01 — GLOBAL CAREER SCOPE
                            ================================================= */}

                            <section
                                id="global-career-scope"
                                className="scroll-mt-8"
                            >

                                <div className="mb-6 flex items-center gap-4">
                                    <span className="font-serif text-5xl text-[#D2B87C]">
                                        01
                                    </span>
                                    <div className="h-px flex-1 bg-[#20235A]/10" />
                                </div>

                                <h2 className="font-serif text-3xl leading-[1.2] tracking-[-0.025em] text-[#20235A] sm:text-[42px]">
                                   Why M.Tech in VLSI Design Has Excellent Global Career Scope
                                </h2>

                                <p className="mt-7 text-justify text-sm leading-[2] text-[#555D70] sm:text-[15px]">
                                    VLSI Design is amongst the most emerging fields of the semiconductor industry today. There is immense investment going into chip design, integrated circuits, IoT hardware, and AI-based hardware systems across the globe. Therefore, graduates of an excellent{" "}
                                    <Link
                                        href={vlsiCourseUrl}
                                        className="font-medium text-[#B89552] hover:underline"
                                    >
                                        M.Tech in VLSI Design Course in Kerala
                                    </Link>{" "}
                                    would find lucrative job offers in India and globally.
                                </p>

                                <p className="mt-5 text-justify text-sm leading-[2] text-[#555D70] sm:text-[15px]">
                                    M.Tech in VLSI Design can open the doors to career options like:
                                </p>

                                {/* Career options */}
                                <div className="my-9 grid gap-3 sm:grid-cols-2">

                                    {[
                                        "Chip Design",
                                        "FPGA Design & Verification",
                                        "Embedded System Designing",
                                        "ASIC Design",
                                        "Physical Design Engineering",
                                        "Analog & Digital Circuit Design",
                                        "Hardware Systems Design in AI",
                                    ].map((career, index) => (
                                        <div
                                            key={career}
                                            className="flex items-center gap-4 border border-[#20235A]/10 bg-white px-5 py-4"
                                        >
                                            <span className="font-serif text-lg text-[#B89552]">
                                                {String(index + 1).padStart(2, "0")}
                                            </span>

                                            <span className="text-sm text-[#555D70]">
                                                {career}
                                            </span>
                                        </div>
                                    ))}

                                </div>

                                <p className="mt-5 text-justify text-sm leading-[2] text-[#555D70] sm:text-[15px]">
                                    Many multinationals in the semiconductor industry offer jobs to experts in VLSI for their innovative R&D programs. Nations like the USA, Germany, Canada, Singapore, and the UAE have been creating plenty of scopes for VLSI engineers, thereby making this field quite lucrative for students interested in a global career.
                                </p>

                                <p className="mt-5 text-justify text-sm leading-[2] text-[#555D70] sm:text-[15px]">
                                    That is why the selection of the{" "}
                                    <Link
                                        href={vlsiCourseUrl}
                                        className="font-medium text-[#B89552] hover:underline"
                                    >
                                        Top Engineering College for VLSI Design
                                    </Link>{" "}
                                    becomes extremely significant. Academic excellence, laboratory training, and industrial exposure offered by a college will enable students to acquire the necessary technical skills to succeed internationally.
                                </p>

                            </section>

                            {/* =================================================
                                02 — NCERC VLSI DESIGN
                            ================================================= */}

                            <section
                                id="ncerc-vlsi"
                                className="mt-20 scroll-mt-8"
                            >

                                <div className="mb-6 flex items-center gap-4">
                                    <span className="font-serif text-5xl text-[#D2B87C]">
                                        02
                                    </span>
                                    <div className="h-px flex-1 bg-[#20235A]/10" />
                                </div>

                                <h2 className="font-serif text-3xl leading-[1.2] tracking-[-0.025em] text-[#20235A] sm:text-[42px]">
                                    Why NCERC is the Best College for M.Tech VLSI Design in Kerala
                                </h2>

                                <p className="mt-7 text-justify text-sm leading-[2] text-[#555D70] sm:text-[15px]">
                                    THE NCERC VLSI Design Course will equip candidates with adequate knowledge about an advanced career in electronics and the semiconductor industry. NCERC enjoys a good reputation for offering quality engineering courses and maintaining high standard of studies.
                                </p>

                                <p className="mt-5 text-justify text-sm leading-[2] text-[#555D70] sm:text-[15px]">
                                    Being one of the{" "}
                                    <Link
                                        href={vlsiCourseUrl}
                                        className="font-medium text-[#B89552] hover:underline"
                                    >
                                        Best VLSI Design College in South India
                                    </Link>
                                    , NCERC equips students with state-of-the-art labs, experienced faculty members and innovative teaching techniques. Its curriculum is carefully planned to enable students to connect theoretical knowledge with its practical applications in industries. Candidates are trained to use sophisticated VLSI tools and technologies so that they can gain practical expertise in the subject matter.
                                </p>

                                <p className="mt-5 text-justify text-sm leading-[2] text-[#555D70] sm:text-[15px]">
                                    Moreover, this institute stresses research, innovations, technical workshops and industry interactions of students to enhance their overall understanding of the course subjects. In doing so, candidates are able to keep themselves abreast of the latest developments in semiconductors and chip design technologies.
                                </p>

                            </section>

                            {/* =================================================
                                03 — PLACEMENT OPPORTUNITIES
                            ================================================= */}

                            <section
                                id="placement-opportunities"
                                className="mt-20 scroll-mt-8"
                            >

                                <div className="mb-6 flex items-center gap-4">
                                    <span className="font-serif text-5xl text-[#D2B87C]">
                                        03
                                    </span>
                                    <div className="h-px flex-1 bg-[#20235A]/10" />
                                </div>

                                <h2 className="font-serif text-3xl leading-[1.2] tracking-[-0.025em] text-[#20235A] sm:text-[42px]">
                                    Yet another significant benefit of opting for NCERC is its excellent placement prospects.
                                </h2>

                                <p className="mt-7 text-justify text-sm leading-[2] text-[#555D70] sm:text-[15px]">
                                    The institute consistently endeavours to improve its employability skills through various training sessions, internships, and other means, such as technical seminars and placements. Besides education, NCERC ensures that there is an overall growth of the student body by developing their qualities of leadership, technical acumen, team spirit, and professionalism. Such qualities are necessary in today&apos;s fast-paced world, where students need to excel in the global technological arena.
                                </p>

                                <p className="mt-5 text-justify text-sm leading-[2] text-[#555D70] sm:text-[15px]">
                                    Students now search for courses that will give them stability in the future and exposure overseas.{" "}
                                    <Link
                                        href={vlsiCourseUrl}
                                        className="font-medium text-[#B89552] hover:underline"
                                    >
                                        M.Tech in VLSI design
                                    </Link>{" "}
                                    is one such program that guarantees all this. Thus, choosing an acclaimed institution like NCERC would be beneficial for the students&apos; careers in semiconductor engineering and electronics.
                                </p>

                                <p className="mt-5 text-justify text-sm leading-[2] text-[#555D70] sm:text-[15px]">
                                    Are you looking for the{" "}
                                    <Link
                                        href={vlsiCourseUrl}
                                        className="font-medium text-[#B89552] hover:underline"
                                    >
                                        Best College for M.Tech VLSI Design in Kerala
                                    </Link>
                                    ? NCERC offers you everything that makes it one of the most sought-after colleges in Kerala for studying M.Tech VLSI Design. Experience world-class education, industrial training, research projects, and practical courses at NCERC that will lead you to success in your career.
                                </p>

                            </section>

                            {/* =================================================
                                FINAL ARTICLE CTA
                            ================================================= */}

                            <section className="relative isolate mt-24 overflow-hidden bg-[#20235A] p-8 sm:p-12">

                                <div className="pointer-events-none absolute -right-16 -top-16 -z-10 h-64 w-64 rounded-full border border-white/10" />
                                <div className="pointer-events-none absolute -right-8 -top-8 -z-10 h-48 w-48 rounded-full border border-[#D2B87C]/20" />

                                <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#D2B87C]">
                                    M.Tech VLSI Design
                                </span>

                                <h2 className="mt-5 font-serif text-3xl leading-tight text-white sm:text-4xl">
                                    Best College for M.Tech VLSI Design in Kerala
                                </h2>

                                <Link
                                    href={vlsiCourseUrl}
                                    className="group mt-8 inline-flex min-h-12 w-full items-center justify-center gap-4 bg-[#D2B87C] px-7 py-3 text-[10px] font-bold uppercase tracking-[0.18em] text-[#20235A] transition-all duration-300 hover:bg-white sm:w-fit"
                                >
                                    Explore VLSI Design
                                    <ArrowRight
                                        size={15}
                                        className="transition-transform duration-300 group-hover:translate-x-1"
                                    />
                                </Link>

                            </section>

                            {/* Article closing note */}
                            <div className="mt-16 flex flex-col items-center border-t border-[#20235A]/10 py-10 text-center">
                                <div className="mb-4 h-px w-12 bg-[#D2B87C]" />

                                <span className="text-[9px] font-bold uppercase tracking-[0.28em] text-[#9297A3]">
                                    NCERC Journal · Edition 12
                                </span>

                                <p className="mt-3 font-serif text-lg italic text-[#20235A]">
                                    M.Tech VLSI Design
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