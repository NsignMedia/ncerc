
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
    Users,
    Award,
    CheckCircle2,
    Cpu,
    Building2,
    Network,
    Leaf,
    TrainFront,
    Code2,
} from "lucide-react";

import SiteHeader from "@/components/header/SiteHeader";
import FooterSection from "@/components/home/FooterSection";
import { asset } from "@/lib/asset";

/* =========================================================
   SEO METADATA
========================================================= */

export const metadata: Metadata = {
    title: "Engineering admission open 2026 | Best Engineering College in Kerala",
    description:
        "Explore smart infrastructure careers with NCERC, a top engineering college in Kerala offering industry-ready B.Tech programmes, innovation, and practical learning.",
    keywords: [
        "best engineering colleges in thissur",
        "best engineering colleges in Kerala",
        "Best engineering college in Kerala",
        "top engineering colleges in Kerala",
        "engineering college in thissur",
        "Top B.Tech Colleges in Kerala",
    ],
};

/* =========================================================
   ARTICLE NAVIGATION
========================================================= */

const articleSections = [
    {
        id: "smart-infrastructure-careers",
        number: "01",
        title: "How Smart Infrastructure Is Creating New Careers",
    },
    {
        id: "future-engineers",
        number: "02",
        title: "Why NCERC Is the Right Choice for Future Engineers",
    },
  
];

const ncercCourseUrl = "https://ncerc.ac.in/";
/* =========================================================
   PAGE
========================================================= */

export default function BlogpageEight() {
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
                                    Engineering Admissions 2026
                                </span>

                                <span className="text-[10px] uppercase tracking-[0.18em] text-white/60">
                                    Infrastructure · Innovation · Careers
                                </span>
                            </div>

                            {/* Intro line */}
                            <p className="mb-5 font-serif text-lg italic text-[#D2B87C] sm:text-xl">
                                Building intelligent solutions for a changing world.
                            </p>

                            {/* Main heading */}
                            <h1 className="font-serif text-[clamp(2.7rem,5.2vw,5.2rem)] font-medium leading-[1.04] tracking-[-0.045em] text-white">
                                The Rise of
                                <span className="block text-[#E3C98F]">
                                    Smart Infrastructure
                                </span>
                            </h1>

                            <h2 className="mt-5 max-w-[650px] font-serif text-[clamp(1.45rem,2.5vw,2.5rem)] leading-[1.2] tracking-[-0.025em] text-white/90">
                                Career Opportunities for Engineering Students at NCERC
                            </h2>

                            {/* Description */}
                            <p className="mt-7 max-w-[570px] text-sm leading-8 text-white/70 sm:text-base">
                                Explore how smart cities, intelligent
                                transportation, sustainable buildings and
                                automated industries are creating new
                                possibilities for the next generation
                                of engineers.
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
                                        backgroundImage: `url(${asset("/images/blogs/1512202601.webp")})`,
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
                                        Connect · Innovate · Build
                                    </span>

                                    <p className="mt-3 max-w-[350px] text-left font-serif text-2xl leading-snug text-white sm:text-3xl">
                                        Engineering a smarter and more sustainable future.
                                    </p>

                                    <div className="mt-5 h-px w-16 bg-[#D2B87C]" />
                                </div>
                            </div>

                            {/* Floating edition number */}
                            <div className="absolute -bottom-5 -right-3 z-10 flex h-[88px] w-[88px] flex-col items-center justify-center border border-[#D2B87C]/50 bg-[#D2B87C] text-[#20235A] shadow-xl sm:-right-6 sm:h-[105px] sm:w-[105px]">
                                <span className="font-serif text-3xl leading-none sm:text-4xl">
                                    08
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
                            The Rise of Smart Infrastructure and Career Opportunities for Engineering Students at NCERC
                        </h2>

                        <p className="mt-8 max-w-[800px] text-justify text-sm leading-[2] text-[#555D70] sm:text-[15px]">
                            Smart Infrastructure is bringing about a revolution in all our activities - be it commuting, working or living. Right from intelligent transport systems, smart cities, sustainable buildings, automated industries to various other aspects of infrastructure, technology is revolutionising every field of modern-day infrastructure. With government and industries focusing on digital transformation, there is a huge requirement for trained professionals in this field not only in India but throughout the world.
                        </p>

                        <p className="mt-5 max-w-[800px] text-justify text-sm leading-[2] text-[#555D70] sm:text-[15px]">
                            In this context, for students aspiring to make a career, it is of utmost importance to select institutions that focus on industrial training and innovative learning. In this regard, Nehru College of Engineering and Research Centre (NCERC) is one of the <Link
                                href={ncercCourseUrl}
                                className="text-[#B89552] hover:underline font-medium"
                            >
                                best engineering colleges in Kerala,
                            </Link>{" "} which gives its students all-round technical knowledge and industrial exposure necessary for success in this field of smart infrastructure.
                        </p>

                        {/* Intro highlight */}
                        <div className="mt-9 border-l-[3px] border-[#B89552] bg-white px-7 py-7 sm:px-9">
                            <p className="font-serif text-xl text-left italic leading-[1.55] text-[#20235A] sm:text-2xl">
                                &quot;The future of infrastructure is
                                intelligent, connected and sustainable.
                                Engineering education must evolve with it.&quot;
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
                                        Smart Infrastructure and Engineering Careers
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
                                        Technology, Innovation and Industry Readiness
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
                                        Undergraduate and Postgraduate Engineering
                                    </p>
                                </div>
                            </div>

                        </div>

                        <div className="mt-8 border-t border-[#20235A]/10 pt-6">
                            <p className="font-serif text-lg italic text-left leading-relaxed text-[#20235A]">
                                &quot;Learn today. Innovate tomorrow.
                                Build a smarter world.&quot;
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
                                Planning Your Engineering Journey?
                            </p>

                            <p className="mt-3 text-xs text-left leading-6 text-[#777D8C]">
                                Explore the engineering programmes and
                                academic opportunities at Nehru College
                                of Engineering and Research Centre.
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
                                01 — SMART INFRASTRUCTURE CAREERS
                            ================================================= */}

                            <section
                                id="smart-infrastructure-careers"
                                className="scroll-mt-8"
                            >

                                <div className="mb-6 flex items-center gap-4">
                                    <span className="font-serif text-5xl text-[#D2B87C]">
                                        01
                                    </span>
                                    <div className="h-px flex-1 bg-[#20235A]/10" />
                                </div>

                                <h2 className="font-serif text-3xl leading-[1.2] tracking-[-0.025em] text-[#20235A] sm:text-[42px]">
                                    How Smart Infrastructure Is Creating a New Generation of Engineering Careers
                                </h2>

                                <p className="mt-7 text-justify text-sm leading-[2] text-[#555D70] sm:text-[15px]">
                                    Smart infrastructure is a concept that involves the use of engineering knowledge and technology, which includes Artificial Intelligence (AI), Internet of Things (IoT), cloud computing, robotics, renewable energy, and data analytics. All these are assisting businesses in making improvements through efficiency and cost savings.
                                </p>

                                <p className="mt-5 text-justify text-sm leading-[2] text-[#555D70] sm:text-[15px]">
                                    Engineers today do not limit themselves to conventional tasks. Engineers have moved to the field of creating smart highways, smart electrical grids, green buildings, automated factories, drones, and smart agriculture. The fast changes in engineering are making way for new career possibilities for graduates from the
                                    <Link
                                        href={ncercCourseUrl}
                                        className="text-[#B89552] hover:underline font-medium"
                                    >
                                        best engineering colleges
                                    </Link>{" "}
                                    .
                                </p>

                                {/* Technology feature cards */}
                                <div className="my-10 grid gap-0 border border-[#20235A]/10 sm:grid-cols-2">

                                    <div className="bg-[#20235A] p-7">
                                        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#D2B87C]">
                                            01 / Artificial Intelligence
                                        </span>

                                        <Cpu className="mt-5 h-7 w-7 text-[#D2B87C]" />

                                        <h3 className="mt-4 font-serif text-2xl text-white">
                                            Intelligent Systems
                                        </h3>

                                        <p className="mt-3 text-xs leading-6 text-white/70">
                                            Use AI-driven technologies
                                            and data-based systems to
                                            support smarter infrastructure
                                            and industrial processes.
                                        </p>
                                    </div>

                                    <div className="bg-[#faf7f2] p-7">
                                        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#9B7A3F]">
                                            02 / Internet of Things
                                        </span>

                                        <Network className="mt-5 h-7 w-7 text-[#B89552]" />

                                        <h3 className="mt-4 font-serif text-2xl text-[#20235A]">
                                            Connected Infrastructure
                                        </h3>

                                        <p className="mt-3 text-xs leading-6 text-[#656B7A]">
                                            Connect devices and systems
                                            to collect information,
                                            monitor performance and
                                            improve operations.
                                        </p>
                                    </div>

                                    <div className="bg-[#faf7f2] p-7">
                                        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#9B7A3F]">
                                            03 / Renewable Energy
                                        </span>

                                        <Leaf className="mt-5 h-7 w-7 text-[#B89552]" />

                                        <h3 className="mt-4 font-serif text-xl text-[#20235A]">
                                            Sustainable Solutions
                                        </h3>

                                        <p className="mt-3 text-xs leading-6 text-[#656B7A]">
                                            Support the development
                                            of sustainable buildings,
                                            energy systems and
                                            resource-efficient solutions.
                                        </p>
                                    </div>

                                    <div className="bg-[#20235A] p-7">
                                        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#D2B87C]">
                                            04 / Automation
                                        </span>

                                        <Factory className="mt-5 h-7 w-7 text-[#D2B87C]" />

                                        <h3 className="mt-4 font-serif text-xl text-white">
                                            Automated Industries
                                        </h3>

                                        <p className="mt-3 text-xs leading-6 text-white/70">
                                            Apply robotics and automated
                                            technologies to improve
                                            manufacturing and
                                            industrial operations.
                                        </p>
                                    </div>

                                </div>

                                <p className="text-justify text-sm leading-[2] text-[#555D70] sm:text-[15px]">
                                    The students of NCERC, who opt for engineering studies, get acquainted with modern technology due to advanced laboratories, skilled teachers, research-based education, and industry-based education. The institute promotes innovation and technical competitions, workshops, seminars, industry visits, and project-based education, which ensures that graduates are prepared to solve engineering problems in the real world.
                                </p>

                                <p className="mt-5 text-justify text-sm leading-[2] text-[#555D70] sm:text-[15px]">
                                    Being among the <Link
                                        href={ncercCourseUrl}
                                        className="text-[#B89552] hover:underline font-medium"
                                    >
                                        best engineering colleges in Kerala,
                                    </Link>{" "}  NCERC provides undergraduate and postgraduate programs in engineering, which are in line with the requirements of the present-day industry. Students get an academic background that stimulates creativity, entrepreneurial skills, teamwork, and problem-solving.
                                    This institute also gives importance to practical learning and helps students connect classroom knowledge to industrial application. This well-balanced educational process is one of the main reasons why NCERC is considered to be a desirable institute for engineering students who are seeking quality education and career development.
                                </p>

                                {/* Learning advantage */}
                                <div className="border-l-[3px] border-[#B89552] bg-[#faf7f2] px-7 py-7 sm:px-9">

                                    <span className="text-[9px] font-bold uppercase tracking-[0.25em] text-[#9B7A3F]">
                                        The Learning Advantage
                                    </span>

                                    <p className="mt-4 font-serif text-xl text-left leading-[1.55] text-[#20235A] sm:text-2xl">
                                        Engineering education becomes
                                        more valuable when students
                                        can connect classroom knowledge
                                        with real-world applications.
                                    </p>

                                </div>

                                <p className="mt-8 text-justify text-sm leading-[2] text-[#555D70] sm:text-[15px]">
                                    In search of the  <Link
                                        href={ncercCourseUrl}
                                        className="text-[#B89552] hover:underline font-medium"
                                    >
                                        Best engineering college in Kerala,
                                    </Link>{" "} parents do not limit themselves only to good academic results. They expect the institute to provide holistic development of the students, professionalism and career guidance. NCERC keeps on building its reputation because it gives all this and more.
                                </p>

                            </section>

                            {/* =================================================
                                02 — WHY NCERC IS THE RIGHT CHOICE
                            ================================================= */}

                            <section
                                id="future-engineers"
                                className="mt-24 scroll-mt-8"
                            >

                                <div className="mb-6 flex items-center gap-4">
                                    <span className="font-serif text-5xl text-[#D2B87C]">
                                        02
                                    </span>
                                    <div className="h-px flex-1 bg-[#20235A]/10" />
                                </div>

                                <h2 className="font-serif text-3xl leading-[1.2] tracking-[-0.025em] text-[#20235A] sm:text-[42px]">
                                    Why NCERC is the Right Choice for Future Engineers
                                </h2>

                                <p className="mt-7 text-justify text-sm leading-[2] text-[#555D70] sm:text-[15px]">
                                    One of the critical aspects while choosing the appropriate engineering institute for the studies of the student is crucial in an academic career. Engineering education needs not just knowledge but the skills required for rapid adaptation to the fast-changing technology and industry trends.
                                    As one of the best institutions under Nehru Group of Institutions, NCERC has earned a reputation through its quality education, experienced faculty, infrastructure, labs, innovation centres, student clubs, and industry-based learning. The institute is AICTE-approved and affiliated to APJ Abdul Kalam Technological University (KTU).
                                </p>

                                <p className="mt-5 text-justify text-sm leading-[2] text-[#555D70] sm:text-[15px]">
                                    The college provides various highly demanded engineering courses, such as Computer Science and Engineering, Artificial Intelligence and Machine Learning, Civil Engineering, Mechanical Engineering, Electrical and Electronics Engineering, Electronics and Communication Engineering, Mechatronics Engineering, Aeronautical Engineering, Agricultural Engineering, and many other post-graduate engineering courses. This broad range of courses helps students build their careers around the latest technology trends. <br />
                                    NCERC assists students with placements, aptitude training, soft skills development, internships, industry interaction, technical symposiums, hackathons, entrepreneurship programs, and research work.
                                </p>
                                <p className="mt-5 text-justify text-sm leading-[2] text-[#555D70] sm:text-[15px]">
                                    Planning to join an  <Link
                                        href={ncercCourseUrl}
                                        className="text-[#B89552] hover:underline font-medium"
                                    >
                                        engineering college in Thrissur
                                    </Link>{" "}  usually think about the quality of education, infrastructural facilities, placement chances, faculty experience, and practical experience. NCERC scores well in all of the above aspects; hence, NCERC is regarded as one of the <Link
                                        href={ncercCourseUrl}
                                        className="text-[#B89552] hover:underline font-medium"
                                    >
                                        Top B.Tech Colleges in Kerala.
                                    </Link>{" "}
                                    In the coming years, as industries will increasingly embrace smart technology, students who have futuristic skills will be presented with more job opportunities in different fields like construction, IT, manufacturing, renewable energy, automation, transportation, healthcare, and smart city building.
                                </p>
                                <p className="mt-5 text-justify text-sm leading-[2] text-[#555D70] sm:text-[15px]">
                                    When planning for your future in engineering, joining NCERC is an indication that you are on the path to success. Ranked amongst the <Link
                                        href={ncercCourseUrl}
                                        className="text-[#B89552] hover:underline font-medium"
                                    >
                                        Best colleges for engineering in Kerala,
                                    </Link>{" "}  NCERC equips students with skills that prepare them to be future-ready engineers who can contribute towards the developing smart infrastructure of India. With NCERC as your platform, you have the chance to actualise any dream related to intelligent transportation systems, smart infrastructure, artificial intelligence systems, entrepreneurship, and more. When looking for one of the <Link
                                        href={ncercCourseUrl}
                                        className="text-[#B89552] hover:underline font-medium"
                                    >
                                        best engineering colleges in Thrissur
                                    </Link>{" "}  for students and parents alike, NCERC comes out as the perfect choice.
                                </p>

                                {/* Institutional strengths */}
                                <div className="my-10 grid gap-4 sm:grid-cols-2">

                                    <div className="border border-[#20235A]/10 bg-white p-7">
                                        <GraduationCap className="h-7 w-7 text-[#B89552]" />

                                        <h3 className="mt-5 font-serif text-xl text-[#20235A]">
                                            Academic Excellence
                                        </h3>

                                        <p className="mt-3 text-xs leading-6 text-[#777D8C]">
                                            Develop engineering knowledge
                                            through structured academic
                                            programmes and faculty guidance.
                                        </p>
                                    </div>

                                    <div className="border border-[#20235A]/10 bg-white p-7">
                                        <Building2 className="h-7 w-7 text-[#B89552]" />

                                        <h3 className="mt-5 font-serif text-xl text-[#20235A]">
                                            Campus Infrastructure
                                        </h3>

                                        <p className="mt-3 text-xs leading-6 text-[#777D8C]">
                                            Learn in an academic environment
                                            supported by infrastructure,
                                            laboratories and innovation spaces.
                                        </p>
                                    </div>

                                    <div className="border border-[#20235A]/10 bg-white p-7">
                                        <Lightbulb className="h-7 w-7 text-[#B89552]" />

                                        <h3 className="mt-5 font-serif text-xl text-[#20235A]">
                                            Innovation & Research
                                        </h3>

                                        <p className="mt-3 text-xs leading-6 text-[#777D8C]">
                                            Explore technical projects,
                                            research activities and
                                            opportunities to develop
                                            new ideas.
                                        </p>
                                    </div>

                                    <div className="border border-[#20235A]/10 bg-white p-7">
                                        <Users className="h-7 w-7 text-[#B89552]" />

                                        <h3 className="mt-5 font-serif text-xl text-[#20235A]">
                                            Student Development
                                        </h3>

                                        <p className="mt-3 text-xs leading-6 text-[#777D8C]">
                                            Participate in student clubs,
                                            technical activities and
                                            collaborative learning
                                            experiences.
                                        </p>
                                    </div>

                                </div>











                            </section>




                            {/* =================================================
                                FINAL ARTICLE CTA
                            ================================================= */}

                            <section className="relative isolate mt-24 overflow-hidden bg-[#20235A] p-8 sm:p-12">

                                <div className="pointer-events-none absolute -right-16 -top-16 -z-10 h-64 w-64 rounded-full border border-white/10" />
                                <div className="pointer-events-none absolute -right-8 -top-8 -z-10 h-48 w-48 rounded-full border border-[#D2B87C]/20" />

                                <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#D2B87C]">
                                    Engineering Admissions 2026
                                </span>

                                <h2 className="mt-5 max-w-[650px] font-serif text-3xl leading-tight text-white sm:text-4xl">
                                    Your journey towards building the future starts here.
                                </h2>

                                <p className="mt-5 max-w-[600px] text-sm leading-7 text-white/65">
                                    Discover engineering programmes,
                                    academic opportunities and
                                    practical learning experiences
                                    at Nehru College of Engineering
                                    and Research Centre.
                                </p>

                                <Link
                                    href="/"
                                    className="group mt-8 inline-flex min-h-12 w-full items-center justify-center gap-4 bg-[#D2B87C] px-7 py-3 text-[10px] font-bold uppercase tracking-[0.18em] text-[#20235A] transition-all duration-300 hover:bg-white sm:w-fit"
                                >
                                    Explore NCERC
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
