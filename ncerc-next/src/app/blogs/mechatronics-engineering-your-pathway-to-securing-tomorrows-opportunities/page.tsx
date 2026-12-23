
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
} from "lucide-react";

import SiteHeader from "@/components/header/SiteHeader";
import FooterSection from "@/components/home/FooterSection";
import { asset } from "@/lib/asset";

/* =========================================================
   SEO METADATA
========================================================= */

export const metadata: Metadata = {
    title: "Best mechatronics engineering college in Kerala | NCERC",
    description:
        "NCERC stand out as the leading mechatronics engineering college in Kerala, providing top-notch education and training for aspiring engineers.",
    keywords: [
        "mechatronics engineering",
        "mechatronics engineering college in palakkad",
        "mechatronics engineering in kerala",
        "mechatronics engineering bachelor's degree",
        "mechatronics engineering programs",
        "mechatronics engineering in palakkad",
        "mechatronics engineering in Thrissur",
        "colleges with mechatronics degree",
        "mechatronics degree programs",
        "mechatronics",
        "mechatronics colleges",
        "mechatronics engineering colleges",
        "top mechatronics engineering colleges",
        "btech mechatronics",
        "best colleges for mechatronics engineering",
    ],
};

/* =========================================================
   ARTICLE NAVIGATION
========================================================= */

const articleSections = [

    {
        id: "why-ncerc",
        number: "01",
        title: "Why NCERC Is a Preferred Choice",
    },
];

/* =========================================================
   PAGE
========================================================= */

export default function BlogpageSeven() {
    const programmeHref = "/mechatronics-engineering";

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
                                    Robotics · Automation · Innovation
                                </span>
                            </div>

                            {/* Intro line */}
                            <p className="mb-5 font-serif text-lg italic text-[#D2B87C] sm:text-xl">
                                Engineering the intelligent world of tomorrow.
                            </p>

                            {/* Main heading */}
                            <h1 className="font-serif text-[clamp(2.7rem,5.2vw,5.2rem)] font-medium leading-[1.04] tracking-[-0.045em] text-white">
                                Mechatronics
                                <span className="block text-[#E3C98F]">
                                    Engineering
                                </span>
                            </h1>

                            <h2 className="mt-5 max-w-[650px] font-serif text-[clamp(1.45rem,2.5vw,2.5rem)] leading-[1.2] tracking-[-0.025em] text-white/90">
                                Is It Your Pathway to Securing Tomorrow&apos;s Opportunities?
                            </h2>

                            {/* Description */}
                            <p className="mt-7 max-w-[570px] text-sm leading-8 text-white/70 sm:text-base">
                                Discover how mechanical systems, electronics,
                                computer science and intelligent control come
                                together to shape the future of robotics,
                                automation and modern industries.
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
                                    Your guide to mechatronics engineering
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
                                        backgroundImage: `url(${asset("/images/blogs/15122026.webp")})`,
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
                                        Sense · Control · Innovate
                                    </span>

                                    <p className="mt-3 max-w-[350px] text-left font-serif text-2xl leading-snug text-white sm:text-3xl">
                                        Where mechanical intelligence meets digital innovation.
                                    </p>

                                    <div className="mt-5 h-px w-16 bg-[#D2B87C]" />
                                </div>
                            </div>

                            {/* Floating edition number */}
                            <div className="absolute -bottom-5 -right-3 z-10 flex h-[88px] w-[88px] flex-col items-center justify-center border border-[#D2B87C]/50 bg-[#D2B87C] text-[#20235A] shadow-xl sm:-right-6 sm:h-[105px] sm:w-[105px]">
                                <span className="font-serif text-3xl leading-none sm:text-4xl">
                                    07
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
                            Is Mechatronics Engineering Your Pathway to Securing Tomorrow&apos;s Opportunities?
                        </h2>

                        <p className="mt-8 max-w-[800px] text-justify text-sm leading-[2] text-[#555D70] sm:text-[15px]">
                            <Link
                                href={programmeHref}
                                className="text-[#B89552] hover:underline font-medium"
                            >
                                Mechatronics engineering
                            </Link>{" "}   is the branch of engineering that is formed by the integration of mechanical engineering, electronics, computer science and control engineering. This synergy of disciplines makes it possible to invent better and more efficient consumables and equipment in different industries.
                        </p>

                        <p className="mt-5 max-w-[800px] text-justify text-sm leading-[2] text-[#555D70] sm:text-[15px]">
                            <Link
                                href={programmeHref}
                                className="text-[#B89552] hover:underline font-medium"
                            >
                                Mechatronics engineering
                            </Link>{" "} are in the process of designing smart products as well as smart systems that combines mechanical systems with electronic systems and computer systems. This is the specialization of engineering that combines mechanical systems with electronic sensors, actuators, as well as control systems. Such an approach helps engineers to develop and construct machines and systems to solve different problems with maximum accuracy and efficiency. Little subfields of mechatronics encompass robotics, factory automation, intelligent sensors, and computers on chips.
                        </p>

                        <p className="mt-5 max-w-[800px] text-justify text-sm leading-[2] text-[#555D70] sm:text-[15px]">
                            <Link
                                href={programmeHref}
                                className="text-[#B89552] hover:underline font-medium"
                            >
                                Mechatronics engineering
                            </Link>{" "} is employed in almost all the fields such as industrial robotics, automobile, manufacturing, medical, and electronics. In robotics,  <Link
                                href={programmeHref}
                                className="text-[#B89552] hover:underline font-medium"
                            >
                                Mechatronics engineering
                            </Link>{" "}  develop and construct robots to be used in industries, in health and medical purposes as well as in most of the products we see in the market today. In the automotive sector they focus on the operations of advanced driver assistance systems (ADAS), electric cars, and innovation in the use of self-driving cars. In manufacturing, they develop completely automated production line processes, quality assurance mechanisms, and high precision cutting tools. In healthcare technology, they develop medical equipment and instruments, surgical robots, and diagnostic tools. In consumer electronics, they invent smart devices for home use, wearable technology devices and electronic gadgets for entertainment purposes.
                        </p>

                        {/* Intro highlight */}
                        <div className="mt-9 border-l-[3px] border-[#B89552] bg-white px-7 py-7 sm:px-9">
                            <p className="font-serif text-xl text-left italic leading-[1.55] text-[#20235A] sm:text-2xl">
                                &quot;The future of engineering lies in bringing
                                mechanical systems, electronics and intelligent
                                technologies together.&quot;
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
                                        Mechatronics Engineering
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
                                        Robotics, Automation and Intelligent Systems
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
                                        B.Tech Mechatronics Engineering
                                    </p>
                                </div>
                            </div>

                        </div>

                        <div className="mt-8 border-t border-[#20235A]/10 pt-6">
                            <p className="font-serif text-lg italic text-left leading-relaxed text-[#20235A]">
                                &quot;Understand the systems. Connect the
                                technologies. Engineer the future.&quot;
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
                                Explore the Mechatronics Engineering programme
                                at Nehru College of Engineering and Research Centre.
                            </p>

                            <Link
                                href={programmeHref}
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
                                03 — WHY NCERC IS A PREFERRED CHOICE
                            ================================================= */}

                            <section
                                id="why-ncerc"
                                className="mt-24 scroll-mt-8"
                            >

                                <div className="mb-6 flex items-center gap-4">
                                    <span className="font-serif text-5xl text-[#D2B87C]">
                                        01
                                    </span>
                                    <div className="h-px flex-1 bg-[#20235A]/10" />
                                </div>

                                <h2 className="font-serif text-3xl leading-[1.2] tracking-[-0.025em] text-[#20235A] sm:text-[42px]">
                                    Why NCERC the Best Choice for Mechatronics Engineering in Kerala?
                                </h2>

                                <p className="mt-7 text-justify text-sm leading-[2] text-[#555D70] sm:text-[15px]">
                                    Nehru College of Engineering and Research Centre (NCERC) is renowned as the  <Link
                                        href={programmeHref}
                                        className="text-[#B89552] hover:underline font-medium"
                                    >
                                        best mechatronics engineering college in Kerala .
                                    </Link>{" "} NCERC is the first institution in Kerala to offer a Mechatronics Engineering program since 2013, approved by AICTE New Delhi, re-accredited by NAAC, and affiliated with the University of A P J Abdul Kalam Technological University. The program is also accredited by the National Board of Accreditation (NBA).
                                </p>

                                <p className="mt-5 text-justify text-sm leading-[2] text-[#555D70] sm:text-[15px]">
                                    At NCERC- <Link
                                        href={programmeHref}
                                        className="text-[#B89552] hover:underline font-medium"
                                    >
                                        best mechatronics engineering college in Kerala,
                                    </Link>{" "}  Mechatronics Engineering department offers innovative context for students to produce and implement the knowledge within this constantly evolving environment. The courses are aimed at providing the best balance between theoretical education and practical training achievable, so that the students could enter the work environment of industrial automation and other rapidly developing spheres as qualified specialists. Members in the faculty are working professionals as well as researchers who prepare the students for classes and to work on practical projects, research work and industry projects. Particularly, NCERC&apos;s focus on high-quality research is manifested through well-equipped laboratories, collaboration with worldwide industries, and a major focus on stimulating ideas, research and creation of start-up businesses.
                                </p>

                                {/* NCERC learning feature cards */}
                                <div className="my-10 grid gap-0 border border-[#20235A]/10 sm:grid-cols-2">

                                    <div className="bg-[#20235A] p-7">
                                        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#D2B87C]">
                                            01 / Academic Learning
                                        </span>

                                        <BookOpen className="mt-5 h-7 w-7 text-[#D2B87C]" />

                                        <h3 className="mt-4 font-serif text-2xl text-white">
                                            Strong Fundamentals
                                        </h3>

                                        <p className="mt-3 text-xs leading-6 text-white/70">
                                            Develop a foundation in
                                            multidisciplinary engineering
                                            concepts through structured
                                            academic learning.
                                        </p>
                                    </div>

                                    <div className="bg-[#faf7f2] p-7">
                                        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#9B7A3F]">
                                            02 / Practical Learning
                                        </span>

                                        <Factory className="mt-5 h-7 w-7 text-[#B89552]" />

                                        <h3 className="mt-4 font-serif text-2xl text-[#20235A]">
                                            Laboratory Experience
                                        </h3>

                                        <p className="mt-3 text-xs leading-6 text-[#656B7A]">
                                            Apply classroom knowledge through
                                            practical activities and
                                            laboratory-based learning.
                                        </p>
                                    </div>

                                    <div className="bg-[#faf7f2] p-7">
                                        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#9B7A3F]">
                                            03 / Research
                                        </span>

                                        <Lightbulb className="mt-5 h-7 w-7 text-[#B89552]" />

                                        <h3 className="mt-4 font-serif text-xl text-[#20235A]">
                                            Innovation & Research
                                        </h3>

                                        <p className="mt-3 text-xs leading-6 text-[#656B7A]">
                                            Explore research activities,
                                            interdisciplinary projects
                                            and opportunities to develop
                                            new ideas.
                                        </p>
                                    </div>

                                    <div className="bg-[#20235A] p-7">
                                        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#D2B87C]">
                                            04 / Industry Exposure
                                        </span>

                                        <Users className="mt-5 h-7 w-7 text-[#D2B87C]" />

                                        <h3 className="mt-4 font-serif text-xl text-white">
                                            Industry Interaction
                                        </h3>

                                        <p className="mt-3 text-xs leading-6 text-white/70">
                                            Gain exposure through industry
                                            projects, internships, company
                                            visits and professional
                                            interactions.
                                        </p>
                                    </div>

                                </div>

                                <p className="text-justify text-sm leading-[2] text-[#555D70] sm:text-[15px]">
                                    Interdisciplinary practical works and assignments are always encouraged, competitions and projects are encouraged and students are allowed to go for internships and company tours. Such an approach enables the graduates to prepare and stand in a position of being leaders in the field of mechatronics engineering.
                                </p>





                                {/* Conclusion */}
                                <div className="border-l-[3px] border-[#B89552] bg-[#faf7f2] px-7 py-7 sm:px-9">

                                    <span className="text-[9px] font-bold uppercase tracking-[0.25em] text-[#9B7A3F]">
                                        Shaping Tomorrow&apos;s Engineers
                                    </span>

                                    <p className="mt-4 font-serif text-xl leading-[1.55] text-[#20235A] sm:text-2xl">
                                        A strong foundation in engineering,
                                        combined with practical learning
                                        and innovation, can help students
                                        prepare for a technology-driven future.
                                    </p>

                                </div>

                                <p className="mt-8 text-justify text-sm leading-[2] text-[#555D70] sm:text-[15px]">
                                    In conclusion, NCERC, <Link
                                        href={programmeHref}
                                        className="text-[#B89552] hover:underline font-medium"
                                    >
                                        best mechatronics engineering college in Kerala,
                                    </Link>{" "}  has a highly competitive and progressive mechatronics engineering program that prepares the future generation engineers. Through a combination of fast-paced academic teaching and realistic simulated learning, NCERC- <Link
                                        href={programmeHref}
                                        className="text-[#B89552] hover:underline font-medium"
                                    >
                                        best mechatronics engineering college in Kerala,
                                    </Link>{" "}  readies student for the top rankings in industrial automation and paves the way to being innovators in mechatronics engineering.
                                </p>



                            </section>

                            {/* =================================================
                                FINAL ARTICLE CTA
                            ================================================= */}

                            <section className="relative isolate mt-24 overflow-hidden bg-[#20235A] p-8 sm:p-12">

                                <div className="pointer-events-none absolute -right-16 -top-16 -z-10 h-64 w-64 rounded-full border border-white/10" />
                                <div className="pointer-events-none absolute -right-8 -top-8 -z-10 h-48 w-48 rounded-full border border-[#D2B87C]/20" />

                                <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#D2B87C]">
                                    Explore Mechatronics at NCERC
                                </span>

                                <h2 className="mt-5 max-w-[650px] font-serif text-3xl leading-tight text-white sm:text-4xl">
                                    Ready to explore the world of intelligent engineering?
                                </h2>

                                <p className="mt-5 max-w-[600px] text-sm leading-7 text-white/65">
                                    Discover the Mechatronics Engineering
                                    programme at Nehru College of Engineering
                                    and Research Centre and learn more about
                                    its academic and practical learning
                                    opportunities.
                                </p>

                                <Link
                                    href={programmeHref}
                                    className="group mt-8 inline-flex min-h-12 w-full items-center justify-center gap-4 bg-[#D2B87C] px-7 py-3 text-[10px] font-bold uppercase tracking-[0.18em] text-[#20235A] transition-all duration-300 hover:bg-white sm:w-fit"
                                >
                                    Explore Mechatronics Engineering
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
