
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
    Cog,
    Leaf,
    Plane,
    HeartPulse,
    Cpu,
} from "lucide-react";
import SiteHeader from "@/components/header/SiteHeader";
import FooterSection from "@/components/home/FooterSection";
import { asset } from "@/lib/asset";
export const metadata: Metadata = {
    title: "Best Mechanical Engineering Colleges in Thrissur | Mechanical Engineering in Palakkad",
    description:
        "NCERC is the leading Mechanical Engineering college in Thrissur, offering a comprehensive curriculum, modern facilities, and outstanding placement support.",
    keywords: [
        "Mechanical Engineering college Palakkad",
        "best Mechanical Engineering college in Thrissur",
        "Mechanical Engineering in Kerala",
        "top engineering colleges in Kerala",
    ],
};

/* =========================================================
   ARTICLE NAVIGATION
========================================================= */

const articleSections = [
    {
        id: "why-mechanical-matters",
        number: "01",
        title: "Why Mechanical Engineering Still Matters",
    },
    {
        id: "future-scope",
        number: "02",
        title: "Future Scope in Mechanical Engineering",
    },
    {
        id: "mechanical-career",
        number: "03",
        title: "Is Mechanical Engineering Still a Good Career?",
    },
];

/* =========================================================
   EXTERNAL COURSE LINK
========================================================= */

const mechanicalCourseUrl =
    "/mechanical-engineering-industry-integrated";

/* =========================================================
   PAGE
========================================================= */

export default function BlogpageFour() {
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
                                    Mechanical Engineering
                                </span>

                                <span className="text-[10px] uppercase tracking-[0.18em] text-white/60">
                                    Engineering · Innovation · Careers
                                </span>
                            </div>

                            {/* Intro line */}
                            <p className="mb-5 font-serif text-lg italic text-[#D2B87C] sm:text-xl">
                                Build a career around innovation and possibility.
                            </p>

                            {/* Main heading */}
                            <h1 className="font-serif text-[clamp(2.7rem,5.2vw,5.2rem)] font-medium leading-[1.04] tracking-[-0.045em] text-white">
                                Is Studying
                                <span className="block text-[#E3C98F]">
                                    Mechanical
                                </span>
                                Engineering
                                <span className="block text-white/90">
                                    Worth It?
                                </span>
                            </h1>

                            <h2 className="mt-5 max-w-[650px] font-serif text-[clamp(1.4rem,2.3vw,2.2rem)] leading-[1.2] tracking-[-0.025em] text-white/90">
                                Exploring the Future Scope and Career Opportunities
                            </h2>

                            {/* Description */}
                            <p className="mt-7 max-w-[570px] text-sm leading-8 text-white/70 sm:text-base">
                                Discover why mechanical engineering continues
                                to shape modern industries, from automation
                                and renewable energy to aerospace,
                                manufacturing and healthcare technology.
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
                                    Your guide to mechanical engineering careers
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

                        {/* RIGHT: Image composition */}
                        <div className="relative mx-auto w-full max-w-[620px] lg:ml-auto">

                            {/* Soft decorative glow */}
                            <div className="pointer-events-none absolute inset-0 scale-90 bg-[#D2B87C]/10 blur-[90px]" />

                            {/* Main image */}
                            <div className="group relative aspect-[4/4.5] overflow-hidden sm:aspect-[5/4.5] lg:aspect-[4/4.8]">

                                {/* Image with dissolving edges */}
                                <div
                                    className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-105"
                                    style={{
                                        backgroundImage: `url(${asset("/images/blogs/1412202602.webp")})`,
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
                                        Design · Create · Innovate
                                    </span>

                                    <p className="mt-3 max-w-[350px] text-left font-serif text-2xl leading-snug text-white sm:text-3xl">
                                        Engineering today. Transforming tomorrow.
                                    </p>

                                    <div className="mt-5 h-px w-16 bg-[#D2B87C]" />
                                </div>
                            </div>

                            {/* Floating edition number */}
                            <div className="absolute -bottom-5 -right-3 z-10 flex h-[88px] w-[88px] flex-col items-center justify-center border border-[#D2B87C]/50 bg-[#D2B87C] text-[#20235A] shadow-xl sm:-right-6 sm:h-[105px] sm:w-[105px]">

                                <span className="font-serif text-3xl leading-none sm:text-4xl">
                                    04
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
                            Is Studying Mechanical Engineering a Good Choice for the Future?
                        </h2>

                        <p className="mt-8 max-w-[800px] text-justify text-sm leading-[2] text-[#555D70] sm:text-[15px]">
                            Mechanical engineering has long been considered one of the most versatile and foundational fields in the world of engineering. It&apos;s a discipline we&apos;ve heard about for years, and it continues to remain at the heart of numerous industries. But with the continued increase in the population of mechanical engineers' employment, you are probably asking: Is it really still worth studying mechanical engineering as of 2024?
                        </p>



                        {/* Intro highlight */}
                        <div className="mt-9 border-l-[3px] border-[#B89552] bg-white px-7 py-7 sm:px-9">
                            <p className="font-serif text-xl text-left italic leading-[1.55] text-[#20235A] sm:text-2xl">
                                "Mechanical engineering remains relevant
                                because the world will always need people
                                who can design, improve and build."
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
                                        Mechanical Engineering and its Future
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
                                        Industry Growth, Emerging Technologies and Career Scope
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
                                        B.Tech Mechanical Engineering
                                    </p>
                                </div>
                            </div>

                        </div>

                        <div className="mt-8 border-t border-[#20235A]/10 pt-6">
                            <p className="font-serif text-lg italic text-left leading-relaxed text-[#20235A]">
                                "Understand the fundamentals. Explore
                                innovation. Shape the future."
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
                                Interested in Mechanical Engineering?
                            </p>

                            <p className="mt-3 text-xs text-left leading-6 text-[#777D8C]">
                                Explore the Mechanical Engineering
                                programme at Nehru College of
                                Engineering and Research Centre.
                            </p>

                            <Link
                                href={mechanicalCourseUrl}
                                className="mt-5 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.15em] text-[#9B7A3F] hover:text-[#20235A]"
                            >
                                Explore programme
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
                                01 — WHY MECHANICAL ENGINEERING STILL MATTERS
                            ================================================= */}

                            <section
                                id="why-mechanical-matters"
                                className="scroll-mt-8"
                            >

                                <div className="mb-6 flex items-center gap-4">
                                    <span className="font-serif text-5xl text-[#D2B87C]">
                                        01
                                    </span>
                                    <div className="h-px flex-1 bg-[#20235A]/10" />
                                </div>

                                <h2 className="font-serif text-3xl leading-[1.2] tracking-[-0.025em] text-[#20235A] sm:text-[42px]">
                                    Why Mechanical Engineering Still Matters?
                                </h2>

                                <p className="mt-7 text-justify text-sm leading-[2] text-[#555D70] sm:text-[15px]">
                                    <Link
                                        href={mechanicalCourseUrl}
                                        className="text-[#B89552] hover:underline"
                                    >
                                        Mechanical engineering
                                    </Link>{" "}
                                    is called the Royal branch of engineering, It involves the principles of physics, mathematics, and material science in order to design, analyze, and manufacture mechanical systems. This field is an essential part of industries such as automotive, aerospace, energy, manufacturing, and robotics, and it plays a vital role in technological advancement. The skills you gain by being a mechanical engineer will allow you to solve real-world problems, and that need for problem-solvers is not slowing down.
                                </p>

                                <p className="mt-5 text-justify text-sm leading-[2] text-[#555D70] sm:text-[15px]">
                                    though there are many engineers today, demand for skilled mechanical engineers is expected to increase since the dynamics of industries are changing constantly. Because of the growing focus of the world on automation, sustainability, and renewable energy, mechanical engineers are more important than ever.
                                </p>

                                {/* Engineering fundamentals */}
                                <div className="my-10 grid gap-0 border border-[#20235A]/10 sm:grid-cols-2">

                                    <div className="bg-[#20235A] p-7">
                                        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#D2B87C]">
                                            01 / Fundamentals
                                        </span>

                                        <Cog className="mt-5 h-7 w-7 text-[#D2B87C]" />

                                        <h3 className="mt-4 font-serif text-2xl text-white">
                                            Engineering Principles
                                        </h3>

                                        <p className="mt-3 text-xs leading-6 text-white/70">
                                            Apply physics, mathematics and
                                            material science to understand,
                                            analyse and design mechanical
                                            systems.
                                        </p>
                                    </div>

                                    <div className="bg-[#faf7f2] p-7">
                                        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#9B7A3F]">
                                            02 / Applications
                                        </span>

                                        <Factory className="mt-5 h-7 w-7 text-[#B89552]" />

                                        <h3 className="mt-4 font-serif text-2xl text-[#20235A]">
                                            Industrial Innovation
                                        </h3>

                                        <p className="mt-3 text-xs leading-6 text-[#656B7A]">
                                            Contribute to industries through
                                            design, manufacturing, energy
                                            systems, automation and
                                            technological development.
                                        </p>
                                    </div>
                                </div>

                                <div className="border-l-[3px] border-[#B89552] bg-[#faf7f2] px-7 py-7 sm:px-9">

                                    <span className="text-[9px] font-bold uppercase tracking-[0.25em] text-[#9B7A3F]">
                                        The Engineering Perspective
                                    </span>

                                    <p className="mt-4 font-serif text-xl text-left leading-[1.55] text-[#20235A] sm:text-2xl">
                                        Mechanical engineering is not limited
                                        to machines. It is about developing
                                        solutions that help industries and
                                        communities move forward.
                                    </p>
                                </div>

                            </section>

                            {/* =================================================
                                02 — FUTURE SCOPE IN MECHANICAL ENGINEERING
                            ================================================= */}

                            <section
                                id="future-scope"
                                className="mt-24 scroll-mt-8"
                            >

                                <div className="mb-6 flex items-center gap-4">
                                    <span className="font-serif text-5xl text-[#D2B87C]">
                                        02
                                    </span>
                                    <div className="h-px flex-1 bg-[#20235A]/10" />
                                </div>

                                <h2 className="font-serif text-3xl leading-[1.2] tracking-[-0.025em] text-[#20235A] sm:text-[42px]">
                                    Future Scope in Mechanical Engineering
                                </h2>

                                <p className="mt-7 text-justify text-sm leading-[2] text-[#555D70] sm:text-[15px]">
                                    Mechanical engineering is not merely about manufacturing machines; it entails a science of innovation, efficiency, and making the world a better place through technology.
                                </p>

                                <p className="mt-5 text-justify text-sm leading-[2] text-[#555D70] sm:text-[15px]">
                                    Have a look at why mechanical engineering is also a highly rewarding career choice with immense future scope:
                                </p>

                                {/* Future scope cards */}
                                <div className="my-10 grid gap-4 sm:grid-cols-2">

                                    {/* Automation */}
                                    <div className="border border-[#20235A]/10 bg-white p-7">
                                        <Cpu className="h-7 w-7 text-[#B89552]" />

                                        <h3 className="mt-5 font-serif text-xl text-[#20235A]">
                                            Automation and Robotics
                                        </h3>

                                        <p className="mt-3 text-xs leading-6 text-[#777D8C]">
                                            Because the automation technology is becoming more advanced, industries need more mechanical engineers to design, develop, and implement robotic systems. From self-driving cars to industrial robots, mechanical engineers will be at the forefront of working in the future.
                                        </p>
                                    </div>

                                    {/* Sustainability */}
                                    <div className="border border-[#20235A]/10 bg-white p-7">
                                        <Leaf className="h-7 w-7 text-[#B89552]" />

                                        <h3 className="mt-5 font-serif text-xl text-[#20235A]">
                                            Sustainability and Renewable Energy
                                        </h3>

                                        <p className="mt-3 text-xs leading-6 text-[#777D8C]">
                                            Due to an increasing awareness about climate change, the need for engineers who can design and implement renewable energy systems is inescapable. Mechanical engineers play a vital role in developing energy-efficient systems, wind turbines, solar power installations, and other green technologies.
                                        </p>
                                    </div>

                                    {/* Aerospace and automotive */}
                                    <div className="border border-[#20235A]/10 bg-white p-7">
                                        <Plane className="h-7 w-7 text-[#B89552]" />

                                        <h3 className="mt-5 font-serif text-xl text-[#20235A]">
                                            Aerospace and Automotive
                                        </h3>

                                        <p className="mt-3 text-xs leading-6 text-[#777D8C]">
                                            As one looks at electric vehicles and space, one finds new frontiers for mechanical engineers. Aerospace companies are continually looking for engineers to help improve aircraft performance, and the automotive companies need engineers to design the car and vehicle of tomorrow.
                                        </p>
                                    </div>

                                    {/* Manufacturing */}
                                    <div className="border border-[#20235A]/10 bg-white p-7">
                                        <Factory className="h-7 w-7 text-[#B89552]" />

                                        <h3 className="mt-5 font-serif text-xl text-[#20235A]">
                                            Manufacturing and Materials
                                        </h3>

                                        <p className="mt-3 text-xs leading-6 text-[#777D8C]">
                                            With advancement in manufacturing technology, mechanical engineers would be needed to develop smatter ways of producing a good. The 3D printing and advanced materials would require a mechanical engineer with an understating in both the materials science and design.
                                        </p>
                                    </div>

                                    {/* Healthcare */}
                                    <div className="border border-[#20235A]/10 bg-white p-7 sm:col-span-2">
                                        <HeartPulse className="h-7 w-7 text-[#B89552]" />

                                        <h3 className="mt-5 font-serif text-xl text-[#20235A]">
                                            Healthcare Engineering
                                        </h3>

                                        <p className="mt-3 max-w-[650px] text-xs leading-6 text-[#777D8C]">
                                            As the medical technologies age advance, mechanical engineers design a growing number of medical equipment and appliances more effectively for the easy delivery of healthcare services.
                                        </p>
                                    </div>

                                </div>

                                {/* Dark editorial highlight */}
                                <div className="relative isolate overflow-hidden bg-[#20235A] p-8 sm:p-10">

                                    <div className="pointer-events-none absolute -right-10 -top-10 -z-10 h-48 w-48 rounded-full border border-white/10" />
                                    <div className="pointer-events-none absolute -right-5 -top-5 -z-10 h-32 w-32 rounded-full border border-[#D2B87C]/20" />

                                    <Lightbulb className="h-7 w-7 text-[#D2B87C]" />

                                    <h3 className="mt-5  font-serif text-2xl leading-snug text-white sm:text-3xl">
                                        The future of mechanical engineering
                                        will be shaped by those who can
                                        combine technical knowledge
                                        with innovation.
                                    </h3>

                                    <p className="mt-4  text-sm leading-7 text-white/65">
                                        From intelligent machines and
                                        renewable energy to advanced
                                        manufacturing, the field continues
                                        to evolve with the needs of
                                        modern industries.
                                    </p>
                                </div>

                            </section>

                            {/* =================================================
                                03 — IS MECHANICAL ENGINEERING STILL A GOOD CAREER?
                            ================================================= */}

                            <section
                                id="mechanical-career"
                                className="mt-24 scroll-mt-8"
                            >

                                <div className="mb-6 flex items-center gap-4">
                                    <span className="font-serif text-5xl text-[#D2B87C]">
                                        03
                                    </span>
                                    <div className="h-px flex-1 bg-[#20235A]/10" />
                                </div>

                                <h2 className="font-serif text-3xl leading-[1.2] tracking-[-0.025em] text-[#20235A] sm:text-[42px]">
                                    Is Mechanical Engineering Still a Good Career?
                                </h2>

                                <p className="mt-7 text-justify text-sm leading-[2] text-[#555D70] sm:text-[15px]">
                                    Yes, absolutely! Though many people prefer to pursue a mechanical engineering degree today due to the increasing demand, there is still scope for new talent. The present requirement for succeeding mechanical engineers is skilled professionals updated with the latest technology. This is where Nehru College of Engineering and Research Centre (NCERC)- <Link
                                        href={mechanicalCourseUrl}
                                        className="text-[#B89552] hover:underline font-medium"
                                    >
                                        Best Mechanical engineering College in Palakkad,
                                    </Link>{" "}  comes in. If one wishes to be a mechanical engineer who makes a real difference, Nehru College of Engineering and Research Centre (NCERC) is the place to be.
                                </p>

                                <p className="mt-5 text-justify text-sm leading-[2] text-[#555D70] sm:text-[15px]">
                                    NCERC has in its curriculum all integral subjects, including basic courses such as: thermodynamics, fluid mechanics, material science, machine design, and practice under lab and work experience. The combination makes for the theoretical as well as practical knowledge for those students. The college has fully-equipped labs comprising state-of-the-art facilities. This is thereby making a student practically ready to perform in jobs.
                                </p>

                                {/* Academic learning */}
                                <div className="my-10 border border-[#20235A]/10 bg-[#faf7f2] p-7 sm:p-9">

                                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#9B7A3F]">
                                        Building Strong Fundamentals
                                    </span>

                                    <h3 className="mt-4 font-serif text-2xl text-[#20235A] sm:text-3xl">
                                        Knowledge That Supports Practical Engineering
                                    </h3>

                                    <p className="mt-4 text-justify text-sm leading-[2] text-[#656B7A]">
                                        NCERC's mechanical engineering
                                        curriculum covers important
                                        foundational subjects such as
                                        thermodynamics, fluid mechanics,
                                        material science and machine
                                        design. Learning through academic
                                        instruction, laboratory practice
                                        and work experience helps students
                                        connect theoretical concepts
                                        with practical applications.
                                    </p>

                                    <div className="mt-7 grid gap-3 sm:grid-cols-2">

                                        {[
                                            "Thermodynamics",
                                            "Fluid Mechanics",
                                            "Material Science",
                                            "Machine Design",
                                        ].map((subject) => (
                                            <div
                                                key={subject}
                                                className="flex items-center gap-3 border border-[#20235A]/10 bg-white px-4 py-4"
                                            >
                                                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#B89552]" />
                                                <span className="text-xs font-medium text-[#20235A]">
                                                    {subject}
                                                </span>
                                            </div>
                                        ))}

                                    </div>
                                </div>

                                <p className="mt-5 text-justify text-sm leading-[2] text-[#555D70] sm:text-[15px]">
                                    <Link
                                        href={mechanicalCourseUrl}
                                        className="text-[#B89552] hover:underline font-medium"
                                    >
                                        NCERC- Best Mechanical engineering Colleges in Thrissur,
                                    </Link>{" "}   has tie-up with the topmost industries. The students receive opportunities for experience handling real world problems by way of industrial visits, workshops with experts, and internships. Students get an idea about the latest trends and technologies. NCERC students are taught by qualified faculty members who are well-versed in mechanical engineering principles, not to mention working experience in the industry. This assures the quality of education delivered to the students. NCERC has an excellent placement record, where top companies across all industries recruit its students. Strong industry-driven curriculum exposes students to key roles in the world's premier aerospace, automotive, energy, robotics, and other leading companies.
                                </p>

                                <p className="mt-5 text-justify text-sm leading-[2] text-[#555D70] sm:text-[15px]">
                                    In Conclusion Mechanical engineering remains one of the most promising fields for the future, offering endless opportunities for innovation, growth, and career advancement. If your passionate about Mechanical engineering, NCERC undoubtedly is one of the   <Link
                                        href={mechanicalCourseUrl}
                                        className="text-[#B89552] hover:underline font-medium"
                                    >
                                        best College for mechanical engineering in Kerala.
                                    </Link>{" "}
                                </p>

                                {/* NCERC advantage cards */}
                                <div className="my-10 grid gap-0 border border-[#20235A]/10 sm:grid-cols-2">

                                    <div className="bg-[#20235A] p-7">
                                        <Users className="h-7 w-7 text-[#D2B87C]" />

                                        <h3 className="mt-5 font-serif text-xl text-white">
                                            Experienced Faculty
                                        </h3>

                                        <p className="mt-3 text-xs leading-6 text-white/70">
                                            Learn engineering principles
                                            with guidance from qualified
                                            faculty members.
                                        </p>
                                    </div>

                                    <div className="bg-[#faf7f2] p-7">
                                        <BriefcaseBusiness className="h-7 w-7 text-[#B89552]" />

                                        <h3 className="mt-5 font-serif text-xl text-[#20235A]">
                                            Industry Exposure
                                        </h3>

                                        <p className="mt-3 text-xs leading-6 text-[#656B7A]">
                                            Explore professional practices
                                            through industrial visits,
                                            workshops and internships.
                                        </p>
                                    </div>

                                    <div className="bg-[#faf7f2] p-7">
                                        <Target className="h-7 w-7 text-[#B89552]" />

                                        <h3 className="mt-5 font-serif text-xl text-[#20235A]">
                                            Practical Learning
                                        </h3>

                                        <p className="mt-3 text-xs leading-6 text-[#656B7A]">
                                            Connect academic concepts
                                            with laboratory practice
                                            and real-world applications.
                                        </p>
                                    </div>

                                    <div className="bg-[#20235A] p-7">
                                        <Award className="h-7 w-7 text-[#D2B87C]" />

                                        <h3 className="mt-5 font-serif text-xl text-white">
                                            Career Support
                                        </h3>

                                        <p className="mt-3 text-xs leading-6 text-white/70">
                                            Develop career awareness
                                            through placement support
                                            and industry-oriented learning.
                                        </p>
                                    </div>

                                </div>

                                {/* Course CTA */}
                                <div className="relative isolate overflow-hidden bg-[#20235A] p-8 sm:p-10">

                                    <div className="pointer-events-none absolute -right-10 -top-10 -z-10 h-48 w-48 rounded-full border border-white/10" />

                                    <span className="text-[9px] font-bold uppercase tracking-[0.25em] text-[#D2B87C]">
                                        Explore Your Opportunities
                                    </span>

                                    <h3 className="mt-5 max-w-[600px] font-serif text-2xl leading-snug text-white sm:text-3xl">
                                        Take the next step towards
                                        a future in mechanical engineering.
                                    </h3>

                                    <p className="mt-4 max-w-[550px] text-sm leading-7 text-white/65">
                                        Discover the Mechanical Engineering
                                        programme at Nehru College of
                                        Engineering and Research Centre.
                                    </p>

                                    <Link
                                        href={mechanicalCourseUrl}
                                        className="group mt-7 inline-flex min-h-12 w-full items-center justify-center gap-3 bg-[#D2B87C] px-6 py-3 text-[10px] font-bold uppercase tracking-[0.16em] text-[#20235A] transition-all hover:bg-white sm:w-fit"
                                    >
                                        Explore Mechanical Engineering
                                        <ArrowUpRight
                                            size={15}
                                            className="transition-transform group-hover:translate-x-1"
                                        />
                                    </Link>
                                </div>

                            </section>

                            {/* =================================================
                                CONCLUSION
                            ================================================= */}

                            <section className="mt-24 border-t border-[#20235A]/10 pt-10">

                                <div className="mb-7 flex items-center gap-3">
                                    <span className="h-px w-9 bg-[#B89552]" />
                                    <span className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#9B7A3F]">
                                        The Conclusion
                                    </span>
                                </div>

                                <h2 className="max-w-[750px] font-serif text-3xl leading-[1.2] tracking-[-0.025em] text-[#20235A] sm:text-[42px]">
                                    A Field That Continues to Shape the Future
                                </h2>

                                <p className="mt-7 text-justify text-sm leading-[2] text-[#555D70] sm:text-[15px]">
                                    Mechanical engineering remains one
                                    of the most promising fields for
                                    the future, offering opportunities
                                    for innovation, professional growth
                                    and career advancement. As industries
                                    continue to evolve, the need for
                                    engineers who can understand
                                    technology, solve practical problems
                                    and develop new solutions remains
                                    significant.
                                </p>

                                <p className="mt-5 text-justify text-sm leading-[2] text-[#555D70] sm:text-[15px]">
                                    For students passionate about
                                    mechanical engineering, choosing
                                    the right institution is an
                                    important step. Nehru College
                                    of Engineering and Research Centre
                                    (NCERC) offers an academic
                                    environment supported by practical
                                    learning, modern facilities,
                                    faculty guidance and placement
                                    support. Explore NCERC's
                                    <Link
                                        href={mechanicalCourseUrl}
                                        className="text-[#B89552] hover:underline"
                                    >
                                        {" "}Mechanical Engineering programme
                                    </Link>
                                    {" "}to learn more about the opportunities
                                    available.
                                </p>

                                {/* Final editorial quote */}
                                <div className="mt-10 border-l-[3px] border-[#B89552] bg-[#faf7f2] px-7 py-8 sm:px-9">

                                    <p className="font-serif text-xl italic leading-[1.55] text-[#20235A] sm:text-2xl">
                                        "The future belongs to engineers
                                        who turn knowledge into ideas
                                        and ideas into solutions."
                                    </p>

                                    <div className="mt-6 h-px w-16 bg-[#B89552]" />

                                    <span className="mt-4 block text-[9px] font-bold uppercase tracking-[0.2em] text-[#9B7A3F]">
                                        NCERC Journal
                                    </span>
                                </div>

                            </section>

                        </article>
                    </div>
                </div>
            </section>

            {/* FOOTER */}
            <FooterSection />

        </main>
    );
};

