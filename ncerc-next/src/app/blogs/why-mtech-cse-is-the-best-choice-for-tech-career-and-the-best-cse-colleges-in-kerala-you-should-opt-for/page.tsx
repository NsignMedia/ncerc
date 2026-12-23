import type { Metadata } from "next";
import Link from "next/link";
import {
    ArrowRight,
    ArrowUpRight,
    BookOpen,
    CalendarDays,
    GraduationCap,
    BriefcaseBusiness,
    BrainCircuit,
    ShieldCheck,
    Cloud,
    Database,
    Laptop,
    Lightbulb,
    Users,
    Target,
    CheckCircle2,
    Code2,
    Cpu,
    Building2,
    Network,
    Microscope,
    Factory,
    Award,
} from "lucide-react";

import SiteHeader from "@/components/header/SiteHeader";
import FooterSection from "@/components/home/FooterSection";
import { asset } from "@/lib/asset";

/* =========================================================
   SEO METADATA
========================================================= */
export const metadata: Metadata = {
    title:
        "Best CSE Colleges in Kerala | Top Computer Science Engineering College in Thrissur",
    description:
        "Explore the best CSE colleges in Kerala offering advanced learning, modern labs, placements, and industry-oriented education. Choose the right Computer Science Engineering college for a successful tech career.",
    keywords: [
        "Best Computer Science Engineering Colleges in Kerala",
        "Top CSE Colleges in Kerala for Engineering Admission",
        "Best Engineering Colleges in Kerala for Computer Science",
        "Top Computer Science Colleges in Kerala with Placements",
        "Best CSE Engineering Colleges in Palakkad & Thrissur",
        "Best CSE Colleges in Palakkad",
        "Best CSE Colleges in Thrissur",
    ],
};

/* =========================================================
   ARTICLE NAVIGATION
========================================================= */

const articleSections = [

    {
        id: "best-cse-colleges",
        number: "01",
        title: "Best CSE Colleges in Kerala",
    },
];

const mtechCourseUrl =
    "/m-tech-computer-science-and-engineering";

/* =========================================================
   PAGE
========================================================= */

export default function BlogpageSix() {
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
                            Technology · Research · Careers
                        </span>
                    </div>

                    {/* Main split layout */}
                    <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 xl:gap-20">

                        {/* LEFT: Content */}
                        <div className="relative z-10 max-w-[760px]">

                            {/* Category */}
                            <div className="mb-8 flex flex-wrap items-center gap-3">
                                <span className="rounded-full border border-[#D2B87C]/50 bg-[#D2B87C]/10 px-4 py-2 text-[9px] font-semibold uppercase tracking-[0.22em] text-[#E4CA91]">
                                    Computer Science & Engineering
                                </span>

                                <span className="text-[10px] uppercase tracking-[0.18em] text-white/60">
                                    Advanced Learning · Innovation · Careers
                                </span>
                            </div>

                            {/* Intro line */}
                            <p className="mb-5 font-serif text-lg italic text-[#D2B87C] sm:text-xl">
                                Advancing knowledge. Engineering the digital future.
                            </p>

                            {/* Main heading */}
                            <h1 className="font-serif text-[clamp(2.7rem,5.2vw,5.2rem)] font-medium leading-[1.04] tracking-[-0.045em] text-white">
                                The Future of
                                <span className="block text-[#E3C98F]">
                                    M.Tech CSE
                                </span>
                            </h1>

                            <h2 className="mt-5 max-w-[650px] font-serif text-[clamp(1.45rem,2.5vw,2.5rem)] leading-[1.2] tracking-[-0.025em] text-white/90">
                                Why M.Tech CSE Is the Best Choice for Tech Careers
                            </h2>

                            {/* Description */}
                            <p className="mt-7 max-w-[570px] text-sm leading-8 text-white/70 sm:text-base">
                                Explore advanced computing, emerging technologies,
                                research opportunities and career possibilities
                                while discovering what to look for in the best
                                CSE colleges in Kerala.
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
                                    Your guide to advanced computing careers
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
                                    Postgraduate Engineering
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
                                        backgroundImage: `url(${asset("/images/blogs/1512202602.webp")})`,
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
                                        Think · Research · Innovate
                                    </span>

                                    <p className="mt-3 max-w-[350px] text-left font-serif text-2xl leading-snug text-white sm:text-3xl">
                                        Creating solutions for a connected digital world.
                                    </p>

                                    <div className="mt-5 h-px w-16 bg-[#D2B87C]" />
                                </div>
                            </div>

                            {/* Floating edition number */}
                            <div className="absolute -bottom-5 -right-3 z-10 flex h-[88px] w-[88px] flex-col items-center justify-center border border-[#D2B87C]/50 bg-[#D2B87C] text-[#20235A] shadow-xl sm:-right-6 sm:h-[105px] sm:w-[105px]">
                                <span className="font-serif text-3xl leading-none sm:text-4xl">
                                    09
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
                            Knowledge · Research · Technology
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
                            Why M.Tech CSE is the Best Choice for Tech Careers & the Best CSE Colleges in Kerala You Should Opt For
                        </h2>

                        <p className="mt-8 max-w-[800px] text-justify text-sm leading-[2] text-[#555D70] sm:text-[15px]">
                            The world is changing fast with technology. It is changing every industry. Creating a lot of opportunities for people who are skilled in computer science. Companies are looking for experts in Artificial Intelligence and Cyber Security and other things like Cloud Computing and Data Science. They want people who can think of ideas and solve problems. That is why doing an M.Tech in Computer Science and Engineering is a smart thing to do if you want a good career in technology.
                        </p>

                        <p className="mt-5 max-w-[800px] text-justify text-sm leading-[2] text-[#555D70] sm:text-[15px]">
                            Doing an{" "}
                            <Link
                                href={mtechCourseUrl}
                                className="font-medium text-[#B89552] hover:underline"
                            >
                                M.Tech in CSE
                            </Link>{" "}
                            helps you learn technical things do research solve problems and get skills that are useful in the industry. It is different from programs because it focuses more on new technologies making software, designing systems, machine learning, cloud infrastructure and intelligent computing. You also get to work on projects do research, intern and make new products. This prepares you for jobs in big IT companies and research organizations.
                        </p>

                        <p className="mt-5 max-w-[800px] text-justify text-sm leading-[2] text-[#555D70] sm:text-[15px]">
                            There are a lot of jobs for people who are skilled in computer science. Industries like healthcare, banking, automation, e-commerce, education, defense and entertainment need people who know about computing technologies. That is why there is a demand for people who are experts in Artificial Intelligence, Data Analytics, Cyber Security, Full Stack Development and Cloud Computing. If you do an M.Tech CSE you can get jobs like Software Engineer, AI Specialist, Data Scientist, Cyber Security Analyst, Cloud Architect, Research Engineer and Technical Consultant. <br />
                            Choosing a college is also very important. You should look for colleges that have experienced teachers, modern labs and help you get jobs. Kerala has a lot of  <Link
                                href={mtechCourseUrl}
                                className="font-medium text-[#B89552] hover:underline"
                            >
                                best engineering colleges
                            </Link>{" "}  but students like to go to colleges that are independent and focus on practical learning.
                        </p>

                        {/* Intro highlight */}
                        <div className="mt-9 border-l-[3px] border-[#B89552] bg-white px-7 py-7 sm:px-9">
                            <p className="text-left font-serif text-xl italic leading-[1.55] text-[#20235A] sm:text-2xl">
                                &quot;Advanced computing is not just about
                                understanding technology. It is about using
                                knowledge to create solutions for tomorrow.&quot;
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
                                        M.Tech Computer Science & Engineering
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <BrainCircuit className="mt-1 h-5 w-5 shrink-0 text-[#B89552]" />
                                <div>
                                    <p className="text-xs font-semibold text-[#20235A]">
                                        Focus
                                    </p>
                                    <p className="mt-1 text-xs leading-6 text-[#777D8C]">
                                        Emerging Technology, Research and Computing Careers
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
                                        Postgraduate Engineering
                                    </p>
                                </div>
                            </div>

                        </div>

                        <div className="mt-8 border-t border-[#20235A]/10 pt-6">
                            <p className="text-left font-serif text-lg italic leading-relaxed text-[#20235A]">
                                &quot;Learn today. Innovate tomorrow.
                                Shape the digital future.&quot;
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

                            <p className="mt-5 text-left font-serif text-xl text-[#20235A]">
                                Planning Your Postgraduate Journey?
                            </p>

                            <p className="mt-3 text-left text-xs leading-6 text-[#777D8C]">
                                Explore the M.Tech Computer Science and
                                Engineering programme at Nehru College
                                of Engineering and Research Centre.
                            </p>

                            <Link
                                href={mtechCourseUrl}
                                className="mt-5 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.15em] text-[#9B7A3F] hover:text-[#20235A]"
                            >
                                Explore M.Tech CSE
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
                                02 — BEST CSE COLLEGES IN KERALA
                            ================================================= */}

                            <section
                                id="best-cse-colleges"
                                className="mt-24 scroll-mt-8"
                            >

                                <div className="mb-6 flex items-center gap-4">
                                    <span className="font-serif text-5xl text-[#D2B87C]">
                                        01
                                    </span>
                                    <div className="h-px flex-1 bg-[#20235A]/10" />
                                </div>

                                <h2 className="font-serif text-3xl leading-[1.2] tracking-[-0.025em] text-[#20235A] sm:text-[42px]">
                                    Best CSE Colleges in Kerala
                                </h2>

                                <p className="mt-7 text-justify text-sm leading-[2] text-[#555D70] sm:text-[15px]">
                                    Nehru College of Engineering & Research Centre is one of the  <Link
                                        href={mtechCourseUrl}
                                        className="font-medium text-[#B89552] hover:underline"
                                    >
                                        best CSE colleges in Kerala.
                                    </Link>{" "} It is known for being very good at academics having infrastructure and focusing on industry. The college has a name among students who want to study Computer Science and Engineering in Palakkad and Thrissur. NCERC has a learning environment with experienced teachers, modern computers, research programs and teaches you about the latest technologies.
                                </p>

                                <p className="mt-5 text-justify text-sm leading-[2] text-[#555D70] sm:text-[15px]">
                                    The <Link
                                        href={mtechCourseUrl}
                                        className="font-medium text-[#B89552] hover:underline"
                                    >
                                        M.Tech Computer Science and Engineering
                                    </Link>{" "}  program at NCERC is designed to help you learn things and get practical experience. You get to use labs work on projects attend seminars, workshops and technical training. The college also encourages you to participate in events, coding competitions and meet people from the industry. This helps you become more confident and skilled.
                                </p>

                                <p className="mt-5 text-justify text-sm leading-[2] text-[#555D70] sm:text-[15px]">
                                    Another good thing about doing M.Tech CSE at NCERC-  <Link
                                        href={mtechCourseUrl}
                                        className="font-medium text-[#B89552] hover:underline"
                                    >
                                        best CSE colleges in Kerala,
                                    </Link>{" "}  is that they help you get a job. Since there is a demand for technology professional&apos;s students from good colleges can get good jobs in big companies, software firms, startups and research organizations. The college helps you become a professional who can adapt to technologies.
                                    <br />
                                    If you like technology, innovation, making software and research then M.Tech Computer Science and Engineering is a career choice. If you choose a college like Nehru College of Engineering & Research Centre you can have a successful and rewarding career, in technology.
                                </p>

                                {/* Programme feature */}
                                <div className="my-10 grid gap-0 border border-[#20235A]/10 md:grid-cols-[0.85fr_1.15fr]">

                                    <div className="relative flex min-h-[280px] flex-col justify-between overflow-hidden bg-[#20235A] p-7 sm:p-9">

                                        <div className="pointer-events-none absolute -bottom-20 -right-16 h-64 w-64 rounded-full border border-[#D2B87C]/20" />
                                        <div className="pointer-events-none absolute -bottom-10 -right-8 h-44 w-44 rounded-full border border-[#D2B87C]/20" />

                                        <div className="relative">
                                            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#D2B87C]">
                                                Postgraduate Programme
                                            </span>

                                            <GraduationCap className="mt-6 h-8 w-8 text-[#D2B87C]" />

                                            <h3 className="mt-5 font-serif text-3xl leading-tight text-white">
                                                M.Tech in Computer Science & Engineering
                                            </h3>
                                        </div>

                                        <Link
                                            href={mtechCourseUrl}
                                            className="group relative mt-8 inline-flex w-fit items-center gap-3 border-b border-[#D2B87C]/60 pb-2 text-[10px] font-bold uppercase tracking-[0.15em] text-[#D2B87C] transition-colors hover:text-white"
                                        >
                                            View Programme
                                            <ArrowUpRight
                                                size={14}
                                                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                                            />
                                        </Link>

                                    </div>

                                    <div className="bg-[#faf7f2] p-7 sm:p-9">

                                        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#9B7A3F]">
                                            Learning Experience
                                        </span>

                                        <h3 className="mt-4 font-serif text-2xl leading-snug text-[#20235A]">
                                            Knowledge, practical learning and technical exploration.
                                        </h3>

                                        <p className="mt-4 text-justify text-xs leading-7 text-[#656B7A]">
                                            The M.Tech Computer Science and
                                            Engineering programme at NCERC
                                            is designed to help students
                                            strengthen their technical
                                            knowledge and gain practical
                                            exposure through academic
                                            and technical activities.
                                        </p>

                                        <div className="mt-7 grid gap-5 sm:grid-cols-2">

                                            <div className="flex gap-3">
                                                <Laptop className="h-5 w-5 shrink-0 text-[#B89552]" />
                                                <div>
                                                    <h4 className="font-serif text-base text-[#20235A]">
                                                        Computing Facilities
                                                    </h4>
                                                    <p className="mt-1 text-[11px] leading-6 text-[#777D8C]">
                                                        Computing resources
                                                        and practical learning
                                                        environments.
                                                    </p>
                                                </div>
                                            </div>

                                            <div className="flex gap-3">
                                                <Microscope className="h-5 w-5 shrink-0 text-[#B89552]" />
                                                <div>
                                                    <h4 className="font-serif text-base text-[#20235A]">
                                                        Research Learning
                                                    </h4>
                                                    <p className="mt-1 text-[11px] leading-6 text-[#777D8C]">
                                                        Opportunities to explore
                                                        technology and research.
                                                    </p>
                                                </div>
                                            </div>

                                            <div className="flex gap-3">
                                                <Users className="h-5 w-5 shrink-0 text-[#B89552]" />
                                                <div>
                                                    <h4 className="font-serif text-base text-[#20235A]">
                                                        Faculty Guidance
                                                    </h4>
                                                    <p className="mt-1 text-[11px] leading-6 text-[#777D8C]">
                                                        Academic support and
                                                        technical guidance.
                                                    </p>
                                                </div>
                                            </div>

                                            <div className="flex gap-3">
                                                <Target className="h-5 w-5 shrink-0 text-[#B89552]" />
                                                <div>
                                                    <h4 className="font-serif text-base text-[#20235A]">
                                                        Industry Exposure
                                                    </h4>
                                                    <p className="mt-1 text-[11px] leading-6 text-[#777D8C]">
                                                        Projects, workshops
                                                        and technical training.
                                                    </p>
                                                </div>
                                            </div>

                                        </div>
                                    </div>
                                </div>



                                {/* Choosing NCERC */}
                                <div className="space-y-5">

                                    <p className="text-justify text-sm leading-[2] text-[#555D70] sm:text-[15px]">
                                        For students looking at Computer
                                        Science and Engineering
                                        opportunities in the Palakkad
                                        and Thrissur regions, factors
                                        such as academic environment,
                                        infrastructure, faculty support
                                        and practical learning can help
                                        guide their decision. NCERC is
                                        an option to consider when
                                        exploring the{" "}
                                        <Link
                                            href={mtechCourseUrl}
                                            className="font-medium text-[#B89552] hover:underline"
                                        >
                                            best CSE colleges in Kerala
                                        </Link>
                                        .
                                    </p>

                                    <p className="text-justify text-sm leading-[2] text-[#555D70] sm:text-[15px]">
                                        The college encourages students
                                        to develop their knowledge and
                                        professional capabilities through
                                        academic learning, technical
                                        activities and research-oriented
                                        experiences. These opportunities
                                        can help students become more
                                        adaptable as technologies and
                                        industry expectations continue
                                        to evolve.
                                    </p>

                                    <p className="text-justify text-sm leading-[2] text-[#555D70] sm:text-[15px]">
                                        If you are interested in
                                        technology, innovation, software
                                        development and research, an
                                        M.Tech in Computer Science and
                                        Engineering may be a suitable
                                        path to explore. Choosing an
                                        institution that supports both
                                        academic development and
                                        practical learning is an
                                        important step towards that goal.
                                    </p>

                                </div>



                            </section>

                            {/* =================================================
                                FINAL ARTICLE CTA
                            ================================================= */}

                            <section className="relative isolate mt-24 overflow-hidden bg-[#20235A] p-8 sm:p-12">

                                <div className="pointer-events-none absolute -right-16 -top-16 -z-10 h-64 w-64 rounded-full border border-white/10" />
                                <div className="pointer-events-none absolute -right-8 -top-8 -z-10 h-48 w-48 rounded-full border border-[#D2B87C]/20" />

                                <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#D2B87C]">
                                    Postgraduate Engineering
                                </span>

                                <h2 className="mt-5  font-serif text-3xl leading-tight text-white sm:text-4xl">
                                    Your journey towards advanced computing starts here.
                                </h2>

                                <p className="mt-5  text-sm leading-7 text-white/65">
                                    Discover the M.Tech Computer Science
                                    and Engineering programme, academic
                                    opportunities and practical learning
                                    experiences at Nehru College of
                                    Engineering and Research Centre.
                                </p>

                                <Link
                                    href={mtechCourseUrl}
                                    className="group mt-8 inline-flex min-h-12 w-full items-center justify-center gap-4 bg-[#D2B87C] px-7 py-3 text-[10px] font-bold uppercase tracking-[0.18em] text-[#20235A] transition-all duration-300 hover:bg-white sm:w-fit"
                                >
                                    Explore M.Tech CSE
                                    <ArrowRight
                                        size={15}
                                        className="transition-transform duration-300 group-hover:translate-x-1"
                                    />
                                </Link>

                            </section>

                        </article>
                    </div>
                </div>
            </section>

            {/* FOOTER */}
            <FooterSection />

        </main>
    );
}