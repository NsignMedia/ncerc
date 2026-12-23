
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
    BrainCircuit,
    Bot,
    Network,
    ShieldCheck,
    Database,
    FlaskConical,
} from "lucide-react";

import SiteHeader from "@/components/header/SiteHeader";
import FooterSection from "@/components/home/FooterSection";
import { asset } from "@/lib/asset";

/* =========================================================
   SEO METADATA
========================================================= */

export const metadata: Metadata = {
    title:
        "Best Engineering Colleges in Thrissur | Top Engineering Colleges in Kerala",
    description:
        "Explore how NCERC's industry-integrated engineering programs help students master emerging technologies and build successful engineering careers.",
    keywords: [
        "best engineering colleges in Thrissur",
        "best engineering colleges in Kerala",
        "Best engineering college in Kerala",
        "Top engineering colleges in Kerala",
        "engineering college in thrissur",
        "Top B.Tech Colleges in Kerala",
        "Best colleges for engineering in Kerala",
        "Engineering college in Kerala",
    ],
};

/* =========================================================
   ARTICLE LINKS
========================================================= */

const collegeUrl = "https://ncerc.ac.in/";

/* =========================================================
   ARTICLE NAVIGATION
========================================================= */

const articleSections = [
    {
        id: "emerging-technology",
        number: "01",
        title: "Learning Within Industry",
    },
    {
        id: "successful-careers",
        number: "02",
        title: "Building Successful Engineering Careers",
    },
];

/* =========================================================
   PAGE
========================================================= */

export default function BlogpageFive() {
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
                                    Engineering Education
                                </span>

                                <span className="text-[10px] uppercase tracking-[0.18em] text-white/60">
                                    Industry · Technology · Careers
                                </span>
                            </div>

                            {/* Intro line */}
                            <p className="mb-5 font-serif text-lg italic text-[#D2B87C] sm:text-xl">
                                Beyond theory. Towards a future-ready career.
                            </p>

                            {/* Main heading */}
                            <h1 className="font-serif text-[clamp(2.7rem,5.2vw,5.2rem)] font-medium leading-[1.04] tracking-[-0.045em] text-white">
                                Engineering
                                <span className="block text-[#E3C98F]">
                                    Beyond
                                </span>
                                the Classroom
                            </h1>

                            <h2 className="mt-5 max-w-[650px] font-serif text-[clamp(1.4rem,2.5vw,2.4rem)] leading-[1.2] tracking-[-0.025em] text-white/90">
                                How Industry-Integrated Programs Build Successful Engineering Careers
                            </h2>

                            {/* Description */}
                            <p className="mt-7 max-w-[570px] text-sm leading-8 text-white/70 sm:text-base">
                                Discover how industry-connected learning
                                helps students explore emerging technologies,
                                develop practical skills and prepare for
                                the changing demands of modern industries.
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
                                    Your guide to industry-integrated education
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
                                        backgroundImage: `url(${asset("/images/blogs/1412202603.webp")})`,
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
                                        Learn · Explore · Innovate
                                    </span>

                                    <p className="mt-3 max-w-[350px] font-serif text-2xl leading-snug text-white sm:text-3xl">
                                        Preparing engineers for a world of possibilities.
                                    </p>

                                    <div className="mt-5 h-px w-16 bg-[#D2B87C]" />
                                </div>
                            </div>

                            {/* Floating edition number */}
                            <div className="absolute -bottom-5 -right-3 z-10 flex h-[88px] w-[88px] flex-col items-center justify-center border border-[#D2B87C]/50 bg-[#D2B87C] text-[#20235A] shadow-xl sm:-right-6 sm:h-[105px] sm:w-[105px]">

                                <span className="font-serif text-3xl leading-none sm:text-4xl">
                                    05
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
                            How Industry-Integrated Engineering Programs Shape Future Careers
                        </h2>

                        <p className="mt-8 max-w-[800px] text-justify text-sm leading-[2] text-[#555D70] sm:text-[15px]">
                            The current technology environment is evolving rapidly, and hence, students studying engineering need much more than just knowledge of theory to be successful. Companies are on the lookout for candidates who have practical skills as well as knowledge of new-age technologies such as Artificial Intelligence, Machine Learning, Automation, Robotics, Internet of Things, Cybersecurity, and Data Analytics. Such demands have made industry-linked engineering courses among the most powerful tools for developing promising careers.
                        </p>

                        <p className="mt-5 max-w-[800px] text-justify text-sm leading-[2] text-[#555D70] sm:text-[15px]">
                            As far as the <Link
                                href={collegeUrl}
                                className="text-[#B89552] hover:underline font-medium"
                            >
                                Engineering colleges in Thrissur
                            </Link>{" "}  are concerned, Nehru College of Engineering and Research Centre stands out as one of the finest organisations offering industry-oriented education. Being an autonomous college affiliated with the APJ Abdul Kalam Technological University (KTU), Nehru College of Engineering and Research Centre provides industry-oriented education to ensure students are well prepared for their future careers as engineers. It is NAAC 'A' Accredited and NBA Accredited.
                        </p>

                        {/* Intro highlight */}
                        <div className="mt-9 border-l-[3px] border-[#B89552] bg-white px-7 py-7 sm:px-9">
                            <p className="font-serif text-xl text-left italic leading-[1.55] text-[#20235A] sm:text-2xl">
                                "The future of engineering belongs to
                                those who can turn technical knowledge
                                into practical solutions."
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
                                        Industry-Integrated Engineering Education
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <Cpu className="mt-1 h-5 w-5 shrink-0 text-[#B89552]" />
                                <div>
                                    <p className="text-xs font-semibold text-[#20235A]">
                                        Focus
                                    </p>
                                    <p className="mt-1 text-xs leading-6 text-[#777D8C]">
                                        Emerging Technologies and Practical Skills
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
                                        Nehru College of Engineering and Research Centre
                                    </p>
                                </div>
                            </div>

                        </div>

                        <div className="mt-8 border-t border-[#20235A]/10 pt-6">
                            <p className="font-serif text-lg italic text-left leading-relaxed text-[#20235A]">
                                "Learn the technology. Experience the
                                industry. Build your future."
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
                                Planning Your Engineering Career?
                            </p>

                            <p className="mt-3 text-xs text-left leading-6 text-[#777D8C]">
                                Explore the academic programmes at
                                Nehru College of Engineering and
                                Research Centre.
                            </p>

                            <Link
                                href={collegeUrl}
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
                                01 — LEARNING WITHIN INDUSTRY
                            ================================================= */}

                            <section
                                id="emerging-technology"
                                className="scroll-mt-8"
                            >

                                <div className="mb-6 flex items-center gap-4">
                                    <span className="font-serif text-5xl text-[#D2B87C]">
                                        01
                                    </span>
                                    <div className="h-px flex-1 bg-[#20235A]/10" />
                                </div>

                                <h2 className="font-serif text-3xl leading-[1.2] tracking-[-0.025em] text-[#20235A] sm:text-[42px]">
                                    Learning Within Industry: Equipping Students with Skills in Emerging Technology
                                </h2>

                                <p className="mt-7 text-justify text-sm leading-[2] text-[#555D70] sm:text-[15px]">
                                    The current revolution happening within the engineering industry is caused by the introduction of digital technology. The present need in the industry is for engineers who can solve real-life problems using technology and engineering solutions. The integration of engineering and industry will equip students with the skills needed to achieve the employers’ goals through industrial experience.
                                </p>

                                <p className="mt-5 text-justify text-sm leading-[2] text-[#555D70] sm:text-[15px]">
                                    Students enrolled at NCERC have the advantage of gaining exposure to advanced learning methods through industry-based programs and advanced engineering fields. NCERC provides programs in B.Tech in Computer Science and Engineering, Artificial Intelligence & Machine Learning, Mechatronics Engineering, Electronics and Communication Engineering, Electrical & Computer Engineering, and Mechanical Engineering (Industry Integrated).
                                </p>

                                {/* Emerging technology feature cards */}
                                <div className="my-10 grid gap-4 sm:grid-cols-2">

                                    {/* AI and ML */}
                                    <div className="border border-[#20235A]/10 bg-white p-7">
                                        <BrainCircuit className="h-7 w-7 text-[#B89552]" />

                                        <h3 className="mt-5 font-serif text-xl text-[#20235A]">
                                            Artificial Intelligence and Machine Learning
                                        </h3>

                                        <p className="mt-3 text-xs leading-6 text-[#777D8C]">
                                            Explore intelligent systems,
                                            data-driven technologies
                                            and machine learning
                                            applications.
                                        </p>
                                    </div>

                                    {/* Automation and Robotics */}
                                    <div className="border border-[#20235A]/10 bg-white p-7">
                                        <Bot className="h-7 w-7 text-[#B89552]" />

                                        <h3 className="mt-5 font-serif text-xl text-[#20235A]">
                                            Automation and Robotics
                                        </h3>

                                        <p className="mt-3 text-xs leading-6 text-[#777D8C]">
                                            Understand automated processes,
                                            robotic systems and their
                                            growing industrial applications.
                                        </p>
                                    </div>

                                    {/* IoT */}
                                    <div className="border border-[#20235A]/10 bg-white p-7">
                                        <Network className="h-7 w-7 text-[#B89552]" />

                                        <h3 className="mt-5 font-serif text-xl text-[#20235A]">
                                            Internet of Things
                                        </h3>

                                        <p className="mt-3 text-xs leading-6 text-[#777D8C]">
                                            Discover connected devices
                                            and how communication between
                                            systems supports modern
                                            engineering solutions.
                                        </p>
                                    </div>

                                    {/* Cybersecurity */}
                                    <div className="border border-[#20235A]/10 bg-white p-7">
                                        <ShieldCheck className="h-7 w-7 text-[#B89552]" />

                                        <h3 className="mt-5 font-serif text-xl text-[#20235A]">
                                            Cybersecurity
                                        </h3>

                                        <p className="mt-3 text-xs leading-6 text-[#777D8C]">
                                            Understand the importance
                                            of protecting digital systems,
                                            networks and information.
                                        </p>
                                    </div>

                                    {/* Data analytics */}
                                    <div className="border border-[#20235A]/10 bg-white p-7 sm:col-span-2">
                                        <Database className="h-7 w-7 text-[#B89552]" />

                                        <h3 className="mt-5 font-serif text-xl text-[#20235A]">
                                            Data Analytics
                                        </h3>

                                        <p className="mt-3 max-w-[650px] text-xs leading-6 text-[#777D8C]">
                                            Explore how data can be
                                            interpreted and used to
                                            understand problems, support
                                            decisions and improve
                                            engineering processes.
                                        </p>
                                    </div>

                                </div>

                                {/* Programme offerings */}
                                <div className="relative isolate overflow-hidden bg-[#20235A] p-8 sm:p-10">

                                    <div className="pointer-events-none absolute -right-10 -top-10 -z-10 h-48 w-48 rounded-full border border-white/10" />
                                    <div className="pointer-events-none absolute -right-5 -top-5 -z-10 h-32 w-32 rounded-full border border-[#D2B87C]/20" />

                                    <span className="text-[9px] font-bold uppercase tracking-[0.25em] text-[#D2B87C]">
                                        NCERC Academic Programmes
                                    </span>

                                    <h3 className="mt-5 max-w-[550px] font-serif text-2xl leading-snug text-white sm:text-3xl">
                                        Engineering programmes designed
                                        around evolving technologies.
                                    </h3>

                                    <p className="mt-4 max-w-[550px] text-sm leading-7 text-white/65">
                                        NCERC offers programmes across
                                        multiple engineering disciplines,
                                        allowing students to pursue
                                        areas aligned with their interests
                                        and career aspirations.
                                    </p>

                                    <div className="mt-7 grid gap-3 sm:grid-cols-2">

                                        {[
                                            "Computer Science and Engineering",
                                            "Artificial Intelligence and Machine Learning",
                                            "Mechatronics Engineering",
                                            "Electronics and Communication Engineering",
                                            "Electrical and Computer Engineering",
                                            "Mechanical Engineering (Industry Integrated)",
                                        ].map((programme) => (
                                            <div
                                                key={programme}
                                                className="flex items-start gap-3 border border-white/15 bg-white/[0.04] px-4 py-4"
                                            >
                                                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#D2B87C]" />

                                                <span className="text-xs leading-6 text-white/85">
                                                    {programme}
                                                </span>
                                            </div>
                                        ))}

                                    </div>

                                    <Link
                                        href={collegeUrl}
                                        className="group mt-7 inline-flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.16em] text-[#D2B87C] transition-colors hover:text-white"
                                    >
                                        Explore NCERC
                                        <ArrowUpRight
                                            size={14}
                                            className="transition-transform group-hover:translate-x-1"
                                        />
                                    </Link>
                                </div>

                                <div className="mt-8 border-l-[3px] border-[#B89552] bg-[#faf7f2] px-7 py-7 sm:px-9">

                                    <span className="text-[9px] font-bold uppercase tracking-[0.25em] text-[#9B7A3F]">
                                        The Learning Advantage
                                    </span>

                                    <p className="mt-4 font-serif text-xl text-left leading-[1.55] text-[#20235A] sm:text-2xl">
                                        Industry-connected education
                                        helps students understand not
                                        just how technology works,
                                        but how it can be applied
                                        to real-world challenges.
                                    </p>
                                </div>

                            </section>

                            {/* =================================================
                                02 — BUILDING SUCCESSFUL ENGINEERING CAREERS
                            ================================================= */}

                            <section
                                id="successful-careers"
                                className="mt-24 scroll-mt-8"
                            >

                                <div className="mb-6 flex items-center gap-4">
                                    <span className="font-serif text-5xl text-[#D2B87C]">
                                        02
                                    </span>
                                    <div className="h-px flex-1 bg-[#20235A]/10" />
                                </div>

                                <h2 className="font-serif text-3xl leading-[1.2] tracking-[-0.025em] text-[#20235A] sm:text-[42px]">
                                    Building Successful Engineering Careers Through Practical Exposure
                                </h2>

                                <p className="mt-7 text-justify text-sm leading-[2] text-[#555D70] sm:text-[15px]">
                                    An engineering career requires much more than academic success. Communication skills, teamwork, leadership, research, and practical work are some of the other factors required for an effective engineering career. In such cases, industry-integrated programs prove to be of great help. The NCERC focuses on both skills and academics. As its curriculum is completely autonomous, it enables the institute to keep its content up to date as per the changing trends in the industry. The students get exposure to modern laboratories, research centres, an innovative learning environment, entrepreneurship, and industrial mentorship.
                                </p>

                                <p className="mt-5 text-justify text-sm leading-[2] text-[#555D70] sm:text-[15px]">
                                    The fact that this institution is well-known for its emphasis on internships, placements, industrial projects, and career-focused education has certainly contributed to its rising status amongst the <Link
                                        href={collegeUrl}
                                        className="text-[#B89552] hover:underline font-medium"
                                    >
                                        Best engineering colleges in Kerala.
                                    </Link>{" "}  The institute ensures the success of its students through collaboration with industries and helping them find good employment within these industries. Prospective students searching for an <Link
                                        href={collegeUrl}
                                        className="text-[#B89552] hover:underline font-medium"
                                    >
                                        engineering college in Thrissur
                                    </Link>{" "}   are definitely looking for one that offers not only quality education but also practical experience. This is what NCERC offers, offering an educational atmosphere to its students where they can learn about new technologies and also pick up skills necessary for various industries.
                                </p>

                                {/* Career development cards */}
                                <div className="my-10 grid gap-4 sm:grid-cols-2">

                                    <div className="border border-[#20235A]/10 bg-white p-7">
                                        <FlaskConical className="h-7 w-7 text-[#B89552]" />

                                        <h3 className="mt-5 font-serif text-xl text-[#20235A]">
                                            Modern Laboratories
                                        </h3>

                                        <p className="mt-3 text-xs leading-6 text-[#777D8C]">
                                            Develop practical understanding
                                            through laboratory learning
                                            and exposure to engineering
                                            facilities.
                                        </p>
                                    </div>

                                    <div className="border border-[#20235A]/10 bg-white p-7">
                                        <Lightbulb className="h-7 w-7 text-[#B89552]" />

                                        <h3 className="mt-5 font-serif text-xl text-[#20235A]">
                                            Research and Innovation
                                        </h3>

                                        <p className="mt-3 text-xs leading-6 text-[#777D8C]">
                                            Explore research, creativity
                                            and innovative approaches
                                            to engineering challenges.
                                        </p>
                                    </div>

                                    <div className="border border-[#20235A]/10 bg-white p-7">
                                        <Users className="h-7 w-7 text-[#B89552]" />

                                        <h3 className="mt-5 font-serif text-xl text-[#20235A]">
                                            Teamwork and Leadership
                                        </h3>

                                        <p className="mt-3 text-xs leading-6 text-[#777D8C]">
                                            Strengthen communication,
                                            collaboration and leadership
                                            abilities for professional
                                            environments.
                                        </p>
                                    </div>

                                    <div className="border border-[#20235A]/10 bg-white p-7">
                                        <BriefcaseBusiness className="h-7 w-7 text-[#B89552]" />

                                        <h3 className="mt-5 font-serif text-xl text-[#20235A]">
                                            Industrial Mentorship
                                        </h3>

                                        <p className="mt-3 text-xs leading-6 text-[#777D8C]">
                                            Gain an understanding of
                                            professional expectations
                                            and industry practices.
                                        </p>
                                    </div>

                                </div>

                                <p className="mt-5 text-justify text-sm leading-[2] text-[#555D70] sm:text-[15px]">
                                    Being one of the  <Link
                                        href={collegeUrl}
                                        className="text-[#B89552] hover:underline font-medium"
                                    >
                                        {" "}Top Engineering colleges in Kerala,
                                    </Link>  NCERC has always prepared future engineers in their engineering colleges using an industry-connected education process, modern infrastructure, expert teachers, and vocational education programs. This has earned the institute immense popularity among aspiring engineering students who wish to pursue their engineering career at a college in Kerala.
                                </p>

                                <p className="mt-5 text-justify text-sm leading-[2] text-[#555D70] sm:text-[15px]">
                                    Aspiring engineers looking for the
                                    <Link
                                        href={collegeUrl}
                                        className="text-[#B89552] hover:underline font-medium"
                                    >
                                        {" "}engineering colleges in Kerala
                                    </Link>  or the  <Link
                                        href={collegeUrl}
                                        className="text-[#B89552] hover:underline font-medium"
                                    >
                                        {" "}Best colleges for engineering in Kerala
                                    </Link> will find no better place than NCERC, where they can learn the latest engineering technologies and develop an excellent engineering career by receiving industry exposure.
                                </p>

                                {/* Career pathway panel */}
                                <div className="my-10 grid gap-0 border border-[#20235A]/10 sm:grid-cols-2">

                                    <div className="bg-[#20235A] p-7">

                                        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#D2B87C]">
                                            01 / Learning
                                        </span>

                                        <BookOpen className="mt-5 h-7 w-7 text-[#D2B87C]" />

                                        <h3 className="mt-4 font-serif text-2xl text-white">
                                            Academic Development
                                        </h3>

                                        <p className="mt-3 text-xs leading-6 text-white/70">
                                            Build strong engineering
                                            fundamentals through
                                            structured academic
                                            programmes and learning.
                                        </p>
                                    </div>

                                    <div className="bg-[#faf7f2] p-7">

                                        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#9B7A3F]">
                                            02 / Application
                                        </span>

                                        <Target className="mt-5 h-7 w-7 text-[#B89552]" />

                                        <h3 className="mt-4 font-serif text-2xl text-[#20235A]">
                                            Practical Development
                                        </h3>

                                        <p className="mt-3 text-xs leading-6 text-[#656B7A]">
                                            Apply knowledge through
                                            projects, internships,
                                            research and practical
                                            engineering activities.
                                        </p>
                                    </div>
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
                                    Prepare for Tomorrow's Engineering Opportunities
                                </h2>

                                <p className="mt-7 text-justify text-sm leading-[2] text-[#555D70] sm:text-[15px]">
                                    Industry-integrated engineering
                                    education plays an important role
                                    in preparing students for a
                                    technology-driven world. By
                                    combining academic knowledge
                                    with exposure to emerging
                                    technologies, practical learning
                                    and industry interaction, students
                                    can develop a stronger understanding
                                    of the engineering profession.
                                </p>

                                <p className="mt-5 text-justify text-sm leading-[2] text-[#555D70] sm:text-[15px]">
                                    Nehru College of Engineering and
                                    Research Centre continues to
                                    emphasise industry-connected
                                    education through its engineering
                                    programmes, infrastructure,
                                    faculty guidance and career-focused
                                    learning environment. For aspiring
                                    engineers seeking an institution
                                    that values both academic learning
                                    and practical exposure, NCERC
                                    offers an opportunity to explore
                                    and develop their engineering
                                    aspirations.
                                </p>

                                {/* Final editorial quote */}
                                <div className="mt-10 border-l-[3px] border-[#B89552] bg-[#faf7f2] px-7 py-8 sm:px-9">

                                    <p className="font-serif text-xl italic leading-[1.55] text-[#20235A] sm:text-2xl">
                                        "Learn beyond the classroom.
                                        Experience the industry.
                                        Build a successful engineering career."
                                    </p>

                                    <div className="mt-6 h-px w-16 bg-[#B89552]" />

                                    <span className="mt-4 block text-[9px] font-bold uppercase tracking-[0.2em] text-[#9B7A3F]">
                                        NCERC Journal
                                    </span>
                                </div>

                                {/* Final CTA */}
                                <div className="mt-10 flex flex-col items-start justify-between gap-6 border border-[#20235A]/10 bg-white p-7 sm:flex-row sm:items-center sm:p-9">

                                    <div>
                                        <span className="text-[9px] font-bold uppercase tracking-[0.22em] text-[#9B7A3F]">
                                            Discover NCERC
                                        </span>

                                        <h3 className="mt-3 font-serif text-2xl text-[#20235A]">
                                            Explore your engineering future.
                                        </h3>

                                        <p className="mt-2 text-xs leading-6 text-[#777D8C]">
                                            Learn more about the programmes
                                            and opportunities at NCERC.
                                        </p>
                                    </div>

                                    <Link
                                        href={collegeUrl}
                                        className="group inline-flex min-h-12 w-full shrink-0 items-center justify-center gap-3 bg-[#20235A] px-6 py-3 text-[10px] font-bold uppercase tracking-[0.16em] text-white transition-all hover:bg-[#B89552] hover:text-[#20235A] sm:w-fit"
                                    >
                                        Visit NCERC
                                        <ArrowUpRight
                                            size={15}
                                            className="transition-transform group-hover:translate-x-1"
                                        />
                                    </Link>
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


