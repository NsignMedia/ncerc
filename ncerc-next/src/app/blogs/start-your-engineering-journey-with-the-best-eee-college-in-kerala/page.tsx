
import type { Metadata } from "next";
import Link from "next/link";
import {
    ArrowRight,
    ArrowUpRight,
    BookOpen,
    CalendarDays,
    GraduationCap,
    BriefcaseBusiness,
    Zap,
    Lightbulb,
    Users,
    CheckCircle2,
    Cpu,
    Microscope,
    Settings,
    CircuitBoard,
} from "lucide-react";

import SiteHeader from "@/components/header/SiteHeader";
import FooterSection from "@/components/home/FooterSection";
import { asset } from "@/lib/asset";

/* =========================================================
   SEO METADATA
========================================================= */

export const metadata: Metadata = {
    title:
        "Best EEE Colleges in Kerala | Electrical & Electronics Engineering Colleges in Kerala",
    description:
        "Join NCERC, one of the best EEE colleges in Kerala with modern labs, expert faculty, industry-focused training, and strong placements.",
    keywords: [
        "Best EEE college in Kerala",
        "Electrical and Electronics Engineering College in Kerala",
        "Best electrical engineering colleges in Kerala",
        "Top EEE colleges in Kerala",
        "Top EEE colleges in Thrissur",
        "Top EEE colleges in Palakkad",
        "Best EEE colleges in Thrissur",
        "Best EEE colleges in Palakkad",
    ],
};

/* =========================================================
   ARTICLE NAVIGATION
========================================================= */

const articleSections = [
    {
        id: "start-your-engineering-journey",
        number: "01",
        title: "NCERC is Considered One of the Best EEE Colleges in Kerala",
    },
  
];

const eeeCourseUrl = "/electrical-and-computer-engineering";

/* =========================================================
   REUSABLE FEATURE CARD
========================================================= */

function FeatureCard({
    icon: Icon,
    number,
    title,
    description,
}: {
    icon: React.ElementType;
    number: string;
    title: string;
    description: string;
}) {
    return (
        <div className="group border border-[#20235A]/10 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#D2B87C] hover:shadow-[0_15px_35px_rgba(32,35,90,0.07)] sm:p-7">
            <div className="mb-7 flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center bg-[#20235A] text-[#D2B87C] transition-colors duration-300 group-hover:bg-[#D2B87C] group-hover:text-[#20235A]">
                    <Icon size={19} strokeWidth={1.6} />
                </div>

                <span className="font-serif text-sm text-[#B89552]">
                    {number}
                </span>
            </div>

            <h3 className="font-serif text-xl text-[#20235A]">
                {title}
            </h3>

            <p className="mt-3 text-xs leading-7 text-[#777D8C]">
                {description}
            </p>
        </div>
    );
}

/* =========================================================
   PAGE
========================================================= */

export default function BlogpageSeven() {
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
                            Engineering · Energy · Innovation
                        </span>
                    </div>

                    {/* Main split layout */}
                    <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 xl:gap-20">

                        {/* LEFT: Content */}
                        <div className="relative z-10 max-w-[760px]">

                            {/* Category */}
                            <div className="mb-8 flex flex-wrap items-center gap-3">
                                <span className="rounded-full border border-[#D2B87C]/50 bg-[#D2B87C]/10 px-4 py-2 text-[9px] font-semibold uppercase tracking-[0.22em] text-[#E4CA91]">
                                    Electrical & Electronics Engineering
                                </span>

                                <span className="text-[10px] uppercase tracking-[0.18em] text-white/60">
                                    Energy · Technology · Careers
                                </span>
                            </div>

                            {/* Intro line */}
                            <p className="mb-5 font-serif text-lg italic text-[#D2B87C] sm:text-xl">
                                Powering ideas. Engineering a better tomorrow.
                            </p>

                            {/* Main heading */}
                            <h1 className="font-serif text-[clamp(2.7rem,5.2vw,5.2rem)] font-medium leading-[1.04] tracking-[-0.045em] text-white">
                                Start Your
                                <span className="block text-[#E3C98F]">
                                    Engineering Journey
                                </span>
                            </h1>

                            <h2 className="mt-5 max-w-[650px] font-serif text-[clamp(1.45rem,2.5vw,2.5rem)] leading-[1.2] tracking-[-0.025em] text-white/90">
                                Discover One of the Best EEE Colleges in Kerala
                            </h2>

                            {/* Description */}
                            <p className="mt-7 max-w-[570px] text-sm leading-8 text-white/70 sm:text-base">
                                Explore Electrical and Electronics Engineering
                                at NCERC, with practical learning, modern
                                infrastructure, technical activities and
                                industry-oriented training.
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
                                    Your guide to engineering education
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
                                    Undergraduate Engineering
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
                                        backgroundImage: `url(${asset("/images/blogs/1512202603.webp")})`,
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
                                        Design · Develop · Deliver
                                    </span>

                                    <p className="mt-3 max-w-[350px] text-left font-serif text-2xl leading-snug text-white sm:text-3xl">
                                        Building the technologies that power our world.
                                    </p>

                                    <div className="mt-5 h-px w-16 bg-[#D2B87C]" />
                                </div>
                            </div>

                            {/* Floating edition number */}
                            <div className="absolute -bottom-5 -right-3 z-10 flex h-[88px] w-[88px] flex-col items-center justify-center border border-[#D2B87C]/50 bg-[#D2B87C] text-[#20235A] shadow-xl sm:-right-6 sm:h-[105px] sm:w-[105px]">
                                <span className="font-serif text-3xl leading-none sm:text-4xl">
                                    10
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
                            Knowledge · Energy · Technology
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
                            Start Your Engineering Journey with the{" "}
                            <span className="italic text-[#A4864A]">
                                Best EEE College in Kerala
                            </span>
                        </h2>

                        <p className="mt-8 max-w-[800px] text-justify text-sm leading-[2] text-[#555D70] sm:text-[15px]">
                            The selection of an engineering college can be considered to be one of the most crucial decisions that one can make in their academic life. As there is an increasing demand for professionals in fields like automation, renewable energy, robotics, electronics, and power systems, it becomes very essential to choose the right <Link
                                href={eeeCourseUrl}
                                className="text-[#B89552] hover:underline font-medium"
                            >
                                Electrical and Electronics Engineering College in Kerala
                            </Link>{" "}  that would help in shaping the career of a professional in the best possible way.
                        </p>

                        <p className="mt-5 max-w-[800px] text-justify text-sm leading-[2] text-[#555D70] sm:text-[15px]">
                            In case one is searching for a college that offers excellence in academics, practical knowledge, industry exposure, and career-oriented training, then Nehru College of Engineering & Research Centre (NCERC) can be considered as one of the <Link
                                href={eeeCourseUrl}
                                className="text-[#B89552] hover:underline font-medium"
                            >
                                best engineering college in Kerala.
                            </Link>{" "}
                        </p>

                        <p className="mt-5 max-w-[800px] text-justify text-sm leading-[2] text-[#555D70] sm:text-[15px]">
                            Offering quality technical education along with creating career opportunities for the students in the international market, NCERC is considered one of the <Link
                                href={eeeCourseUrl}
                                className="text-[#B89552] hover:underline font-medium"
                            >
                                Top EEE colleges in Kerala.
                            </Link>{" "}
                        </p>

                        {/* Intro highlight */}
                        <div className="mt-9 border-l-[3px] border-[#B89552] bg-white px-7 py-7 sm:px-9">
                            <p className="text-left font-serif text-xl italic leading-[1.55] text-[#20235A] sm:text-2xl">
                                &quot;Engineering education becomes
                                meaningful when strong fundamentals meet
                                practical experience, curiosity and the
                                confidence to innovate.&quot;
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
                                        Electrical & Electronics Engineering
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
                                        Practical Learning, Infrastructure and Industry Exposure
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
                                        Electrical and Electronics Engineering
                                    </p>
                                </div>
                            </div>

                        </div>

                        <div className="mt-8 border-t border-[#20235A]/10 pt-6">
                            <p className="text-left font-serif text-lg italic leading-relaxed text-[#20235A]">
                                &quot;Learn today. Innovate tomorrow.
                                Power the future.&quot;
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
                                Planning Your Engineering Journey?
                            </p>

                            <p className="mt-3 text-left text-xs leading-6 text-[#777D8C]">
                                Explore the Electrical and Electronics
                                Engineering programme at Nehru College
                                of Engineering and Research Centre.
                            </p>

                            <Link
                                href={eeeCourseUrl}
                                className="mt-5 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.15em] text-[#9B7A3F] hover:text-[#20235A]"
                            >
                                Explore EEE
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
                                01 — START YOUR ENGINEERING JOURNEY
                            ================================================= */}

                            <section
                                id="start-your-engineering-journey"
                                className="scroll-mt-8"
                            >

                                <div className="mb-6 flex items-center gap-4">
                                    <span className="font-serif text-5xl text-[#D2B87C]">
                                        01
                                    </span>
                                    <div className="h-px flex-1 bg-[#20235A]/10" />
                                </div>

                                <h2 className="font-serif text-3xl leading-[1.2] tracking-[-0.025em] text-[#20235A] sm:text-[42px]">
                                    Why NCERC is Considered One of the Best EEE Colleges in Kerala
                                </h2>

                                <p className="mt-7 text-justify text-sm leading-[2] text-[#555D70] sm:text-[15px]">
                                    The Department of Electrical and Electronics Engineering at NCERC is intended to assist the students in obtaining theoretical knowledge and practical skills in the industry. Advanced laboratories, competent faculties, research facilities, industry visits, workshops, seminars, and technical events make students ready to face all engineering challenges in life. Being one of the  <Link
                                        href={eeeCourseUrl}
                                        className="text-[#B89552] hover:underline font-medium"
                                    >
                                        Best EEE colleges in Kerala,
                                    </Link>{" "}  NCERC concentrates on preparing the engineers of tomorrow who will be able to cope with the ever-evolving technologies. Technical festivals, projects, and exhibitions play an important role in enhancing the creative and analytical skills of the students.
                                </p>

                                <p className="mt-5 text-justify text-sm leading-[2] text-[#555D70] sm:text-[15px]">
                                    Moreover, NCERC provides outstanding career counselling and training programmes, which will assist the students in building their careers with reputable firms. Irrespective of whether it is communication skills, aptitude training or technical training, NCERC ensures that students are well-equipped with everything for the industry.
                                </p>

                                <p className="mt-5 text-justify text-sm leading-[2] text-[#555D70] sm:text-[15px]">
                                    Being one of the <Link
                                        href={eeeCourseUrl}
                                        className="text-[#B89552] hover:underline font-medium"
                                    >
                                        Best Electrical Engineering colleges in Kerala,
                                    </Link>{" "}  NCERC boasts of excellent infrastructure and a study-friendly environment. It comprises modern classrooms, laboratories, libraries, innovation centres, and student activity centres. EEE Colleges in Thrissur and Palakkad for Students Looking for Success. Students looking for EEE colleges in Palakkad can find no better option than NCERC due to its high academic standards and student-friendly policies. The institution attracts a lot of students from various regions of Kerala.
                                </p>

                                <p className="mt-5 text-justify text-sm leading-[2] text-[#555D70] sm:text-[15px]">
                                    This institution has secured its position in the list of <Link
                                        href={eeeCourseUrl}
                                        className="text-[#B89552] hover:underline font-medium"
                                    >
                                        Best EEE colleges in Thrissur
                                    </Link>{" "} and <Link
                                        href={eeeCourseUrl}
                                        className="text-[#B89552] hover:underline font-medium"
                                    >
                                        Best EEE colleges in Palakkad
                                    </Link>{" "}  by their academic excellence and innovations. The college is continually making improvements in terms of its curriculum and training techniques, which help in meeting the demands of the industry and coping with the changing technological advancements. Other than academics, there are numerous non-academic activities like extracurricular activities, cultural programs, sports, entrepreneurship, and professional networking that help in developing skills like leadership and teamwork.
                                </p>

                                <p className="mt-5 text-justify text-sm leading-[2] text-[#555D70] sm:text-[15px]">
                                    The Electrical & Electronics Engineering course at NCERC provides various career options for the students in fields such as power generation, electrical design, automation industry, embedded systems, renewable energy, manufacturing industries, and electronics industries. Guidance can also be provided for those who want to pursue higher education.
                                </p>

                                <p className="mt-5 text-justify text-sm leading-[2] text-[#555D70] sm:text-[15px]">
                                    For aspiring engineers who want to succeed in their field, NCERC provides an ideal platform for learning and gaining expertise. The institute&apos;s dedication to providing quality education and its innovative approach has made it one of the <Link
                                        href={eeeCourseUrl}
                                        className="text-[#B89552] hover:underline font-medium"
                                    >
                                       top engineering college in Kerala.
                                    </Link>{" "} 
                                </p>


                                <p className="mt-5 text-justify text-sm leading-[2] text-[#555D70] sm:text-[15px]">
                                    In case you plan to have a career in <Link
                                        href={eeeCourseUrl}
                                        className="text-[#B89552] hover:underline font-medium"
                                    >
                                      Electrical and Electronics Engineering,
                                    </Link>{" "}   opting for an education in NCERC will definitely turn out to be one of the finest moves in your career path. With its outstanding facilities, experienced faculty members, industrial training, and more, NCERC keeps on producing competent engineers. Kick-start your career in engineering by enrolling in any of the <Link
                                        href={eeeCourseUrl}
                                        className="text-[#B89552] hover:underline font-medium"
                                    >
                                     Best EEE Colleges in Kerala
                                    </Link>{" "}  and feel the difference quality education makes.
                                </p>



                                {/* Feature cards */}
                                <div className="my-10 grid gap-4 sm:grid-cols-2">

                                    <FeatureCard
                                        icon={Zap}
                                        number="01"
                                        title="Power Systems"
                                        description="Explore electrical power generation, distribution and the systems that support modern infrastructure."
                                    />

                                    <FeatureCard
                                        icon={Cpu}
                                        number="02"
                                        title="Electronics & Automation"
                                        description="Understand electronic systems, automation technologies and their applications across industries."
                                    />

                                </div>

                            </section>





                         
                        

                          

                            {/* =================================================
                                FINAL ARTICLE CTA
                            ================================================= */}

                            <section className="relative isolate mt-24 overflow-hidden bg-[#20235A] p-8 sm:p-12">

                                <div className="pointer-events-none absolute -right-16 -top-16 -z-10 h-64 w-64 rounded-full border border-white/10" />
                                <div className="pointer-events-none absolute -right-8 -top-8 -z-10 h-48 w-48 rounded-full border border-[#D2B87C]/20" />

                                <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#D2B87C]">
                                    Electrical & Electronics Engineering
                                </span>

                                <h2 className="mt-5 font-serif text-3xl leading-tight text-white sm:text-4xl">
                                    Your engineering journey starts with the right choice.
                                </h2>

                                <p className="mt-5 text-sm leading-7 text-white/65">
                                    Discover the Electrical and Electronics
                                    Engineering programme, academic
                                    opportunities and practical learning
                                    environment at Nehru College of
                                    Engineering and Research Centre.
                                </p>

                                <Link
                                    href={eeeCourseUrl}
                                    className="group mt-8 inline-flex min-h-12 w-full items-center justify-center gap-4 bg-[#D2B87C] px-7 py-3 text-[10px] font-bold uppercase tracking-[0.18em] text-[#20235A] transition-all duration-300 hover:bg-white sm:w-fit"
                                >
                                    Explore EEE at NCERC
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
                                    NCERC Journal · Edition 10
                                </span>

                                <p className="mt-3 font-serif text-lg italic text-[#20235A]">
                                    Knowledge that powers tomorrow.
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
