import type { Metadata } from "next";

import SiteHeader from '@/components/header/SiteHeader'
import FooterSection from '@/components/home/FooterSection'
import {
    ArrowUpRight,
    BookOpen,
    GraduationCap,
    Layers3,
    CheckCircle2,
    Clock3,
} from "lucide-react"

export const metadata: Metadata = {
    title: "Best Engineering Course in Kerala | B.Tech Engineering College in Thrissur",

    description:
        " The best engineering courses in Kerala at NCERC, an NAAC-accredited autonomous college and one of the best engineering colleges in Kerala.",

    keywords: [
        "Engineering Courses in Kerala",
        "M.Tech Courses in Kerala",
        "Top Engineering Colleges in Kerala",
        "Engineering Colleges in Kerala",
        "B.Tech Colleges in Thrissur",
        "Best B.Tech Colleges in Thrissur",
    ],

    openGraph: {
        title: "Best Engineering Course in Kerala | B.Tech Engineering College in Thrissur",
        description:
            "Explore engineering courses at NCERC, an NAAC-accredited autonomous engineering college in Kerala, offering B.Tech, M.Tech, MCA and MBA programmes.",
        url: "https://ncerc.ac.in/courses/",
        siteName: "Nehru College of Engineering and Research Centre",
        type: "website",
        images: [
            {
                url: "https://ncerc.ac.in/content/img/ncerc-logo.svg",
                alt: "Nehru College of Engineering and Research Centre",
            },
        ],
    },

    twitter: {
        card: "summary_large_image",
        title: "Best Engineering Course in Kerala | B.Tech Engineering College in Thrissur",
        description:
            "Explore B.Tech, M.Tech, MCA and MBA programmes at NCERC, an NAAC-accredited autonomous engineering college in Kerala.",
        images: ["https://ncerc.ac.in/content/img/ncerc-logo.svg"],
    },
};

const ugCourses = [
    {
        name: "B.Tech Mechatronics Engineering",
        href: "https://ncerc.ac.in/mechatronics-engineering/",
        accredited: true,
    },
    {
        name: "B.Tech Computer Science Engineering",
        href: "https://ncerc.ac.in/computer-science-and-engineering/",
        accredited: true,
    },
    {
        name: "B.Tech Electronics and Communication Engineering",
        href: "https://ncerc.ac.in/electronics-and-communication-engineering/",
        accredited: true,
    },
    {
        name: "B.Tech Electrical and Computer Engineering",
        href: "https://ncerc.ac.in/electrical-and-computer-engineering/",
        accredited: false,
    },
    {
        name: "B.Tech Mechanical Engineering (Industry Integrated)",
        href: "https://ncerc.ac.in/mechanical-engineering-industry-integrated/",
        accredited: false,
    },
    {
        name: "B.Tech Computer Science Engineering (Artificial Intelligence & Machine Learning)",
        href: "https://ncerc.ac.in/cse-aiml",
        accredited: false,
    },
]


const pgCourses = [
    {
        name: "M.Tech Computer Science and Engineering",
        href: "https://ncerc.ac.in/m-tech-computer-science-and-engineering",
    },
    {
        name: "M.Tech Artificial Intelligence & Data Science",
        href: "https://ncerc.ac.in/ai-and-data-science",
    },
    {
        name: "M.Tech Energy Systems",
        href: "https://ncerc.ac.in/energy-system",
    },
    {
        name: "M.Tech VLSI Design",
        href: "https://ncerc.ac.in/visi-design",
    },
]


const additionalCourses = [
    {
        type: "MCA",
        number: "03",
        title: "Master of Computer Applications",
        href: "/mca/",
        accredited: true,
        description:
            "A professional postgraduate programme designed to provide strong theoretical foundations and practical exposure in applied computer science and information technology.",
        eligibility: [
            "Bachelor's Degree with Mathematics at 10+2 level / Graduate Level with minimum 50% marks.",
            "Candidate should have passed the qualifying entrance examination.",
        ],
    },
    {
        type: "MBA",
        number: "04",
        title: "Master of Business Administration",
        href: "/mba",
        accredited: true,
        description:
            "A postgraduate management programme that develops strong foundations in business concepts while building leadership, communication, motivation and negotiation skills.",
        eligibility: [
            "Candidate should have passed a qualifying entrance examination such as KMAT, CMAT or CAT.",
            "Any Degree with 50% marks.",
        ],
    },
]


const page = () => {
    return (
        <>
            <SiteHeader />

            <main className="overflow-hidden bg-[#FAF7F2] text-[#1E1917]">

                {/* =========================================================
                    HERO
                ========================================================= */}

                <section className="relative isolate overflow-hidden bg-[#20235A]">

                    {/* Background Gradient */}
                    <div className="absolute inset-0 -z-10 bg-gradient-to-br from-[#20235A]/95 via-[#20235A]/90 to-[#15183f]/95" />

                    {/* Decorative Circles */}
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -right-32 -top-32 h-72 w-72 rounded-full border border-[#D2B87C]/15"
                    />

                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full border border-[#D2B87C]/10"
                    />

                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute bottom-0 left-0 h-64 w-64 rounded-full border border-[#D2B87C]/10"
                    />

                    {/* Decorative Dots */}
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute right-[12%] top-12 hidden h-32 w-32 opacity-30 lg:block"
                        style={{
                            backgroundImage:
                                "radial-gradient(#D2B87C 1.5px, transparent 1.5px)",
                            backgroundSize: "14px 14px",
                        }}
                    />

                    {/* Hero Content */}
                    <div className="mx-auto max-w-[1280px] px-6 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-20">

                        <div className="grid items-end gap-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-16">

                            {/* Main Heading */}
                            <div>

                                <div className="flex items-center gap-3">
                                    <span className="h-px w-10 shrink-0 bg-[#D2B87C]" />

                                    <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D2B87C]">
                                        Academic Programmes
                                    </span>
                                </div>

                                <h1
                                    id="page-title"
                                    className="m-0 mt-5 max-w-4xl font-display text-[44px] font-semibold leading-[1.03] tracking-[-0.025em] text-white sm:text-[56px] lg:text-[66px]"
                                >
                                    Courses
                                    <span className="block text-[#D2B87C]">
                                        &amp; Programmes.
                                    </span>
                                </h1>

                                <div
                                    aria-hidden="true"
                                    className="mt-6 h-px w-20 bg-[#D2B87C]"
                                />

                                <p className="m-0 mt-6 max-w-2xl text-base leading-8 text-white/70 sm:text-lg">
                                    Explore undergraduate, postgraduate and professional
                                    programmes designed to build strong academic
                                    foundations, practical expertise and industry-ready
                                    skills.
                                </p>

                                {/* Hero Buttons */}
                                <div className="mt-8 flex w-full flex-col gap-3 sm:mt-10 sm:w-auto sm:flex-row sm:flex-wrap">

                                    <a
                                        href="#ug-courses"
                                        className="inline-flex w-full items-center justify-center gap-2 border border-[#D2B87C] bg-[#D2B87C] px-5 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#20235A] transition hover:bg-white sm:w-fit"
                                    >
                                        Explore Courses

                                        <ArrowUpRight className="h-4 w-4" />
                                    </a>

                                    <div className="inline-flex w-full items-center justify-center gap-2 border border-white/15 px-5 py-3 text-xs font-medium uppercase tracking-[0.12em] text-white/55 sm:w-fit">
                                        <GraduationCap className="h-4 w-4 text-[#D2B87C]" />

                                        UG · PG · Professional
                                    </div>

                                </div>

                            </div>

                            {/* Hero Statement */}
                            <div className="max-w-sm border-l-2 border-[#D2B87C] py-2 pl-6">

                                <p className="m-0 text-xs font-semibold uppercase tracking-[0.16em] text-[#D2B87C]">
                                    Learning Beyond Boundaries
                                </p>

                                <h2 className="m-0 mt-4 font-serif text-[30px] font-normal leading-tight text-white">
                                    Knowledge. Skills.
                                    <br />
                                    <span className="italic text-[#D2B87C]">
                                        Opportunities.
                                    </span>
                                </h2>

                                <p className="m-0 mt-4 max-w-[260px] text-sm leading-[1.9] text-white/70">
                                    Building academic excellence through quality
                                    education, practical learning and professional
                                    development.
                                </p>

                            </div>

                        </div>

                    </div>
                </section>



                {/* =========================================================
                    OVERVIEW
                ========================================================= */}
                <section className="border-b border-[#20235A]/10 bg-[#FAF7F2]">

                    <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-6 sm:py-16 lg:grid-cols-[0.75fr_1.25fr] lg:px-8 lg:py-24">

                        <div>

                            <span className="text-xs font-semibold uppercase tracking-[0.24em] text-[#8F7746]">
                                Academic Journey
                            </span>

                            <h2 className="mt-4 max-w-lg font-display text-4xl leading-tight tracking-tight text-[#20235A] sm:text-5xl">
                                Education built around knowledge and opportunity.
                            </h2>

                        </div>

                        <div className="max-w-3xl lg:pt-8">

                            <p className="text-base leading-8 text-[#1E1917]/65">
                                NCERC offers a diverse range of engineering, technology,
                                computer applications and management programmes. Each
                                programme is designed to combine academic knowledge with
                                practical exposure and professional development.
                            </p>

                            <div className="mt-8 grid grid-cols-2 gap-px overflow-hidden border border-[#20235A]/10 bg-[#20235A]/10 sm:grid-cols-4">

                                {[
                                    ["01", "UG Courses"],
                                    ["02", "PG Courses"],
                                    ["03", "MCA"],
                                    ["04", "MBA"],
                                ].map(([number, label]) => (

                                    <div
                                        key={number}
                                        className="bg-white p-5"
                                    >
                                        <span className="text-xs font-bold tracking-[0.12em] text-[#8F7746]">
                                            {number}
                                        </span>

                                        <p className="mt-2 text-sm font-semibold text-[#20235A]">
                                            {label}
                                        </p>
                                    </div>

                                ))}

                            </div>

                        </div>

                    </div>

                </section>


                {/* =========================================================
                    UG COURSES
                ========================================================= */}
                <section
                    id="ug-courses"
                    className="bg-white py-16 sm:py-20 lg:py-28"
                >

                    <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">

                        <div className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr]">

                            <div>

                                <div className="flex h-12 w-12 items-center justify-center border border-[#D2B87C]/60 text-[#8F7746]">
                                    <GraduationCap className="h-5 w-5" />
                                </div>

                                <div className="mt-7">

                                    <span className="text-xs font-semibold uppercase tracking-[0.24em] text-[#8F7746]">
                                        01 — Undergraduate
                                    </span>

                                    <h2 className="mt-4 font-display text-4xl leading-tight text-[#20235A] sm:text-5xl">

                                        B.Tech

                                        <span className="block text-[#8F7746]/70">
                                            Engineering Programmes
                                        </span>

                                    </h2>

                                    <p className="mt-6 text-[15px] leading-8 text-[#1E1917]/65">
                                        Bachelor of Technology is a professional undergraduate
                                        engineering degree programme awarded after four years of
                                        study. It provides students with a strong foundation for
                                        careers in engineering and technology.
                                    </p>

                                </div>

                                <div className="mt-9 border-l-2 border-[#D2B87C] bg-[#FAF7F2] p-6">

                                    <div className="flex items-center gap-2">

                                        <CheckCircle2 className="h-4 w-4 text-[#8F7746]" />

                                        <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#20235A]">
                                            Eligibility
                                        </span>

                                    </div>

                                    <p className="mt-3 text-sm leading-7 text-[#1E1917]/65">
                                        +2 pass with 50% in MPC &amp; qualify in KEAM / JEE.
                                        <br />
                                        For NRI quota: 50% in +2 with MPC.
                                    </p>

                                </div>

                            </div>


                            <div className="border-t border-[#20235A]/10">

                                {ugCourses.map((course, index) => (

                                    <a
                                        key={course.name}
                                        href={course.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="group grid grid-cols-[40px_1fr_auto] items-center gap-3 border-b border-[#20235A]/10 py-6 transition hover:bg-[#FAF7F2] sm:grid-cols-[60px_1fr_auto] sm:gap-4"
                                    >

                                        <span className="text-xs font-semibold tracking-[0.12em] text-[#8F7746]">
                                            0{index + 1}
                                        </span>

                                        <div>

                                            <h3 className="font-display text-xl leading-snug text-[#20235A] transition group-hover:text-[#8F7746] sm:text-2xl">
                                                {course.name}
                                            </h3>

                                            {course.accredited && (
                                                <span className="mt-2 inline-block text-[10px] font-bold uppercase tracking-[0.12em] text-[#8F7746]">
                                                    NBA Accredited
                                                </span>
                                            )}

                                        </div>

                                        <span className="flex h-9 w-9 items-center justify-center border border-[#20235A]/10 text-[#1E1917]/50 transition group-hover:border-[#D2B87C] group-hover:text-[#8F7746] sm:h-10 sm:w-10">

                                            <ArrowUpRight className="h-4 w-4" />

                                        </span>

                                    </a>

                                ))}

                            </div>

                        </div>

                    </div>

                </section>


                {/* =========================================================
                    PG COURSES
                ========================================================= */}
                <section className="bg-[#FAF7F2] py-16 sm:py-20 lg:py-28">

                    <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">

                        <div className="grid gap-12 lg:grid-cols-[1.3fr_0.7fr]">

                            <div className="order-2 lg:order-1">

                                <div className="grid gap-4 sm:grid-cols-2">

                                    {pgCourses.map((course, index) => (

                                        <a
                                            key={course.name}
                                            href={course.href}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="group relative min-h-[190px] border border-[#20235A]/10 bg-white p-7 transition hover:-translate-y-1 hover:border-[#D2B87C]/60 hover:shadow-[0_20px_50px_rgba(32,35,90,0.08)]"
                                        >

                                            <span className="text-xs font-bold tracking-[0.12em] text-[#8F7746]">
                                                0{index + 1}
                                            </span>

                                            <h3 className="mt-8 max-w-xs font-display text-2xl leading-tight text-[#20235A]">
                                                {course.name}
                                            </h3>

                                            <span className="absolute bottom-6 right-6 flex h-9 w-9 items-center justify-center border border-[#20235A]/10 text-[#1E1917]/50 transition group-hover:border-[#D2B87C] group-hover:text-[#8F7746]">

                                                <ArrowUpRight className="h-4 w-4" />

                                            </span>

                                        </a>

                                    ))}

                                </div>

                            </div>


                            <div className="order-1 lg:order-2">

                                <div className="flex h-12 w-12 items-center justify-center border border-[#D2B87C]/60 text-[#8F7746]">
                                    <Layers3 className="h-5 w-5" />
                                </div>

                                <div className="mt-7">

                                    <span className="text-xs font-semibold uppercase tracking-[0.24em] text-[#8F7746]">
                                        02 — Postgraduate
                                    </span>

                                    <h2 className="mt-4 font-display text-4xl leading-tight text-[#20235A] sm:text-5xl">

                                        M.Tech

                                        <span className="block text-[#8F7746]/70">
                                            Advanced Engineering
                                        </span>

                                    </h2>

                                    <p className="mt-6 text-[15px] leading-8 text-[#1E1917]/65">
                                        M.Tech is a professional postgraduate engineering degree
                                        designed around specialised technical knowledge, practical
                                        exposure and research-oriented learning.
                                    </p>

                                    <div className="mt-8 border-l-2 border-[#D2B87C] bg-white p-6">

                                        <div className="flex items-center gap-2">

                                            <CheckCircle2 className="h-4 w-4 text-[#8F7746]" />

                                            <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#20235A]">
                                                Eligibility
                                            </span>

                                        </div>

                                        <p className="mt-3 text-sm leading-7 text-[#1E1917]/65">
                                            B.Tech with 60%.
                                        </p>

                                    </div>

                                </div>

                            </div>

                        </div>

                    </div>

                </section>


                {/* =========================================================
                    MCA + MBA
                ========================================================= */}
                <section className="bg-white py-16 sm:py-20 lg:py-28">

                    <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">

                        <div className="mb-14 max-w-2xl">

                            <span className="text-xs font-semibold uppercase tracking-[0.24em] text-[#8F7746]">
                                03 — Professional Programmes
                            </span>

                            <h2 className="mt-4 font-display text-4xl leading-tight text-[#20235A] sm:text-5xl">

                                Beyond engineering,

                                <span className="block text-[#8F7746]/70">
                                    broader career pathways.
                                </span>

                            </h2>

                        </div>


                        <div className="grid gap-6 lg:grid-cols-2">

                            {additionalCourses.map((course) => (

                                <article
                                    key={course.type}
                                    className="group relative overflow-hidden border border-[#20235A]/10 bg-[#FAF7F2]"
                                >

                                    <span className="pointer-events-none absolute -right-3 -top-10 font-display text-[180px] leading-none text-[#20235A]/[0.04]">
                                        {course.number}
                                    </span>

                                    <div className="relative p-8 sm:p-10 lg:p-12">

                                        <div className="flex items-start justify-between gap-5">

                                            <div>

                                                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#8F7746]">
                                                    {course.type}
                                                </span>

                                                <h3 className="mt-4 max-w-md font-display text-3xl leading-tight text-[#20235A] sm:text-4xl">
                                                    {course.title}
                                                </h3>

                                            </div>

                                            <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-[#D2B87C]/60 text-[#8F7746]">

                                                <BookOpen className="h-5 w-5" />

                                            </div>

                                        </div>

                                        <div className="mt-7 h-px bg-[#20235A]/10" />

                                        <p className="mt-7 max-w-xl text-sm leading-7 text-[#1E1917]/65">
                                            {course.description}
                                        </p>

                                        <div className="mt-8">

                                            <div className="mb-4 flex items-center gap-2">

                                                <CheckCircle2 className="h-4 w-4 text-[#8F7746]" />

                                                <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#20235A]">
                                                    Eligibility
                                                </span>

                                            </div>

                                            <ul className="space-y-3">

                                                {course.eligibility.map((item) => (

                                                    <li
                                                        key={item}
                                                        className="flex gap-3 text-sm leading-6 text-[#1E1917]/65"
                                                    >

                                                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D2B87C]" />

                                                        <span>
                                                            {item}
                                                        </span>

                                                    </li>

                                                ))}

                                            </ul>

                                        </div>

                                        <a
                                            href={course.href}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="mt-9 inline-flex items-center gap-3 border-b border-[#D2B87C] pb-2 text-xs font-bold uppercase tracking-[0.12em] text-[#20235A]"
                                        >

                                            Explore Programme

                                            <ArrowUpRight className="h-4 w-4 text-[#8F7746]" />

                                        </a>

                                    </div>

                                </article>

                            ))}

                        </div>

                    </div>

                </section>


                {/* =========================================================
                    QUICK ELIGIBILITY
                ========================================================= */}
                <section className="border-y border-[#20235A]/30 bg-[#20235A]">

                    <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-6 sm:py-16 lg:grid-cols-[0.8fr_1.2fr] lg:px-8 lg:py-20">

                        <div>

                            <span className="text-xs font-semibold uppercase tracking-[0.24em] text-[#D2B87C]">
                                Admission Snapshot
                            </span>

                            <h2 className="mt-4 font-display text-3xl leading-tight text-white sm:text-4xl">

                                Choose the programme

                                <span className="text-[#D2B87C]">
                                    {" "}that fits your goals.
                                </span>

                            </h2>

                        </div>


                        <div className="grid gap-px border border-white/10 bg-white/10 sm:grid-cols-3">

                            <div className="bg-[#20235A] p-6">

                                <GraduationCap className="h-5 w-5 text-[#D2B87C]" />

                                <p className="mt-5 text-xs font-semibold uppercase tracking-[0.12em] text-white/50">
                                    Undergraduate
                                </p>

                                <p className="mt-2 font-display text-2xl text-white">
                                    B.Tech
                                </p>

                            </div>


                            <div className="bg-[#20235A] p-6">

                                <Clock3 className="h-5 w-5 text-[#D2B87C]" />

                                <p className="mt-5 text-xs font-semibold uppercase tracking-[0.12em] text-white/50">
                                    Postgraduate
                                </p>

                                <p className="mt-2 font-display text-2xl text-white">
                                    M.Tech
                                </p>

                            </div>


                            <div className="bg-[#20235A] p-6">

                                <BookOpen className="h-5 w-5 text-[#D2B87C]" />

                                <p className="mt-5 text-xs font-semibold uppercase tracking-[0.12em] text-white/50">
                                    Professional
                                </p>

                                <p className="mt-2 font-display text-2xl text-white">
                                    MCA / MBA
                                </p>

                            </div>

                        </div>

                    </div>

                </section>


                {/* =========================================================
                    FINAL CTA
                ========================================================= */}
                <section className="bg-[#FAF7F2]">
                    <div className="mx-auto max-w-7xl px-5 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
                        <div className="flex flex-col justify-between gap-8 border-t border-[#20235A]/10 pt-8 md:flex-row md:items-end">

                            <div>
                                <span className="text-xs font-semibold uppercase tracking-[0.24em] text-[#8F7746]">
                                    Start Your Journey
                                </span>

                                <h2 className="mt-3 max-w-2xl font-display text-4xl leading-tight text-[#20235A] sm:text-5xl">
                                    Find the programme that can shape your future.
                                </h2>
                            </div>

                            <a
                                href="/admission/admission-center"
                                className="inline-flex w-full shrink-0 items-center justify-center gap-3 bg-[#20235A] px-6 py-4 text-xs font-bold uppercase tracking-[0.12em] text-white transition hover:bg-[#D2B87C] hover:text-[#20235A] md:w-fit"
                            >
                                Admissions

                                <ArrowUpRight className="h-4 w-4" />
                            </a>

                        </div>
                    </div>
                </section>

            </main>

            <FooterSection />
        </>
    )
}

export default page