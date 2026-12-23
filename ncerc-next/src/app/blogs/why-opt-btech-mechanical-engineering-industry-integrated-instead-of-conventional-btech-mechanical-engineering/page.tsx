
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
} from "lucide-react";
import SiteHeader from "@/components/header/SiteHeader";
import FooterSection from "@/components/home/FooterSection";
import { asset } from "@/lib/asset";
export const metadata: Metadata = {
    title: "Mechanical Engineering Industry Integrated | Engineering College in Kerala",
    description:
        "NCERC, the best college in Kerala for B.Tech Mechanical Engineering (Industry Integrated), offers world-class academics with industry exposure to create future-ready engineers.",
    keywords: [
        "Best mechanical engineering college in Kerala",
        "B.Tech Mechanical Engineering Industry Integrated Kerala",
        "Best engineering college in Kerala",
        "Industry integrated mechanical engineering Palakkad",
        "Best industry integrated college for mechanical engineering",
        "Kerala best college for B.Tech",
    ],
};

/* =========================================================
   ARTICLE NAVIGATION
========================================================= */

const articleSections = [
    {
        id: "academics-industry",
        number: "01",
        title: "Merging Academics with Industry Exposure",
    },
    {
        id: "future-ready",
        number: "02",
        title: "Preparing Students for the Future",
    },
    {
        id: "industry-connections",
        number: "03",
        title: "The Advantage of Industry Connections",
    },

];

/* =========================================================
   PAGE
========================================================= */

export default function BlogpageThree() {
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
                                    Industry · Innovation · Careers
                                </span>
                            </div>

                            {/* Intro line */}
                            <p className="mb-5 font-serif text-lg italic text-[#D2B87C] sm:text-xl">
                                Beyond the classroom. Into the industry.
                            </p>

                            {/* Main heading */}
                            <h1 className="font-serif text-[clamp(2.7rem,5.2vw,5.2rem)] font-medium leading-[1.04] tracking-[-0.045em] text-white">
                                Why Opt for
                                <span className="block text-[#E3C98F]">
                                    B.Tech Mechanical
                                </span>
                            </h1>

                            <h2 className="mt-5 max-w-[650px] font-serif text-[clamp(1.45rem,2.5vw,2.5rem)] leading-[1.2] tracking-[-0.025em] text-white/90">
                                Industry Integrated Instead of Conventional Mechanical Engineering?
                            </h2>

                            {/* Description */}
                            <p className="mt-7 max-w-[570px] text-sm leading-8 text-white/70 sm:text-base">
                                Discover how industry-integrated learning combines
                                academic knowledge, hands-on experience and
                                professional exposure to prepare future-ready
                                mechanical engineers.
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
                                    Your guide to industry-integrated learning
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
                                        backgroundImage: `url(${asset("/images/blogs/1412202601.webp")})`,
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
                                        Design · Build · Innovate
                                    </span>

                                    <p className="mt-3 max-w-[350px] font-serif text-2xl leading-snug text-white sm:text-3xl">
                                        Engineering knowledge shaped by real-world experience.
                                    </p>

                                    <div className="mt-5 h-px w-16 bg-[#D2B87C]" />
                                </div>
                            </div>

                            {/* Floating edition number */}
                            <div className="absolute -bottom-5 -right-3 z-10 flex h-[88px] w-[88px] flex-col items-center justify-center border border-[#D2B87C]/50 bg-[#D2B87C] text-[#20235A] shadow-xl sm:-right-6 sm:h-[105px] sm:w-[105px]">
                                <span className="font-serif text-3xl leading-none sm:text-4xl">
                                    03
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
                            Why Choose Industry-Integrated Mechanical Engineering?
                        </h2>

                        <p className="mt-8 max-w-[800px] text-justify text-sm leading-[2] text-[#555D70] sm:text-[15px]">
                            Mechanical engineering has always been the most versatile and promising field of engineering. With its broad range of design, manufacture, energy systems, robotics, and automation, mechanical engineering is still drawing students to establish a robust technical career.
                        </p>

                        <p className="mt-5 max-w-[800px] text-justify text-sm leading-[2] text-[#555D70] sm:text-[15px]">
                            Nowadays, industries are changing very fast and employers expect the graduates to join jobs with practical experience and industry-specific skills. This is where B.Tech <Link href="/mechanical-engineering-industry-integrated" className="text-[#B89552] hover:underline">  Mechanical Engineering (Industry Integrated) </Link>{" "}  has a definite edge over the traditional course. Nehru College of Engineering and Research Centre is among the <Link href="/mechanical-engineering-industry-integrated" className="text-[#B89552] hover:underline">top engineering colleges </Link>{" "} offering B.Tech Mechanical Engineering (Industry Integrated) in Kerala. With the option to receive academic education along with practical exposure, Nehru College prepares students for the current industrial world much more effectively.
                        </p>



                        {/* Intro highlight */}
                        <div className="mt-9 border-l-[3px] border-[#B89552] bg-white px-7 py-7 sm:px-9">
                            <p className="font-serif text-xl text-left italic leading-[1.55] text-[#20235A] sm:text-2xl">
                                "Engineering becomes more meaningful when
                                knowledge meets practical experience."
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
                                        Industry-Integrated Mechanical Engineering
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
                                        Industrial Exposure, Practical Learning and Skills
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
                                        B.Tech Mechanical Engineering (Industry Integrated)
                                    </p>
                                </div>
                            </div>

                        </div>

                        <div className="mt-8 border-t border-[#20235A]/10 pt-6">
                            <p className="font-serif text-lg italic text-left leading-relaxed text-[#20235A]">
                                "Learn the principles. Experience the practice.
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
                                Interested in Mechanical Engineering?
                            </p>

                            <p className="mt-3 text-xs text-left leading-6 text-[#777D8C]">
                                Explore the industry-integrated programme
                                at Nehru College of Engineering and
                                Research Centre.
                            </p>

                            <Link
                                href="/mechanical-engineering-industry-integrated/"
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
                                01 — MERGING ACADEMICS WITH INDUSTRY EXPOSURE
                            ================================================= */}

                            <section
                                id="academics-industry"
                                className="scroll-mt-8"
                            >

                                <div className="mb-6 flex items-center gap-4">
                                    <span className="font-serif text-5xl text-[#D2B87C]">
                                        01
                                    </span>
                                    <div className="h-px flex-1 bg-[#20235A]/10" />
                                </div>

                                <h2 className="font-serif text-3xl leading-[1.2] tracking-[-0.025em] text-[#20235A] sm:text-[42px]">
                                    Merging Academics with Industry Exposure
                                </h2>

                                <p className="mt-7 text-justify text-sm leading-[2] text-[#555D70] sm:text-[15px]">
                                    While in a conventional B.Tech <Link href="/mechanical-engineering-industry-integrated" className="text-[#B89552] hover:underline">  Mechanical Engineering </Link>{" "} course, students majorly engage in class study and lab sessions,. While it provides a theoretical knowledge, direct exposure to actual industrial problems is usually restricted. The industry-integrated strategy ensures students spend a good portion of their learning time in real industrial setups. This enhances their technical knowledge & enables them to link concepts with real-life situations, thus closing the gap between theory and practice.
                                </p>



                                {/* Feature cards */}
                                <div className="my-10 grid gap-0 border border-[#20235A]/10 sm:grid-cols-2">

                                    <div className="bg-[#20235A] p-7">
                                        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#D2B87C]">
                                            01 / Academics
                                        </span>

                                        <BookOpen className="mt-5 h-7 w-7 text-[#D2B87C]" />

                                        <h3 className="mt-4 font-serif text-2xl text-white">
                                            Strong Fundamentals
                                        </h3>

                                        <p className="mt-3 text-xs leading-6 text-white/70">
                                            Build a foundation in mechanical
                                            engineering principles through
                                            structured academic learning.
                                        </p>
                                    </div>

                                    <div className="bg-[#faf7f2] p-7">
                                        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#9B7A3F]">
                                            02 / Experience
                                        </span>

                                        <Factory className="mt-5 h-7 w-7 text-[#B89552]" />

                                        <h3 className="mt-4 font-serif text-2xl text-[#20235A]">
                                            Practical Exposure
                                        </h3>

                                        <p className="mt-3 text-xs leading-6 text-[#656B7A]">
                                            Understand industrial applications
                                            and connect classroom concepts
                                            with practical situations.
                                        </p>
                                    </div>

                                </div>

                                <div className="border-l-[3px] border-[#B89552] bg-[#faf7f2] px-7 py-7 sm:px-9">

                                    <span className="text-[9px] font-bold uppercase tracking-[0.25em] text-[#9B7A3F]">
                                        The Learning Advantage
                                    </span>

                                    <p className="mt-4 font-serif text-xl text-left leading-[1.55] text-[#20235A] sm:text-2xl">
                                        The connection between theoretical
                                        understanding and practical application
                                        is what makes engineering education
                                        more meaningful.
                                    </p>

                                </div>

                            </section>

                            {/* =================================================
                                02 — PREPARING STUDENTS FOR THE FUTURE
                            ================================================= */}

                            <section
                                id="future-ready"
                                className="mt-24 scroll-mt-8"
                            >

                                <div className="mb-6 flex items-center gap-4">
                                    <span className="font-serif text-5xl text-[#D2B87C]">
                                        02
                                    </span>
                                    <div className="h-px flex-1 bg-[#20235A]/10" />
                                </div>

                                <h2 className="font-serif text-3xl leading-[1.2] tracking-[-0.025em] text-[#20235A] sm:text-[42px]">
                                    Preparing Students for the Future
                                </h2>

                                <p className="mt-7 text-justify text-sm leading-[2] text-[#555D70] sm:text-[15px]">
                                    Industry-integrated programs are meant to introduce students to real-life projects, internships, and work practices. This enables them to get direct exposure to technologies like automation, robotics, and green energy solutions, instead of learning about them in mere theory. They go into the job market with enhanced adaptability and problem-solving skills, hence getting employed earlier and more quickly. They also learn early about industrial standards and work culture, allowing them to give quality contribution from the start of their careers.
                                </p>



                                {/* Future-ready feature panel */}
                                <div className="my-10 grid gap-4 sm:grid-cols-2">

                                    <div className="border border-[#20235A]/10 bg-white p-7">
                                        <Lightbulb className="h-7 w-7 text-[#B89552]" />

                                        <h3 className="mt-5 font-serif text-xl text-[#20235A]">
                                            Emerging Technologies
                                        </h3>

                                        <p className="mt-3 text-xs leading-6 text-[#777D8C]">
                                            Explore modern engineering areas
                                            including automation, robotics
                                            and sustainable energy solutions.
                                        </p>
                                    </div>

                                    <div className="border border-[#20235A]/10 bg-white p-7">
                                        <Target className="h-7 w-7 text-[#B89552]" />

                                        <h3 className="mt-5 font-serif text-xl text-[#20235A]">
                                            Problem-Solving Skills
                                        </h3>

                                        <p className="mt-3 text-xs leading-6 text-[#777D8C]">
                                            Develop practical thinking and
                                            the ability to approach technical
                                            challenges with confidence.
                                        </p>
                                    </div>

                                    <div className="border border-[#20235A]/10 bg-white p-7">
                                        <Award className="h-7 w-7 text-[#B89552]" />

                                        <h3 className="mt-5 font-serif text-xl text-[#20235A]">
                                            Industry Standards
                                        </h3>

                                        <p className="mt-3 text-xs leading-6 text-[#777D8C]">
                                            Become familiar with professional
                                            practices and industrial
                                            expectations.
                                        </p>
                                    </div>

                                    <div className="border border-[#20235A]/10 bg-white p-7">
                                        <CheckCircle2 className="h-7 w-7 text-[#B89552]" />

                                        <h3 className="mt-5 font-serif text-xl text-[#20235A]">
                                            Career Readiness
                                        </h3>

                                        <p className="mt-3 text-xs leading-6 text-[#777D8C]">
                                            Build the technical awareness
                                            and adaptability needed for
                                            professional growth.
                                        </p>
                                    </div>

                                </div>

                                {/* Dark editorial highlight */}
                                <div className="relative isolate overflow-hidden bg-[#20235A] p-8 sm:p-10">

                                    <div className="pointer-events-none absolute -right-10 -top-10 -z-10 h-48 w-48 rounded-full border border-white/10" />
                                    <div className="pointer-events-none absolute -right-5 -top-5 -z-10 h-32 w-32 rounded-full border border-[#D2B87C]/20" />

                                    <Lightbulb className="h-7 w-7 text-[#D2B87C]" />

                                    <h3 className="mt-5 max-w-[550px] font-serif text-2xl leading-snug text-white sm:text-3xl">
                                        The engineers of tomorrow need
                                        the ability to understand, adapt
                                        and innovate.
                                    </h3>

                                    <p className="mt-4 max-w-[550px] text-sm leading-7 text-white/65">
                                        Practical knowledge and exposure
                                        to changing technologies can help
                                        students prepare for the evolving
                                        demands of the engineering sector.
                                    </p>

                                </div>

                            </section>

                            {/* =================================================
                                03 — ADVANTAGE OF INDUSTRY CONNECTIONS
                            ================================================= */}

                            <section
                                id="industry-connections"
                                className="mt-24 scroll-mt-8"
                            >

                                <div className="mb-6 flex items-center gap-4">
                                    <span className="font-serif text-5xl text-[#D2B87C]">
                                        03
                                    </span>
                                    <div className="h-px flex-1 bg-[#20235A]/10" />
                                </div>

                                <h2 className="font-serif text-3xl leading-[1.2] tracking-[-0.025em] text-[#20235A] sm:text-[42px]">
                                    The Advantage of Industry Connections
                                </h2>

                                <p className="mt-7 text-justify text-sm leading-[2] text-[#555D70] sm:text-[15px]">
                                    The other major advantage of opting for an industry-integrated program is the network developed by students during the course. Interaction with engineers, industry professionals, and experts will help in setting career, which are usually a stepping stone to improved placement prospects.
                                </p>

                                <p className="mt-5 text-justify text-sm leading-[2] text-[#555D70] sm:text-[15px]">
                                    Concluding, Pursuing B.Tech Mechanical Engineering (Industry Integrated) in a prestigious institution like Nehru College of Engineering and Research Centre- <Link href="/mechanical-engineering-industry-integrated" className="text-[#B89552] hover:underline"> Best engineering college in Kerala, </Link>{" "}  guarantees that the students are academically well prepared & also equipped with practical knowledge and professional competence. It is this complete learning experience that makes the program different from the conventional method and enables students to face the changing needs of current industries confidently.
                                </p>



                                {/* Industry connection cards */}
                                <div className="my-10 grid gap-0 border border-[#20235A]/10 sm:grid-cols-2">

                                    <div className="bg-[#faf7f2] p-7">
                                        <Users className="h-7 w-7 text-[#B89552]" />

                                        <h3 className="mt-5 font-serif text-xl text-[#20235A]">
                                            Professional Interaction
                                        </h3>

                                        <p className="mt-3 text-xs leading-6 text-[#656B7A]">
                                            Gain insights from engineers,
                                            industry professionals and
                                            experienced subject experts.
                                        </p>
                                    </div>

                                    <div className="bg-[#20235A] p-7">
                                        <BriefcaseBusiness className="h-7 w-7 text-[#D2B87C]" />

                                        <h3 className="mt-5 font-serif text-xl text-white">
                                            Career Opportunities
                                        </h3>

                                        <p className="mt-3 text-xs leading-6 text-white/70">
                                            Develop career awareness and
                                            understand professional
                                            expectations in the industry.
                                        </p>
                                    </div>

                                </div>

                                <div className="border-l-[3px] border-[#B89552] bg-[#faf7f2] px-7 py-7 sm:px-9">

                                    <span className="text-[9px] font-bold uppercase tracking-[0.25em] text-[#9B7A3F]">
                                        Beyond the Classroom
                                    </span>

                                    <p className="mt-4 font-serif text-xl leading-[1.55] text-[#20235A] sm:text-2xl">
                                        Meaningful industry connections
                                        can help students understand
                                        where their engineering knowledge
                                        can take them.
                                    </p>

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


