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

export const metadata: Metadata = {
    title: "Autonomous Engineering College in Kerala | Engineering College in Thrissur, Palakkad",
    description:
        "NCERC, the best autonomous engineering college in Kerala, NBA accredited and located near Palakkad & Thrissur. Enroll now for a career-ready future.",
    keywords: [
        "Engineering college in Kerala",
        "Autonomous engineering college in Kerala",
        "NBA accredited engineering college in Kerala",
        "Engineering colleges in Palakkad",
        "Engineering colleges in Thrissur",
        "Autonomous engineering college in Palakkad",
        "Autonomous engineering college in Thrissur",
    ],
    // openGraph: {
    //     title: "Autonomous Engineering College in Kerala | Engineering College in Thrissur, Palakkad",
    //     description:
    //         "NCERC, the best autonomous engineering college in Kerala, NBA accredited and located near Palakkad & Thrissur. Enroll now for a career-ready future.",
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
    { id: "accreditation", number: "01", title: "Accreditation and Institutional Recognition" },
    { id: "autonomous-status", number: "02", title: "student life and extra-curricular activities" },
    { id: "placements", number: "03", title: " Leading Engineering College in Kerala- NCERC" },
    // { id: "faculty-infrastructure", number: "04", title: "Faculty and Infrastructure" },
    // { id: "student-life", number: "05", title: "Student Life and Extracurricular Activities" },
    // { id: "feedback-alumni", number: "06", title: "Student Feedback and Alumni Network" },
    // { id: "about-ncerc", number: "07", title: "Why Consider NCERC?" },
];

export default function BlogpageTwo() {
    return (
        <main className="overflow-hidden bg-[#faf7f2] text-[#20235A]">
            {/* HEADER */}
            <SiteHeader />

            {/* EDITORIAL MAGAZINE HERO — preserve this design across blog pages */}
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
                        Engineering · Kerala
                    </span>
                </div>

                {/* Intro line */}
                <p className="mb-5 font-serif text-lg italic text-[#D2B87C] sm:text-xl">
                    Making the right choice for tomorrow.
                </p>

                {/* Main heading */}
                <h1 className="font-serif text-[clamp(2.7rem,5.2vw,5.2rem)] font-medium leading-[1.04] tracking-[-0.045em] text-white">
                    Things to
                    <span className="block text-[#E3C98F]">
                        Consider Before
                    </span>
                </h1>

                <h2 className="mt-5 max-w-[620px] font-serif text-[clamp(1.45rem,2.5vw,2.5rem)] leading-[1.2] tracking-[-0.025em] text-white/90">
                    Joining an Engineering College
                </h2>

                {/* Description */}
                <p className="mt-7 max-w-[570px] text-sm leading-8 text-white/70 sm:text-base">
                    A practical guide to evaluating accreditation, autonomy,
                    placements, faculty, campus life and the opportunities
                    that shape your engineering future.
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
                        Your guide to choosing a college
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
                            backgroundImage: `url(${asset("/images/blogs/14122026.webp")})`,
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
                            Explore · Understand · Choose
                        </span>

                        <p className="mt-3 max-w-[350px] font-serif text-2xl leading-snug text-white sm:text-3xl">
                            Your future deserves a thoughtful beginning.
                        </p>

                        <div className="mt-5 h-px w-16 bg-[#D2B87C]" />
                    </div>
                </div>

                {/* Floating edition number */}
                <div className="absolute -bottom-5 -right-3 z-10 flex h-[88px] w-[88px] flex-col items-center justify-center border border-[#D2B87C]/50 bg-[#D2B87C] text-[#20235A] shadow-xl sm:-right-6 sm:h-[105px] sm:w-[105px]">
                    <span className="font-serif text-3xl leading-none sm:text-4xl">
                        02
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

            {/* ARTICLE INTRODUCTION */}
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
                            Things to Consider Before Joining an Engineering College?
                        </h2>

                        <p className="mt-8 max-w-[800px] text-justify text-sm leading-[2] text-[#555D70] sm:text-[15px]">
                            Choosing the right engineering college is very crucial in defining one&apos;s career. It&apos;s not just where you will be spending the next four years, but about the quality of education, exposure, and opportunities you&apos;ll be getting. With that many <a href="https://ncerc.ac.in/" className="text-[#B89552] hover:underline ">engineering colleges in India,</a> and particularly in Kerala, students tend to get overwhelmed when it comes to selecting the right one. To make the right choice, there are some key factors that every student and parent should keep in mind.
                        </p>
                        <p className="mt-5 max-w-[800px] text-justify text-sm leading-[2] text-[#555D70] sm:text-[15px]">
                            Most important thing to consider is, if the college is accredited. Certifications from <a href="https://ncerc.ac.in/" className="text-[#B89552] hover:underline ">AICTE</a>  (All India Council for Technical Education), <a href="https://ncerc.ac.in/" className="text-[#B89552] hover:underline ">NAAC</a> (National Assessment and Accreditation Council), and <a href="https://ncerc.ac.in/" className="text-[#B89552] hover:underline ">NBA</a> (National Board of Accreditation) guarantee that the institute has high levels of academic as well as infrastructural standards. An accredited college guarantees a high-quality learning system and following educational norms at national levels.
                        </p>
                        <p className="mt-5 max-w-[800px] text-justify text-sm leading-[2] text-[#555D70] sm:text-[15px]">
                            Another key consideration is if the college is  <a href="https://ncerc.ac.in/" className="text-[#B89552] hover:underline ">Autonomous</a> colleges have the liberty to frame their own curriculum, hold examinations, and transform their educational structure to keep pace with industry needs. The <a href="https://ncerc.ac.in/" className="text-[#B89552] hover:underline ">autonomy status </a>enables the college to add contemporary, industry-related subjects such as Artificial Intelligence, Data Science, and Internet of Things (IoT), so students can acquire skills that are in great demand in the current job market.
                        </p>
                    </div>

                    <aside className="h-fit border border-[#20235A]/10 bg-white p-7 lg:mt-14 lg:p-8">
                        <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#A4864A]">
                            Article Overview
                        </span>
                        <div className="mt-7 space-y-6">
                            <div className="flex items-start gap-4">
                                <BookOpen className="mt-1 h-5 w-5 shrink-0 text-[#B89552]" />
                                <div>
                                    <p className="text-xs font-semibold text-[#20235A]">Topic</p>
                                    <p className="mt-1 text-xs leading-6 text-[#777D8C]">
                                        Choosing an Engineering College
                                    </p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <GraduationCap className="mt-1 h-5 w-5 shrink-0 text-[#B89552]" />
                                <div>
                                    <p className="text-xs font-semibold text-[#20235A]">Focus</p>
                                    <p className="mt-1 text-xs leading-6 text-[#777D8C]">
                                        Accreditation, Placements & Campus Experience
                                    </p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <CalendarDays className="mt-1 h-5 w-5 shrink-0 text-[#B89552]" />
                                <div>
                                    <p className="text-xs font-semibold text-[#20235A]">College Guide</p>
                                    <p className="mt-1 text-xs leading-6 text-[#777D8C]">
                                        Kerala · Thrissur · Palakkad
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div className="mt-8 border-t border-[#20235A]/10 pt-6">
                            <p className="font-serif text-lg italic leading-relaxed text-[#20235A]">
                                &quot;Make an informed choice. Build a better future.&quot;
                            </p>
                        </div>
                    </aside>
                </div>
            </section>

            {/* ARTICLE BODY + TABLE OF CONTENTS */}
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
                                    <a key={item.id} href={`#${item.id}`} className="group flex gap-4">
                                        <span className="font-serif text-lg text-[#B89552]">{item.number}</span>
                                        <span className="text-xs leading-6 text-[#656B7A] transition-colors group-hover:text-[#A4864A]">
                                            {item.title}
                                        </span>
                                    </a>
                                ))}
                            </div>
                        </div>

                        <div className="mt-12 hidden border border-[#20235A]/10 bg-[#faf7f2] p-6 lg:block">
                            <GraduationCap className="h-7 w-7 text-[#B89552]" />
                            <p className="mt-5 font-serif text-xl text-left text-[#20235A]">
                                Planning your engineering journey?
                            </p>
                            <p className="mt-3 text-xs text-left leading-6 text-[#777D8C]">
                                Discover the academic opportunities available at NCERC.
                            </p>
                            <Link
                                href="/courses"
                                className="mt-5 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.15em] text-[#9B7A3F] hover:text-[#20235A]"
                            >
                                Explore programs <ArrowUpRight size={14} />
                            </Link>
                        </div>
                    </aside>

                    {/* Only this content panel scrolls on desktop */}
                    <div
                        className="min-w-0 lg:h-full lg:overflow-y-auto lg:overscroll-contain lg:scroll-smooth lg:py-12 lg:pr-5 lg:[scrollbar-gutter:stable]"
                        aria-label="Article content"
                    >
                        <article className="min-w-0">
                            {/* 01 — ACCREDITATION */}
                            <section id="accreditation" className="scroll-mt-8">
                                <div className="mb-6 flex items-center gap-4">
                                    <span className="font-serif text-5xl text-[#D2B87C]">01</span>
                                    <div className="h-px flex-1 bg-[#20235A]/10" />
                                </div>

                                <p className="mt-7 text-justify text-sm leading-[2] text-[#555D70] sm:text-[15px]">
                                    Another important factor to consider is Placement facilities and industry collaborations. An excellent engineering college will have a strong placement cell, frequent campus placement drives, active industry collaborations, and a track record of successful alumni in leading companies. One should check the previous placement records of the college, internship facilities, and the nature of companies that frequently recruit from their campus before joining.
                                </p>
                                <p className="mt-5 text-justify text-sm leading-[2] text-[#555D70] sm:text-[15px]">
                                    Faculty and infrastructure is very important while choosing a college. Highly experienced and qualified teachers are essential to provide quality education. Moreover, a college with modern laboratories, state-of-the-art computer systems, research centres, libraries, and innovation centres can greatly improve a student&apos;s learning experience.
                                </p>

                                <div className="my-10 grid gap-0 border border-[#20235A]/10 sm:grid-cols-3">
                                    <div className="bg-[#20235A] p-7">
                                        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#D2B87C]">01 / Approval</span>
                                        <h3 className="mt-4 font-serif text-2xl text-white">AICTE</h3>
                                        <p className="mt-3 text-xs leading-6 text-white/70">
                                            All India Council for Technical Education.
                                        </p>
                                    </div>
                                    <div className="bg-[#faf7f2] p-7">
                                        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#9B7A3F]">02 / Institution</span>
                                        <h3 className="mt-4 font-serif text-2xl text-[#20235A]">NAAC</h3>
                                        <p className="mt-3 text-xs leading-6 text-[#656B7A]">
                                            National Assessment and Accreditation Council.
                                        </p>
                                    </div>
                                    <div className="bg-white p-7">
                                        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#9B7A3F]">03 / Programme</span>
                                        <h3 className="mt-4 font-serif text-2xl text-[#20235A]">NBA</h3>
                                        <p className="mt-3 text-xs leading-6 text-[#656B7A]">
                                            National Board of Accreditation.
                                        </p>
                                    </div>
                                </div>
                            </section>

                            {/* 02 — AUTONOMOUS STATUS */}
                            <section id="autonomous-status" className="mt-24 scroll-mt-8">
                                <div className="mb-6 flex items-center gap-4">
                                    <span className="font-serif text-5xl text-[#D2B87C]">02</span>
                                    <div className="h-px flex-1 bg-[#20235A]/10" />
                                </div>

                                <p className="mt-7 text-justify text-sm leading-[2] text-[#555D70] sm:text-[15px]">
                                    Although academics take precedence, student life and extra-curricular activities are also important. A college experience must incorporate chances for students to engage in technical clubs, cultural festivals, sports, hackathons, and workshops. These events develop students as individuals & also improve their confidence, leadership, and team-working skills.
                                </p>
                                <p className="mt-5 text-justify text-sm leading-[2] text-[#555D70] sm:text-[15px]">
                                    Student feedback and the quality of the alumni network can provide candid information about the actual college life. Talking to existing students or alumni can give you a glimpse into the academic atmosphere, professor support, life on campus, and the difficulties they encountered. An active and good alumni network can also lead to mentorship, networking, and post-graduation job opportunities.
                                </p>

                                <div className="my-10 border-l-[3px] border-[#B89552] bg-[#faf7f2] px-7 py-8 sm:px-10">
                                    <span className="text-[9px] font-bold uppercase tracking-[0.25em] text-[#9B7A3F]">
                                        A point to consider
                                    </span>
                                    <p className="mt-4 font-serif text-xl leading-[1.55] text-[#20235A] sm:text-2xl">
                                        Look beyond the word “autonomous”. Explore how
                                        curriculum flexibility translates into relevant
                                        learning and practical opportunities.
                                    </p>
                                </div>
                            </section>

                            {/* 03 — PLACEMENTS */}
                            <section id="placements" className="mt-24 scroll-mt-8">
                                <div className="mb-6 flex items-center gap-4">
                                    <span className="font-serif text-5xl text-[#D2B87C]">03</span>
                                    <div className="h-px flex-1 bg-[#20235A]/10" />
                                </div>
                                <h2 className="font-serif text-3xl leading-[1.2] tracking-[-0.025em] text-[#20235A] sm:text-[42px]">
                                    Leading Engineering College in Kerala- NCERC
                                </h2>
                                <p className="mt-7 text-justify text-sm leading-[2] text-[#555D70] sm:text-[15px]">
                                    Nehru College of Engineering and Research Centre (Autonomous), <a href="https://ncerc.ac.in/" className="text-[#B89552] hover:underline ">best engineering colleges in Kerala.</a> Thrissur comes out among the <a href="https://ncerc.ac.in/" className="text-[#B89552] hover:underline ">NCERC</a>  With autonomous status, <a href="https://ncerc.ac.in/" className="text-[#B89552] hover:underline ">NCERC</a> adopts a future-driven curriculum that advances as per techno-trends. It is accredited by NAAC, which speaks well of its best learning and quality infrastructure. With recurring placement statistics and affiliations with best companies, NCERC establishes sound career opportunities for its students.
                                </p>
                                <p className="mt-5 text-justify text-sm leading-[2] text-[#555D70] sm:text-[15px]">
                                    The college Is also equipped with experienced faculty, well-stocked labs, and an active campus life that promotes innovation, leadership, and overall growth. From technical activities and industry interactions to research projects and student clubs, NCERC provides a stimulating atmosphere that transcends books.
                                </p>
                                <p className="mt-5 text-justify text-sm leading-[2] text-[#555D70] sm:text-[15px]">
                                    Summing up, choosing the <a href="https://ncerc.ac.in/" className="text-[#B89552] hover:underline ">top engineering college in kerala</a> calls for thoughtful reflection and extensive research. Your list should include accreditation, placement opportunities, faculties, and student life. And if you look for a college that stands tall on all these aspects, <a href="https://ncerc.ac.in/" className="text-[#B89552] hover:underline ">NCERC</a> is one where your dreams about engineering can take flight.
                                </p>
                            </section>









                            {/* CONCLUSION */}
                            <div className="mt-20 border-t border-[#20235A]/10 pt-10">
                                <div className="mb-8 h-[2px] w-14 bg-[#B89552]" />
                                <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#9B7A3F]">
                                    The Takeaway
                                </span>
                                <h3 className="mt-5 font-serif text-3xl leading-tight text-[#20235A] sm:text-4xl">
                                    Your engineering journey begins with an informed decision.
                                </h3>
                                <p className="mt-5 text-justify text-sm leading-[2] text-[#656B7A] sm:text-[15px]">
                                    Choosing an engineering college requires careful
                                    research and comparison. Consider accreditation,
                                    autonomous status, placements, faculty, infrastructure,
                                    student life and the strength of the alumni network.
                                    Speak with students, explore the campus and review
                                    the information that matters to your goals. NCERC
                                    is one of the institutions you can explore as you
                                    consider where your engineering journey could begin.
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
};


