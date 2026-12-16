
import type { Metadata } from "next";
import Link from "next/link";
import {
    ArrowRight,
    ArrowUpRight,
    BookOpen,
    CalendarDays,
    GraduationCap,
} from "lucide-react";

import SiteHeader from "@/components/header/SiteHeader";
import FooterSection from "@/components/home/FooterSection";
import { asset } from "@/lib/asset";
import page from "../page";

export const metadata: Metadata = {
    title: "Is KEAM Compulsory for B.Tech | B.Tech admission 2027",
    description:
        "Is KEAM compulsory for B.Tech admission in Kerala? Understand KEAM admission categories, NAAC accreditation, autonomous engineering colleges and why to choose NCERC.",
    keywords: [
        "B.Tech admission in Kerala",
        "NAAC accredited engineering colleges in Kerala",
        "Autonomous engineering colleges in Kerala",
        "Best engineering colleges in Thrissur",
        "B.Tech admission at NCERC",
    ],
    // openGraph: {
    //     title: "Is KEAM Compulsory for B.Tech Admission in Kerala?",
    //     description:
    //         "Understand KEAM admission categories, NAAC accreditation and autonomous engineering colleges before choosing your engineering college.",
    //     type: "article",
    //     images: [
    //         {
    //             url: "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1600&q=85",
    //             width: 1600,
    //             height: 1000,
    //             alt: "Engineering college campus architecture",
    //         },
    //     ],
    // },
};

const articleSections = [
    {
        id: "keam-admission",
        number: "01",
        title: "Is KEAM Compulsory for B.Tech Admission in Kerala?",
    },
    {
        id: "naac-autonomous",
        number: "02",
        title: "Why Are NAAC Accreditation and Autonomous Status Important?",
    },
    {
        id: "about-ncerc",
        number: "03",
        title: "Why Consider Nehru College of Engineering and Research Centre?",
    },
];

export default function BlogpageOne() {
    return (
        <main className="overflow-hidden bg-[#faf7f2] text-[#20235A]">

            {/* =====================================================
                HEADER
            ===================================================== */}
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
                                    Admissions & Education
                                </span>

                                <span className="text-[10px] uppercase tracking-[0.18em] text-white/60">
                                    B.Tech · Kerala
                                </span>
                            </div>

                            {/* Intro line */}
                            <p className="mb-5 font-serif text-lg italic text-[#D2B87C] sm:text-xl">
                                Making the right choice for tomorrow.
                            </p>

                            {/* Main heading */}
                            <h1 className="font-serif text-[clamp(2.8rem,5.5vw,5.5rem)] font-medium leading-[1.03] tracking-[-0.045em] text-white">
                                Is KEAM
                                <span className="block text-[#E3C98F]">
                                    Compulsory?
                                </span>
                            </h1>

                            <h2 className="mt-5 max-w-[620px] font-serif text-[clamp(1.45rem,2.5vw,2.5rem)] leading-[1.2] tracking-[-0.025em] text-white/90">
                                Understanding B.Tech Admission in Kerala
                            </h2>

                            {/* Description */}
                            <p className="mt-7 max-w-[570px] text-sm leading-8 text-white/70 sm:text-base">
                                Why Are NAAC & Autonomous Status Important When Choosing the Best Engineering College?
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
                                    Your guide to engineering admissions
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

                                <div
                                    className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-105"
                                    style={{
                                        backgroundImage: `url(${asset("/images/blogs/Is-KEAM-Compulsory-for-B-Tech-Admission-in-Kerala/is-keam-compulsory.webp")})`,
                                        WebkitMaskImage:
                                            "linear-gradient(to right, transparent 0%, black 12%, black 88%, transparent 100%), linear-gradient(to bottom, transparent 0%, black 10%, black 88%, transparent 100%)",
                                        WebkitMaskComposite: "source-in",
                                        maskImage:
                                            "linear-gradient(to right, transparent 0%, black 12%, black 88%, transparent 100%), linear-gradient(to bottom, transparent 0%, black 10%, black 88%, transparent 100%)",
                                    }}
                                />

                                {/* Atmospheric overlays */}
                                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#20235A]/70 via-transparent to-[#20235A]/20" />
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
                                        Explore · Understand · Choose
                                    </span>

                                    <p className="mt-3 max-w-[350px] font-serif text-2xl leading-snug text-white sm:text-3xl">
                                        Your engineering journey begins with the right decision.
                                    </p>

                                    <div className="mt-5 h-px w-16 bg-[#D2B87C]" />
                                </div>
                            </div>

                            {/* Floating edition number */}
                            <div className="absolute -bottom-5 -right-3 z-10 flex h-[88px] w-[88px] flex-col items-center justify-center border border-[#D2B87C]/50 bg-[#D2B87C] text-[#20235A] shadow-xl sm:-right-6 sm:h-[105px] sm:w-[105px]">
                                <span className="font-serif text-3xl leading-none sm:text-4xl">
                                    01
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

                    <div>
                        <div className="mb-7 flex items-center gap-3">
                            <span className="h-px w-9 bg-[#B89552]" />
                            <span className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#9B7A3F]">
                                The Perspective
                            </span>
                        </div>

                        <h2 className="max-w-[850px] font-serif text-4xl leading-[1.2] tracking-[-0.025em] text-[#20235A] sm:text-5xl lg:text-[58px]">
                            Is KEAM Compulsory for B.Tech Admission in Kerala?
                        </h2>

                        <p className="mt-8 w-full text-justify text-sm leading-[2] text-[#555D70] sm:text-[15px]">
                            Choosing the <a href="https://ncerc.ac.in/" className="text-[#B89552] hover:underline ">best engineering colleges in Kerala,</a>  is a decision for students after completing Plus Two. When looking at <a href="https://ncerc.ac.in/" className="text-[#B89552] hover:underline ">B.Tech admission in Kerala,</a>  many students and parents have questions. They want to know if KEAM is required for every B.Tech admission. They also wonder what NAAC accreditation means and whether studying at a college has any real benefits.
                        </p>

                        <p className="mt-5 w-full text-justify text-sm leading-[2] text-[#555D70] sm:text-[15px]">
                            Understanding these points helps students make choices about their engineering education. It is not about picking a branch of engineering. It is also about checking the standards, approvals, accreditation and the overall learning environment of a college. Nehru College of Engineering and Research Centre (NCERC), located in Thrissur, Kerala, is an example of an engineering college.
                        </p>

                        <p className="mt-5 w-full text-justify text-sm leading-[2] text-[#555D70] sm:text-[15px]">
                            It gives students a setting that focuses on quality education, research, innovation and professional growth.
                        </p>
                    </div>

                    {/* Article information card */}
                    <aside className="h-fit border border-[#20235A]/10 bg-white p-7 lg:mt-14 lg:p-8">
                        <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#A4864A]">
                            Article Overview
                        </span>

                        <div className="mt-7 space-y-6">
                            <div className="flex items-start gap-4">
                                <BookOpen className="mt-1 h-5 w-5 shrink-0 text-[#B89552]" />
                                <div>
                                    <p className="text-xs font-semibold text-[#20235A]">
                                        Topic
                                    </p>
                                    <p className="mt-1 text-xs leading-6 text-[#777D8C]">
                                        B.Tech Admissions in Kerala
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <GraduationCap className="mt-1 h-5 w-5 shrink-0 text-[#B89552]" />
                                <div>
                                    <p className="text-xs font-semibold text-[#20235A]">
                                        Focus
                                    </p>
                                    <p className="mt-1 text-xs text-left leading-6 text-[#777D8C]">
                                        KEAM, NAAC & Autonomous Education
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <CalendarDays className="mt-1 h-5 w-5 shrink-0 text-[#B89552]" />
                                <div>
                                    <p className="text-xs font-semibold text-[#20235A]">
                                        Admission Guide
                                    </p>
                                    <p className="mt-1 text-xs leading-6 text-[#777D8C]">
                                        B.Tech Admission 2027
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="mt-8 border-t border-[#20235A]/10 pt-6">
                            <p className="font-serif text-lg italic leading-relaxed text-[#20235A]">
                                "Make an informed choice. Build a better future."
                            </p>
                        </div>
                    </aside>
                </div>
            </section>

            {/* =====================================================
                ARTICLE BODY + TABLE OF CONTENTS
            ===================================================== */}
            <section id="article" className="bg-[#fffdfa]">
                <div className="mx-auto grid max-w-[1300px] gap-14 px-6 py-20 sm:px-10 lg:grid-cols-[260px_1fr] lg:gap-20 lg:px-16 lg:py-28">

                    {/* Table of Contents */}
                    <aside className="h-fit lg:sticky lg:top-24">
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

                        <div className="mt-12 hidden border border-[#20235A]/10 bg-[#faf7f2] p-6 lg:block">
                            <GraduationCap className="h-7 w-7 text-[#B89552]" />

                            <p className="mt-5 font-serif text-left text-xl text-[#20235A]">
                                Planning your engineering journey?
                            </p>

                            <p className="mt-3 text-xs leading-6 text-[#777D8C]">
                                Discover the academic opportunities available
                                at NCERC.
                            </p>

                            <Link
                                href="/courses"
                                className="mt-5 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.15em] text-[#9B7A3F] hover:text-[#20235A]"
                            >
                                Explore programs
                                <ArrowUpRight size={14} />
                            </Link>
                        </div>
                    </aside>

                    {/* Main Article */}
                    <article className="min-w-0">

                        {/* Section 01 */}
                        <section id="keam-admission" className="scroll-mt-28">
                            <div className="mb-6 flex items-center gap-4">
                                <span className="font-serif text-5xl text-[#D2B87C]">
                                    01
                                </span>
                                <div className="h-px flex-1 bg-[#20235A]/10" />
                            </div>

                            <h2 className="font-serif text-3xl leading-[1.2] tracking-[-0.025em] text-[#20235A] sm:text-[42px]">
                                Is KEAM Compulsory for B.Tech Admission in Kerala?
                            </h2>

                            <p className="mt-7 text-justify text-sm leading-[2] text-[#555D70] sm:text-[15px]">
                                KEAM is the state-level entrance exam conducted by the Commissioner for Entrance Examinations, Kerala. It is used for B.Tech admissions through the Centralised Allotment Process (CAP). Students who want to join a B.Tech programme through the government counselling process in Kerala must meet the eligibility requirements. They must also qualify in KEAM. Be included in the rank list.
                            </p>

                            <p className="mt-5 text-justify text-sm leading-[2] text-[#555D70] sm:text-[15px]">
                                The admission process starts with registration on the official CEE Kerala website. Candidates need to enter their academic details, upload required documents and complete the form before the deadline. After registration, they appear for the KEAM exam. Based on the results and rank list, students can choose their colleges and courses. Seats are given based on rank, preferences, reservation rules and seat availability.
                            </p>

                            {/* Highlight block */}
                            <div className="my-10 border-l-[3px] border-[#B89552] bg-[#faf7f2] px-7 py-8 sm:px-10">
                                <span className="text-[9px] font-bold uppercase tracking-[0.25em] text-[#9B7A3F]">
                                    Important to understand
                                </span>

                                <p className="mt-4 font-serif text-xl leading-[1.55] text-[#20235A] sm:text-2xl">
                                    It is important to know that KEAM-based admission is not the only way to get into a B.Tech programme.
                                </p>
                            </div>

                            <p className="mt-5 text-justify text-sm leading-[2] text-[#555D70] sm:text-[15px]">
                                It is important to know that KEAM-based admission is not the only way to get into a B.Tech programme. Some private self-financing colleges may have management quotas or other admission categories. These follow rules set by the government and regulatory bodies. So, students who are interested in these categories should contact the college directly. They should check the eligibility and selection criteria. They should not assume that KEAM is not needed just because the college offers admission routes.
                            </p>

                            <p className="mt-5 text-justify text-sm leading-[2] text-[#555D70] sm:text-[15px]">
                                Candidates should also read the KEAM prospectus carefully. It gives details on eligibility, subject requirements, minimum marks, application dates and admission procedures. Staying updated with CEE updates is key because the rules can change from one academic year to the next.
                            </p>
                        </section>

                        {/* Section 02 */}
                        <section
                            id="naac-autonomous"
                            className="mt-24 scroll-mt-28"
                        >
                            <div className="mb-6 flex items-center gap-4">
                                <span className="font-serif text-5xl text-[#D2B87C]">
                                    02
                                </span>
                                <div className="h-px flex-1 bg-[#20235A]/10" />
                            </div>

                            <h2 className="font-serif text-3xl leading-[1.2] tracking-[-0.025em] text-[#20235A] sm:text-[42px]">
                                Why Are NAAC Accreditation and Autonomous Status Important When Choosing the best Engineering College?
                            </h2>

                            <p className="mt-7 text-justify text-sm leading-[2] text-[#555D70] sm:text-[15px]">
                                When looking for the <a href="https://ncerc.ac.in/" className="text-[#B89552] hover:underline ">top engineering colleges in Kerala,</a> students often compare placements, fees, infrastructure, faculty and the available branches. Two other factors are just as important - NAAC accreditation and autonomous status. These show the quality and flexibility of a college&apos;s system.
                            </p>

                            {/* <h3 className="mt-10 font-serif text-2xl text-[#20235A]">
                                Understanding NAAC Accreditation
                            </h3> */}

                            <p className="mt-4 text-justify text-sm leading-[2] text-[#555D70] sm:text-[15px]">
                                NAAC or the National Assessment and Accreditation Council, checks the quality of an educational institution. It looks at teaching, learning, infrastructure, research, student support, governance and performance. A good NAAC grade gives students and parents an idea of the college’s standards. It helps in comparing colleges and choosing one that offers academic support.
                            </p>

                            {/* Feature card */}
                            <div className="my-10 grid gap-0 border border-[#20235A]/10 sm:grid-cols-2">
                                <div className="bg-[#20235A] p-8 sm:p-9">
                                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#D2B87C]">
                                        Institutional Quality
                                    </span>
                                    <h4 className="mt-5 font-serif text-3xl text-white">
                                        NAAC
                                    </h4>
                                    <p className="mt-4 text-xs leading-7 text-white/70">
                                        Evaluates the overall quality of an
                                        educational institution, including
                                        teaching, research, infrastructure
                                        and governance.
                                    </p>
                                </div>

                                <div className="bg-[#faf7f2] p-8 sm:p-9">
                                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#9B7A3F]">
                                        Programme Quality
                                    </span>
                                    <h4 className="mt-5 font-serif text-3xl text-[#20235A]">
                                        NBA
                                    </h4>
                                    <p className="mt-4 text-xs leading-7 text-[#656B7A]">
                                        Evaluates individual academic
                                        programmes, helping students
                                        understand programme-level
                                        accreditation.
                                    </p>
                                </div>
                            </div>

                            {/* <h3 className="mt-10 font-serif text-2xl text-[#20235A]">
                                What Does Autonomous Status Mean?
                            </h3> */}

                            <p className="mt-4 text-justify text-sm leading-[2] text-[#555D70] sm:text-[15px]">
                                Autonomous status is a recognition that allows a college to design and update its courses within the rules of UGC and the university. An autonomous college can change its curriculum, conduct its exams and update its evaluation methods. This freedom helps the college stay current with technologies, industry needs and changes in engineering education.
                            </p>



                            <p className="mt-4 text-justify text-sm leading-[2] text-[#555D70] sm:text-[15px]">
                                Students should also know about NBA accreditation. While NAAC looks at the institution, NBA checks individual programmes. For example, a college may have NBA accreditation for one or two branches but not for all. So, students should check the NBA status of their chosen programme.
                            </p>

                            <p className="mt-5 text-justify text-sm leading-[2] text-[#555D70] sm:text-[15px]">
                                When choosing a college, students should look at NAAC grade, autonomous status, AICTE approval, university affiliation and NBA accreditation. These details, along with lab facilities, industry exposure, faculty experience and placement records, give a picture of what the college offers.
                            </p>
                        </section>

                        {/* =====================================================
                            PREMIUM EDITORIAL INTERLUDE
                        ===================================================== */}
                        <section className="relative my-16 overflow-hidden bg-[#20235A] px-6 py-8 sm:my-20 sm:px-8 sm:py-10 lg:px-10 lg:py-11">
                            {/* Decorative geometry */}
                            <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full border border-white/10" />
                            <div className="pointer-events-none absolute -right-8 -top-12 h-52 w-52 rounded-full border border-[#D2B87C]/20" />
                            <div className="pointer-events-none absolute bottom-0 left-0 h-1 w-32 bg-[#D2B87C]" />

                            <div className="relative">
                                <div className="flex items-center gap-3">
                                    <span className="h-px w-8 bg-[#D2B87C]" />
                                    <span className="text-[9px] font-bold uppercase tracking-[0.3em] text-[#E3C98F]">
                                        The Bigger Picture
                                    </span>
                                </div>

                                <div className="mt-5 grid gap-6 lg:grid-cols-[1fr_220px] lg:items-end lg:gap-10">
                                    <div>
                                        <h3 className="max-w-[620px] font-serif text-2xl leading-[1.2] tracking-[-0.025em] text-white sm:text-3xl lg:text-[38px]">
                                            Look beyond the admission.
                                            <span className="block text-[#E3C98F]">
                                                Look at the journey ahead.
                                            </span>
                                        </h3>
                                        <p className="mt-4 max-w-[620px] text-left text-xs leading-7 text-white/65 sm:text-sm">
                                            A meaningful engineering education is shaped by more than the route through which a student enters college. The academic environment, learning resources and opportunities to apply knowledge all contribute to the experience.
                                        </p>
                                    </div>

                                    <div className="border-l border-white/20 pl-6">
                                        <span className="font-serif text-5xl leading-none text-[#D2B87C]">
                                            03
                                        </span>
                                        <p className="mt-3 text-[9px] font-bold uppercase tracking-[0.22em] text-white/55">
                                            What comes next
                                        </p>
                                        <p className="mt-2 font-serif text-xl leading-snug text-white">
                                            Discover the NCERC learning environment.
                                        </p>
                                    </div>
                                </div>

                                <div className="mt-7 grid gap-px border border-white/15 bg-white/15 sm:grid-cols-3">
                                    <div className="bg-[#20235A] p-5 sm:p-6">
                                        <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#D2B87C]">
                                            01 / Recognition
                                        </span>
                                        <h4 className="mt-3 font-serif text-xl text-white">
                                            Academic standards
                                        </h4>
                                        <p className="mt-2 text-xs leading-6 text-white/55">
                                            Understand institutional approvals, accreditation and academic recognition.
                                        </p>
                                    </div>

                                    <div className="bg-[#20235A] p-5 sm:p-6">
                                        <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#D2B87C]">
                                            02 / Learning
                                        </span>
                                        <h4 className="mt-3 font-serif text-xl text-white">
                                            Practical experience
                                        </h4>
                                        <p className="mt-2 text-xs leading-6 text-white/55">
                                            Consider laboratories, projects and opportunities to build practical skills.
                                        </p>
                                    </div>

                                    <div className="bg-[#20235A] p-5 sm:p-6">
                                        <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#D2B87C]">
                                            03 / Direction
                                        </span>
                                        <h4 className="mt-3 font-serif text-xl text-white">
                                            Future readiness
                                        </h4>
                                        <p className="mt-2 text-xs leading-6 text-white/55">
                                            Look for exposure that helps connect learning with professional goals.
                                        </p>
                                    </div>
                                </div>

                                <div className="mt-6 flex flex-col gap-3 border-t border-white/15 pt-5 sm:flex-row sm:items-center sm:justify-between">
                                    <p className="max-w-[560px] text-xs leading-6 text-white/55">
                                        With these considerations in mind, let us take a closer look at NCERC.
                                    </p>
                                    <Link
                                        href="/"
                                        className="group inline-flex w-fit items-center gap-2 border-b border-[#D2B87C]/70 pb-1.5 text-[9px] font-bold uppercase tracking-[0.16em] text-[#E3C98F] transition-colors duration-300 hover:border-white hover:text-white"
                                    >
                                        Discover NCERC
                                        <ArrowRight
                                            size={13}
                                            className="transition-transform duration-300 group-hover:translate-x-1"
                                        />
                                    </Link>
                                </div>
                            </div>
                        </section>

                        {/* Section 03 */}
                        <section
                            id="about-ncerc"
                            className="mt-24 scroll-mt-28"
                        >
                            <div className="mb-6 flex items-center gap-4">
                                <span className="font-serif text-5xl text-[#D2B87C]">
                                    03
                                </span>
                                <div className="h-px flex-1 bg-[#20235A]/10" />
                            </div>

                            <h2 className="font-serif text-3xl leading-[1.2] tracking-[-0.025em] text-[#20235A] sm:text-[42px]">
                                Nehru College of Engineering and Research Centre (NCERC)?
                            </h2>

                            <p className="mt-7 text-justify text-sm leading-[2] text-[#555D70] sm:text-[15px]">
                                Nehru College of Engineering and Research Centre (NCERC) is affiliated with APJ Abdul Kalam Technological University (KTU). Approved by AICTE. Our main goal is to provide quality engineering education, support research, encourage innovation and help students grow professionally.
                            </p>

                            {/* NCERC image */}
                            <div className="group relative my-12 h-[300px] overflow-hidden border-[6px] border-[#faf7f2] bg-[#20235A] shadow-[0_22px_60px_rgba(32,35,90,0.14)] sm:h-[430px]">
                                <div
                                    className="absolute inset-0 bg-cover bg-center "
                                    style={{
                                        backgroundImage:
                                            `url('${asset("/images/blogs/blog-hero-img.webp")}')`,
                                    }}
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#101629]/80 via-transparent to-transparent" />

                                <div className="absolute bottom-0 left-0 p-7 sm:p-10">
                                    <span className="text-[9px] font-bold uppercase tracking-[0.25em] text-[#E3C98F]">
                                        Nehru College of Engineering
                                    </span>
                                    <p className="mt-3 font-serif text-2xl text-white sm:text-3xl">
                                        Shaping the Engineers of Tomorrow.
                                    </p>
                                </div>
                            </div>

                            <p className="mt-5 text-justify text-sm leading-[2] text-[#555D70] sm:text-[15px]">
                                NCERC has been awarded an A Grade by NAAC. It is also granted status. The college regularly publishes NBA accreditation details for its programmes. This means its academic framework allows for curriculum design, practical learning and skill development. The college keeps up with the changing needs of the engineering sector.
                            </p>

                            <p className="mt-5 text-justify text-sm leading-[2] text-[#555D70] sm:text-[15px]">
                                NCERC offers a variety of engineering programmes. This gives students the chance to explore areas of technology. They can choose based on their interests and career plans. The college focuses on teachers, well-equipped labs, research projects, internships and industry interaction. It supports students in building both knowledge and real-world professional skills.
                            </p>

                            <p className="mt-5 text-justify text-sm leading-[2] text-[#555D70] sm:text-[15px]">
                                For students who want <a href="https://ncerc.ac.in/" className="text-[#B89552] hover:underline "> B.Tech admission in Kerala,</a> choosing a college with approvals, institutional accreditation and autonomous status is a strong step toward a solid engineering education. Before making a decision, students should compare credentials, programme offerings and learning opportunities across different colleges.
                            </p>

                            <p className="mt-5 text-justify text-sm leading-[2] text-[#555D70] sm:text-[15px]">
                                At NCERC, students can begin their engineering journey in an environment that values innovation, technical excellence and lifelong learning. Take the step toward your future with Nehru College of Engineering and Research Centre.
                            </p>
                        </section>

                        {/* Article conclusion */}
                        <div className="mt-20 border-t border-[#20235A]/10 pt-10">
                            <div className="mb-8 h-[2px] w-14 bg-[#B89552]" />
                            <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#9B7A3F]">
                                The Takeaway
                            </span>

                            <h3 className="mt-5 font-serif text-3xl leading-tight text-[#20235A] sm:text-4xl">
                                Your engineering journey begins with an
                                informed decision.
                            </h3>

                            <p className="mt-5 text-justify text-sm leading-[2] text-[#656B7A] sm:text-[15px]">
                                Understand your admission options, evaluate
                                institutional credentials and choose an
                                academic environment that supports your
                                ambitions. The right decision today can
                                become the foundation for your professional
                                future.
                            </p>
                        </div>
                    </article>
                </div>
            </section>




            {/* =====================================================
                FOOTER
            ===================================================== */}
            <FooterSection />
        </main>
    );
};


