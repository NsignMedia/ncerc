
import type { Metadata } from "next";
import Link from "next/link";
import {
    ArrowRight,
    ArrowUpRight,
    BookOpen,
    CalendarDays,
    GraduationCap,
    Factory,
    Lightbulb,
    BriefcaseBusiness,
    Users,
    Target,
    Award,
    CheckCircle2,
    Cpu,
    Bot,
    CircuitBoard,
    Microscope,
    Settings,
    Workflow,
    Wrench,
} from "lucide-react";

import SiteHeader from "@/components/header/SiteHeader";
import FooterSection from "@/components/home/FooterSection";
import { asset } from "@/lib/asset";

/* =========================================================
   SEO METADATA
========================================================= */

export const metadata: Metadata = {
    title:
        "Best mechatronics engineering colleges in India | engineering colleges in Kerala",
    description:
        "Explore why NCERC is among the best engineering colleges in Kerala for B.Tech Mechatronics Engineering with smart manufacturing, robotics, automation, and excellent career opportunities.",
    keywords: [
        "best engineering colleges in Kerala",
        "Best mechatronics engineering colleges in Kerala",
        "Best mechatronics engineering colleges in Palakkad",
        "Best mechatronics engineering colleges in Thrissur",
        "Best mechatronics engineering colleges in South India",
        "Best mechatronics engineering colleges in India",
    ],
};

/* =========================================================
   ARTICLE NAVIGATION
========================================================= */

const articleSections = [
    {
        id: "industry-focused-learning",
        number: "01",
        title: "Industry-Focused Learning for Smart Manufacturing",
    },
    {
        id: "manufacturing-beyond-machinery",
        number: "02",
        title: "Manufacturing Is Not Restricted to Machinery",
    },
    {
        id: "preferred-choice",
        number: "03",
        title: "Why NCERC Is a Preferred Choice for Engineering Aspirants",
    },
];

/* =========================================================
   TECHNOLOGY AREAS
========================================================= */

const technologyAreas = [
    {
        number: "01",
        title: "Robotics",
        description:
            "Understand robotic systems and their applications in modern industrial environments.",
        icon: Bot,
    },
    {
        number: "02",
        title: "Automation",
        description:
            "Explore automated processes and intelligent control systems used in manufacturing.",
        icon: Workflow,
    },
    {
        number: "03",
        title: "Embedded Systems",
        description:
            "Discover how hardware and software work together through embedded technologies.",
        icon: CircuitBoard,
    },
    {
        number: "04",
        title: "Smart Manufacturing",
        description:
            "Explore how connected technologies are transforming production and industrial operations.",
        icon: Factory,
    },
];

/* =========================================================
   LEARNING FEATURES
========================================================= */

const learningFeatures = [
    {
        title: "Modern Laboratories",
        description:
            "Practical learning through laboratory facilities and hands-on technical experience.",
        icon: Microscope,
    },
    {
        title: "Industry Exposure",
        description:
            "Exposure to industrial applications, workshops, seminars and technical developments.",
        icon: Factory,
    },
    {
        title: "Project-Based Learning",
        description:
            "Develop problem-solving abilities through practical projects and applied engineering.",
        icon: Lightbulb,
    },
    {
        title: "Technical Training",
        description:
            "Build familiarity with automation systems, robotics and industrial control technologies.",
        icon: Settings,
    },
];

const MechatronicsCourseUrl = "https://ncerc.ac.in/";

/* =========================================================
   PAGE
========================================================= */

export default function MechatronicsBlogPage() {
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
                            Knowledge · Education · Future
                        </span>
                    </div>

                    {/* Main split layout */}
                    <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 xl:gap-20">

                        {/* LEFT: Content */}
                        <div className="relative z-10 max-w-[760px]">

                            {/* Category */}
                            <div className="mb-8 flex flex-wrap items-center gap-3">
                                <span className="rounded-full border border-[#D2B87C]/50 bg-[#D2B87C]/10 px-4 py-2 text-[9px] font-semibold uppercase tracking-[0.22em] text-[#E4CA91]">
                                    Mechatronics Engineering
                                </span>

                                <span className="text-[10px] uppercase tracking-[0.18em] text-white/60">
                                    Industry · Innovation · Careers
                                </span>
                            </div>

                            {/* Intro line */}
                            <p className="mb-5 font-serif text-lg italic text-[#D2B87C] sm:text-xl">
                                Engineering the future of intelligent manufacturing.
                            </p>

                            {/* Main heading */}
                            <h1 className="font-serif text-[clamp(2.7rem,5.2vw,5.2rem)] font-medium leading-[1.04] tracking-[-0.045em] text-white">
                                The Future of
                                <span className="block text-[#E3C98F]">
                                    Smart Manufacturing
                                </span>
                            </h1>

                            <h2 className="mt-5 max-w-[650px] font-serif text-[clamp(1.45rem,2.5vw,2.5rem)] leading-[1.2] tracking-[-0.025em] text-white/90">
                                Why B.Tech Mechatronics Engineering at NCERC Is the Future of Smart Manufacturing Careers
                            </h2>

                            {/* Description */}
                            <p className="mt-7 max-w-[570px] text-sm leading-8 text-white/70 sm:text-base">
                                Discover how Mechatronics Engineering combines
                                mechanical systems, electronics, robotics and
                                automation to prepare students for emerging
                                industrial technologies and future-focused careers.
                            </p>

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

                                <span className="text-[10px] uppercase tracking-[0.16em] text-white/55">
                                    Your guide to future-ready engineering
                                </span>
                            </div>

                            {/* Bottom content metadata */}
                            <div className="mt-12 flex flex-wrap items-center gap-x-7 gap-y-4 border-t border-white/15 pt-6">

                                <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.15em] text-white/65">
                                    <BookOpen size={14} className="text-[#D2B87C]" />
                                    NCERC Editorial
                                </div>

                                <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.15em] text-white/65">
                                    <GraduationCap size={15} className="text-[#D2B87C]" />
                                    Engineering Education
                                </div>
                            </div>
                        </div>

                        {/* RIGHT: Image composition with dissolving edges */}
                        <div className="relative mx-auto w-full max-w-[620px] lg:ml-auto">

                            {/* Soft decorative glow */}
                            <div className="pointer-events-none absolute inset-0 scale-90 bg-[#D2B87C]/10 blur-[90px]" />

                            {/* Main image */}
                            <div className="group relative aspect-[4/4.5] overflow-hidden sm:aspect-[5/4.5] lg:aspect-[4/4.8]">

                                {/* Image with soft dissolving edges */}
                                <div
                                    className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-105"
                                    style={{
                                        backgroundImage: `url(${asset("/images/blogs/1412202604.webp")})`,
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
                                        Design · Automate · Innovate
                                    </span>

                                    <p className="mt-3 max-w-[350px] font-serif text-left text-2xl leading-snug text-white sm:text-3xl">
                                        Engineering knowledge shaped by intelligent technology.
                                    </p>

                                    <div className="mt-5 h-px w-16 bg-[#D2B87C]" />
                                </div>
                            </div>

                            {/* Floating edition number */}
                            <div className="absolute -bottom-5 -right-3 z-10 flex h-[88px] w-[88px] flex-col items-center justify-center border border-[#D2B87C]/50 bg-[#D2B87C] text-[#20235A] shadow-xl sm:-right-6 sm:h-[105px] sm:w-[105px]">
                                <span className="font-serif text-3xl leading-none sm:text-4xl">
                                    06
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
                            Knowledge · Education · Future
                        </span>

                        <span className="text-[9px] uppercase tracking-[0.22em] text-[#E3C98F]">
                            Read · Learn · Discover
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
                            Why B.Tech Mechatronics Engineering at NCERC Is The Future of Smart Manufacturing Careers
                        </h2>

                        <p className="mt-8 max-w-[800px] text-justify text-sm leading-[2] text-[#555D70] sm:text-[15px]">
                            Manufacturing in the future is not just about machinery and manual labour. The trend has changed drastically in favour of automation, robotics, artificial intelligence, and smart manufacturing techniques. This has resulted in a tremendous need for skilled mechatronics engineering that are adept at handling mechanical, electronic, and software domains. One must be careful while selecting an institution specialising in this domain, and one such institution that deserves mention is Nehru College of Engineering & Research Centre (NCERC). It is considered to be among the The <Link
                                href={MechatronicsCourseUrl}
                                className="text-[#B89552] hover:underline font-medium"
                            >
                                best mechatronics engineering college in Kerala.
                            </Link>{" "}
                            .
                        </p>

                        <p className="mt-5 max-w-[800px] text-justify text-sm leading-[2] text-[#555D70] sm:text-[15px]">
                            Nehru College of Engineering and Research Centre (NCERC), located in Thrissur, is recognised as one of the most reputable institutions offering quality education and research facilities. It is among the <Link
                                href={MechatronicsCourseUrl}
                                className="text-[#B89552] hover:underline font-medium"
                            >
                                top mechatronics engineering colleges in Thrissur
                            </Link>{" "}  and offers its students state-of-the-art exposure to modern technologies prevailing in industries.
                        </p>

                        {/* Intro highlight */}
                        <div className="mt-9 border-l-[3px] border-[#B89552] bg-white px-7 py-7 sm:px-9">
                            <p className="font-serif text-xl text-left italic leading-[1.55] text-[#20235A] sm:text-2xl">
                                "The future of manufacturing belongs to
                                engineers who can bring mechanical,
                                electronic and digital systems together."
                            </p>
                        </div>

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
                                        B.Tech Mechatronics Engineering
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <Factory className="mt-1 h-5 w-5 shrink-0 text-[#B89552]" />
                                <div>
                                    <p className="text-xs font-semibold text-[#20235A]">
                                        Focus
                                    </p>
                                    <p className="mt-1 text-xs leading-6 text-[#777D8C]">
                                        Smart Manufacturing, Robotics and Automation
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <CalendarDays className="mt-1 h-5 w-5 shrink-0 text-[#B89552]" />
                                <div>
                                    <p className="text-xs font-semibold text-[#20235A]">
                                        Institution
                                    </p>
                                    <p className="mt-1 text-xs leading-6 text-[#777D8C]">
                                        Nehru College of Engineering & Research Centre
                                    </p>
                                </div>
                            </div>

                        </div>

                        <div className="mt-8 border-t border-[#20235A]/10 pt-6">
                            <p className="font-serif text-lg italic text-left leading-relaxed text-[#20235A]">
                                "Learn the principles. Explore the technology.
                                Prepare for the future."
                            </p>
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

                    {/* Fixed article navigation on desktop */}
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

                            <p className="mt-5 font-serif text-xl text-left text-[#20235A]">
                                Interested in Mechatronics Engineering?
                            </p>

                            <p className="mt-3 text-xs text-left leading-6 text-[#777D8C]">
                                Explore Mechatronics Engineering at Nehru
                                College of Engineering and Research Centre.
                            </p>

                            <Link
                                href="/"
                                className="mt-5 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.15em] text-[#9B7A3F] hover:text-[#20235A]"
                            >
                                Explore NCERC
                                <ArrowUpRight size={14} />
                            </Link>

                        </div>
                    </aside>

                    {/* Only this content panel scrolls on desktop */}
                    <div
                        className="min-w-0 lg:h-full lg:overflow-y-auto lg:overscroll-contain lg:scroll-smooth lg:py-12 lg:pr-5 lg:[scrollbar-gutter:stable]"
                        aria-label="Article content"
                    >

                        <article className="min-w-0">

                            {/* =================================================
                                01 — INDUSTRY-FOCUSED LEARNING
                            ================================================= */}

                            <section
                                id="industry-focused-learning"
                                className="scroll-mt-8"
                            >

                                <div className="mb-6 flex items-center gap-4">
                                    <span className="font-serif text-5xl text-[#D2B87C]">
                                        01
                                    </span>
                                    <div className="h-px flex-1 bg-[#20235A]/10" />
                                </div>

                                <h2 className="font-serif text-3xl leading-[1.2] tracking-[-0.025em] text-[#20235A] sm:text-[42px]">
                                    Industry-Focused Learning for Smart Manufacturing
                                </h2>

                                <p className="mt-7 text-justify text-sm leading-[2] text-[#555D70] sm:text-[15px]">
                                    The <Link
                                        href={MechatronicsCourseUrl}
                                        className="text-[#B89552] hover:underline font-medium"
                                    >
                                        B.Tech Mechatronics Engineering course
                                    </Link>{" "}  offered by NCERC equips students to become ready for the upcoming wave of intelligent manufacturing sectors. The study of mechatronics involves the merging of mechanical engineering, electronics, robotics, automation, and computer programming under one broad umbrella. This multi-disciplinary subject enables students to be highly versatile in their careers in today&apos;s industries. NCERC lays great emphasis on practical knowledge acquisition through state-of-the-art laboratory facilities, industry exposure, workshops, seminars and project-based instruction.
                                </p>

                                <p className="mt-5 text-justify text-sm leading-[2] text-[#555D70] sm:text-[15px]">
                                    Hands-on training is provided in automation systems, robotics, embedded systems, industrial control systems and intelligent manufacturing. Such expertise has immense importance in industries like automobiles, robotics, aerospace, medical devices and industrial automation.
                                </p>

                                {/* Technology cards */}
                                <div className="my-10 grid gap-0 border border-[#20235A]/10 sm:grid-cols-2">

                                    {technologyAreas.map((item) => {
                                        const Icon = item.icon;

                                        return (
                                            <div
                                                key={item.number}
                                                className="border-b border-[#20235A]/10 p-7 transition-colors hover:bg-[#faf7f2] sm:even:border-l sm:last:border-b-0"
                                            >
                                                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#9B7A3F]">
                                                    {item.number} / Technology
                                                </span>

                                                <Icon className="mt-5 h-7 w-7 text-[#B89552]" />

                                                <h3 className="mt-4 font-serif text-2xl text-[#20235A]">
                                                    {item.title}
                                                </h3>

                                                <p className="mt-3 text-xs leading-6 text-[#656B7A]">
                                                    {item.description}
                                                </p>
                                            </div>
                                        );
                                    })}

                                </div>

                                {/* Learning features */}
                                <div className="my-10 border border-[#20235A]/10 bg-[#faf7f2] p-7 sm:p-9">

                                    <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#9B7A3F]">
                                        The Learning Experience
                                    </span>

                                    <h3 className="mt-4 font-serif text-2xl text-[#20235A]">
                                        Connecting concepts with practical learning
                                    </h3>

                                    <div className="mt-8 grid gap-7 sm:grid-cols-2">

                                        {learningFeatures.map((feature) => {
                                            const Icon = feature.icon;

                                            return (
                                                <div
                                                    key={feature.title}
                                                    className="flex items-start gap-4"
                                                >
                                                    <div className="flex h-11 w-11 shrink-0 items-center justify-center bg-white">
                                                        <Icon className="h-5 w-5 text-[#B89552]" />
                                                    </div>

                                                    <div>
                                                        <h4 className="font-serif text-lg text-[#20235A]">
                                                            {feature.title}
                                                        </h4>

                                                        <p className="mt-2 text-xs leading-6 text-[#777D8C]">
                                                            {feature.description}
                                                        </p>
                                                    </div>
                                                </div>
                                            );
                                        })}

                                    </div>
                                </div>

                                {/* Highlight */}
                                <div className="border-l-[3px] border-[#B89552] bg-[#faf7f2] px-7 py-7 sm:px-9">

                                    <span className="text-[9px] font-bold uppercase tracking-[0.25em] text-[#9B7A3F]">
                                        The Multidisciplinary Advantage
                                    </span>

                                    <p className="mt-4 font-serif text-xl text-left leading-[1.55] text-[#20235A] sm:text-2xl">
                                        Mechatronics brings mechanical,
                                        electronic and software-based
                                        engineering together to address
                                        the demands of modern industries.
                                    </p>

                                </div>

                            </section>

                            {/* =================================================
                                02 — MANUFACTURING BEYOND MACHINERY
                            ================================================= */}

                            <section
                                id="manufacturing-beyond-machinery"
                                className="mt-24 scroll-mt-8"
                            >

                                <div className="mb-6 flex items-center gap-4">
                                    <span className="font-serif text-5xl text-[#D2B87C]">
                                        02
                                    </span>
                                    <div className="h-px flex-1 bg-[#20235A]/10" />
                                </div>

                                <h2 className="font-serif text-3xl leading-[1.2] tracking-[-0.025em] text-[#20235A] sm:text-[42px]">
                                    Manufacturing is not restricted to machinery
                                </h2>

                                <p className="mt-7 text-justify text-sm leading-[2] text-[#555D70] sm:text-[15px]">
                                    With its status as one of the
                                    <Link
                                        href={MechatronicsCourseUrl}
                                        className="text-[#B89552] hover:underline font-medium"
                                    >
                                        Top B.Tech Colleges in Kerala,
                                    </Link>{" "}  NCERC guarantees that its students are not just academically well-equipped but also ready to enter the industrial sector. It conducts technical training programs for its students to ensure that they keep abreast of current developments in technology.
                                </p>

                                <p className="mt-5 text-justify text-sm leading-[2] text-[#555D70] sm:text-[15px]">
                                    The second major benefit of choosing NCERC for higher studies is the college’s efficient recruitment process. Leading companies in diverse sectors prefer to recruit graduates who are skilled in the use of automation and intelligent systems. Therefore,
                                    <Link
                                        href={MechatronicsCourseUrl}
                                        className="text-[#B89552] hover:underline font-medium"
                                    >
                                        Best Mechatronics Engineering in India
                                    </Link>{" "}  becomes a lucrative career option for students fascinated by future technologies.
                                </p>

                                {/* Dark editorial highlight */}
                                <div className="relative isolate my-10 overflow-hidden bg-[#20235A] p-8 sm:p-10">

                                    <div className="pointer-events-none absolute -right-10 -top-10 -z-10 h-48 w-48 rounded-full border border-white/10" />
                                    <div className="pointer-events-none absolute -right-5 -top-5 -z-10 h-32 w-32 rounded-full border border-[#D2B87C]/20" />

                                    <Factory className="h-7 w-7 text-[#D2B87C]" />

                                    <span className="mt-5 block text-[9px] font-bold uppercase tracking-[0.25em] text-[#D2B87C]">
                                        The Industry Advantage
                                    </span>

                                    <h3 className="mt-4  font-serif text-2xl leading-snug text-white sm:text-3xl">
                                        Modern manufacturing needs engineers
                                        who understand intelligent systems,
                                        not just machines.
                                    </h3>

                                    <p className="mt-4  text-sm leading-7 text-white/65">
                                        Technical training and exposure
                                        to emerging technologies can help
                                        students prepare for the evolving
                                        demands of the engineering sector.
                                    </p>

                                </div>








                            </section>

                            {/* =================================================
                                03 — WHY NCERC IS A PREFERRED CHOICE
                            ================================================= */}

                            <section
                                id="preferred-choice"
                                className="mt-24 scroll-mt-8"
                            >

                                <div className="mb-6 flex items-center gap-4">
                                    <span className="font-serif text-5xl text-[#D2B87C]">
                                        03
                                    </span>
                                    <div className="h-px flex-1 bg-[#20235A]/10" />
                                </div>

                                <h2 className="font-serif text-3xl leading-[1.2] tracking-[-0.025em] text-[#20235A] sm:text-[42px]">
                                    Why NCERC Is a Preferred Choice for Engineering Aspirants
                                </h2>

                                <p className="mt-7 text-justify text-sm leading-[2] text-[#555D70] sm:text-[15px]">
                                    The choice of college plays a vital role in influencing a student&apos;s career development. NCERC has emerged as the first choice among aspiring engineers due to its dedication towards providing high-quality education and learning that is innovation-based. This institution provides a conducive academic atmosphere, with competent teaching staff, well-organised classroom facilities, state-of-the-art laboratories, and a lively campus environment.
                                </p>

                                <p className="mt-5 text-justify text-sm leading-[2] text-[#555D70] sm:text-[15px]">
                                    As one of the <Link
                                        href={MechatronicsCourseUrl}
                                        className="text-[#B89552] hover:underline font-medium"
                                    >
                                        best engineering colleges in South India,
                                    </Link>{" "} NCERC motivates students to engage in competitions, research work, and industrial interaction. Students taking Mechatronics Engineering at NCERC are introduced to various industrial applications, which prepare them for lucrative jobs in intelligent factories or automated industries. The rapid increase in the use of Industry 4.0 technology has made it necessary for the hiring of Mechatronics specialists around the world, thus making this course very relevant for student&apos;s bright futures.
                                </p>

                                <p className="mt-5 text-justify text-sm leading-[2] text-[#555D70] sm:text-[15px]">
                                    Due to the rigorous nature of NCERC&apos;s educational framework, as well as its career-oriented approach, the institution has received the reputation of being the
                                    <Link
                                        href={MechatronicsCourseUrl}
                                        className="text-[#B89552] hover:underline font-medium"
                                    >
                                        Best Mechatronics engineering college in Thrissur
                                    </Link>{" "} and amongst the <Link
                                        href={MechatronicsCourseUrl}
                                        className="text-[#B89552] hover:underline font-medium"
                                    >
                                        best engineering colleges in South India.
                                    </Link>{" "}  With its emphasis on innovations and research, NCERC continues to produce engineers ready for their industries. Students who aim to create a flourishing career in automation and robotics should consider
                                    <Link
                                        href={MechatronicsCourseUrl}
                                        className="text-[#B89552] hover:underline font-medium"
                                    >
                                        B. Tech Mechatronics Engineering.
                                    </Link>{" "}   at NCERC because it offers the ideal combination of academic, industrial, and career guidance that would help them succeed in today&apos;s engineering landscape. With the growing popularity of automation and intelligent machines across industries, there will be more Mechatronics engineers in the years to come. Thus, enrolling at an advanced and innovative educational institution like NCERC will ensure promising career opportunities in India and worldwide, making it one of the   <Link
                                        href={MechatronicsCourseUrl}
                                        className="text-[#B89552] hover:underline font-medium"
                                    >
                                        best engineering colleges in India.
                                    </Link>{" "}
                                </p>










                                {/* NCERC experience highlights */}
                                <div className="my-10 border border-[#20235A]/10 bg-[#faf7f2] p-7 sm:p-9">

                                    <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#9B7A3F]">
                                        The NCERC Experience
                                    </span>

                                    <h3 className="mt-4 font-serif text-2xl text-[#20235A]">
                                        Learning that looks beyond the classroom
                                    </h3>

                                    <div className="mt-8 grid gap-6 sm:grid-cols-2">

                                        {[
                                            "Quality academic learning",
                                            "Modern laboratory facilities",
                                            "Research and innovation",
                                            "Industrial interaction",
                                            "Technical competitions",
                                            "Career-focused development",
                                        ].map((item) => (
                                            <div
                                                key={item}
                                                className="flex items-center gap-3"
                                            >
                                                <CheckCircle2 className="h-5 w-5 shrink-0 text-[#B89552]" />
                                                <span className="text-xs leading-6 text-[#656B7A]">
                                                    {item}
                                                </span>
                                            </div>
                                        ))}

                                    </div>
                                </div>

                                {/* Closing editorial panel */}
                                <div className="relative isolate overflow-hidden bg-[#20235A] p-8 sm:p-10">

                                    <div className="pointer-events-none absolute -right-10 -top-10 -z-10 h-48 w-48 rounded-full border border-white/10" />
                                    <div className="pointer-events-none absolute -right-5 -top-5 -z-10 h-32 w-32 rounded-full border border-[#D2B87C]/20" />

                                    <span className="text-[9px] font-bold uppercase tracking-[0.25em] text-[#D2B87C]">
                                        Looking Ahead
                                    </span>

                                    <h3 className="mt-5  font-serif text-2xl leading-snug text-white sm:text-3xl">
                                        Build your future around intelligent engineering.
                                    </h3>

                                    <p className="mt-4  text-sm leading-7 text-white/65">
                                        Mechatronics Engineering brings
                                        together mechanical systems,
                                        electronics, programming and
                                        automation. Explore how this
                                        multidisciplinary field connects
                                        engineering fundamentals with
                                        emerging technologies.
                                    </p>

                                    <Link
                                        href="/"
                                        className="mt-7 inline-flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.18em] text-[#D2B87C] transition-colors hover:text-white"
                                    >
                                        Discover NCERC
                                        <ArrowUpRight size={14} />
                                    </Link>

                                </div>

                            </section>

                        </article>

                        {/* Article bottom footer */}
                        <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-[#20235A]/10 py-8">
                            <div className="flex items-center gap-3">
                                <GraduationCap className="h-5 w-5 text-[#B89552]" />
                                <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#777D8C]">
                                    NCERC Journal
                                </span>
                            </div>

                            <span className="text-[10px] uppercase tracking-[0.18em] text-[#777D8C]">
                                Engineering · Innovation · Future
                            </span>
                        </div>

                    </div>
                </div>
            </section>

            {/* =====================================================
                FOOTER
            ===================================================== */}

            <FooterSection />

        </main>
    );
}
