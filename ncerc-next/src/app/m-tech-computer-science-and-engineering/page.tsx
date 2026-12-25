import SiteHeader from "@/components/header/SiteHeader";
import FooterSection from "@/components/home/FooterSection";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import {
    ArrowRight,
    ArrowUpRight,
    Binary,
    BookOpen,
    BrainCircuit,
    Cpu,
    Database,
    Network,
    Search,
} from "lucide-react";
import React from "react";
import { asset } from "@/lib/asset";
export const metadata: Metadata = {
    title: "Best CSE Colleges in Kerala | M.Tech CSE Colleges in Kerala",

    description:
        "NCERC is among the Best M.Tech CSE colleges in Kerala, Kerala, with advanced learning in algorithms, DBMS, computer networks, data mining, AI and emerging computing technologies.",

    keywords: [
        "M.Tech Computer Science College in Thrissur",
        "M.Tech CSE College in Kerala",
        "Best M.Tech CSE College in Kerala",
        "M.Tech CSE Colleges in thrissur",
        "Best M.Tech CSE Colleges in Kerala",
        "Best college for M.Tech CSE Colleges in Kerala"
    ],

    alternates: {
        canonical: "https://ncerc.ac.in/m-tech-computer-science-and-engineering",
    },

    openGraph: {
        title: "Best CSE Colleges in Kerala | M.Tech CSE Colleges in Kerala - NCERC",
        description:
            "Explore M.Tech Computer Science and Engineering at NCERC, Kerala, with advanced learning in algorithms, DBMS, computer networks, data mining, AI and emerging computing technologies.",
        url: "https://ncerc.ac.in/m-tech-computer-science-and-engineering",
        siteName: "Nehru College of Engineering and Research Centre",
        locale: "en_IN",
        type: "website",
        images: [
            {
                url: "https://ncerc.ac.in/images/department/mtech-cse/hero.jpg",
                width: 1200,
                height: 630,
                alt: "M.Tech Computer Science and Engineering at NCERC",
            },
        ],
    },

    twitter: {
        card: "summary_large_image",
        title: "Best M.Tech CSE Colleges in Kerala | NCERC",
        description:
            "Discover advanced M.Tech Computer Science and Engineering education at NCERC, Kerala.",
        images: [
            "https://ncerc.ac.in/images/department/mtech-cse/hero.jpg",
        ],
    },

    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
        },
    },
};
const MTechCSEPage = () => {
    const curriculumAreas = [
        "Advances in Operating Systems",
        "Advances in DBMS",
        "Computer Systems Performance Analysis",
        "Formal Models in Computer Science",
        "Advanced Algorithms",
        "Advances in Computer Architecture",
        "Computer Networks",
        "Optical Networks",
    ];

    const researchAreas = [
        {
            title: "Natural Language Processing",
            icon: BrainCircuit,
        },
        {
            title: "Data Mining & Business Intelligence",
            icon: Database,
        },
        {
            title: "Image Processing",
            icon: Search,
        },
        {
            title: "Clustering",
            icon: Binary,
        },
        {
            title: "Multi-core Processing",
            icon: Cpu,
        },
        {
            title: "High Performance Computing",
            icon: Network,
        },
    ];

    return (
        <>
            <SiteHeader />

            <main className="bg-[#FAF7F2] text-[#1E1917]">
                {/* =========================================================
            HERO
        ========================================================== */}
                <section className="relative overflow-hidden bg-[#20235A]">
                    <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16">
                        <div className="grid min-h-[680px] items-stretch lg:grid-cols-[1fr_0.82fr]">
                            {/* Hero Content */}
                            <div className="flex flex-col justify-center py-20 lg:py-28 lg:pr-16">
                                <div className="mb-8 flex items-center gap-4">
                                    <span className="h-px w-12 bg-[#D2B87C]" />

                                    <span className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#D2B87C]">
                                        Postgraduate Programme
                                    </span>
                                </div>

                                <h1 className="max-w-4xl font-serif text-[46px] leading-[0.98] tracking-[-0.035em] text-white sm:text-[60px] lg:text-[70px] xl:text-[78px]">
                                    M.Tech.
                                    <span className="block text-[#D2B87C]">
                                        Computer Science
                                    </span>
                                    <span className="block">& Engineering</span>
                                </h1>

                                <p className="mt-8 max-w-2xl text-[16px] leading-8 text-white/70 sm:text-[17px] hyphens-auto">
                                    An advanced-level postgraduate programme designed to develop expertise in efficient computing, resource optimisation, advanced computer systems and emerging technologies. Established in 2011, the programme prepares students for research-driven problem-solving, making NCERC a choice to consider among M.Tech CSE colleges in Kerala.
                                </p>

                                <div className="mt-10 flex flex-wrap items-center gap-5">
                                    <Link
                                        href="#about"
                                        className="group inline-flex items-center gap-3 bg-[#D2B87C] px-6 py-4 text-sm font-semibold text-[#20235A] transition hover:bg-white"
                                    >
                                        Explore Programme
                                        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                                    </Link>

                                    <div className="flex items-center gap-3 text-sm text-white/55">
                                        <span className="h-2 w-2 rounded-full bg-[#D2B87C]" />
                                        Established in 2011
                                    </div>
                                </div>
                            </div>

                            {/* Hero Image */}
                            <div className="relative min-h-[430px] w-full overflow-hidden lg:min-h-full">
                                <Image
                                    src={asset("/images/dpt/Mtech-Cse/Mtech_Cse_Hero_Img.webp")}
                                    alt="Advanced computer science and technology"
                                    fill
                                    priority
                                    sizes="(max-width: 1024px) 100vw, 45vw"
                                    className="object-cover"
                                />

                                <div className="absolute inset-0 bg-gradient-to-r from-[#20235A] via-[#20235A]/30 to-transparent lg:from-[#20235A] lg:via-[#20235A]/10 lg:to-transparent" />

                                <div className="absolute bottom-8 left-8 right-8 hidden border border-white/20 bg-[#20235A]/75 p-6 backdrop-blur-md sm:left-10 sm:right-10 sm:p-7 lg:block">
                                    <div className="flex items-start justify-between gap-5">
                                        <div>
                                            <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#D2B87C]">
                                                Programme Focus
                                            </span>

                                            <p className="mt-3 max-w-sm font-serif text-[23px] leading-tight text-white text-left">
                                                Advanced computing, systems, algorithms & research.
                                            </p>
                                        </div>

                                        <Cpu className="mt-1 h-6 w-6 shrink-0 text-[#D2B87C]" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="h-px bg-[#D2B87C]/20" />
                </section>

                {/* =========================================================
            PROGRAMME INTRO
        ========================================================== */}
                <section
                    id="about"
                    className="mx-auto max-w-[1440px] px-6 py-20 sm:px-10 lg:px-16 lg:py-28"
                >
                    <div className="grid gap-12 lg:grid-cols-[0.65fr_1.35fr] lg:gap-24">
                        <div>
                            <div className="flex items-center gap-3">
                                <BookOpen className="h-5 w-5 text-[#8F7746]" />

                                <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#8F7746]">
                                    About the Programme
                                </span>
                            </div>

                            <div className="mt-7 h-px w-full bg-[#20235A]/10" />

                            <div className="mt-7 flex items-center gap-3">
                                <span className="font-serif text-5xl text-[#20235A]">
                                    2011
                                </span>

                                <span className="max-w-[100px] text-[10px] font-semibold uppercase leading-4 tracking-[0.16em] text-[#1E1917]/45">
                                    Programme Established
                                </span>
                            </div>
                        </div>

                        <div>
                            <h2 className="max-w-4xl font-serif text-[38px] leading-[1.08] tracking-[-0.025em] text-[#20235A] sm:text-[48px] lg:text-[56px]">
                                Building deeper expertise for the next generation of computing.
                            </h2>

                            <div className="mt-8 space-y-6 text-[16px] leading-8 text-[#1E1917]/65 sm:text-[17px] ">
                                <p>
                                    The Department of Computer Science and Engineering at NCERC offers an M.Tech programme, making it a notable option for students exploring an M.Tech Computer Science College in Thrissur. Established in 2011, the programme focuses on efficient computing, resource optimisation and emerging technologies.
                                </p>

                                <p>
                                    Its curriculum integrates computer hardware, software, algorithms, data management and simulation, while providing research opportunities in Natural Language Processing, Data Mining, Image Processing and High-Performance Computing.

                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* =========================================================
            PROGRAMME PERSPECTIVE
        ========================================================== */}
                <section className="bg-[#F2EFE8]">
                    <div className="mx-auto max-w-[1440px] px-6 py-20 sm:px-10 lg:px-16 lg:py-28">
                        <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:items-center lg:gap-24">
                            <div>
                                <div className="mb-5 flex items-center gap-3">
                                    <span className="h-px w-10 bg-[#8F7746]" />

                                    <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#8F7746]">
                                        Academic Direction
                                    </span>
                                </div>

                                <h2 className="max-w-2xl font-serif text-[40px] leading-[1.06] tracking-[-0.025em] text-[#20235A] sm:text-[52px]">
                                    From advanced algorithms to high-performance computing.
                                </h2>

                                <p className="mt-7 max-w-xl text-[16px] leading-8 text-[#1E1917]/65">
                                    The M.Tech CSE curriculum combines theoretical knowledge with hands-on learning in Advanced Operating Systems, DBMS, Computer Architecture, Algorithms, Computer Networks and Systems Performance Analysis. Designed for students exploring an M.Tech CSE College in Kerala, the programme builds expertise in resource optimisation, efficient computing and emerging technologies.
                                </p>
                            </div>

                            <div className="grid gap-px overflow-hidden border border-[#20235A]/10 bg-[#20235A]/10 sm:grid-cols-2">
                                {[
                                    {
                                        number: "01",
                                        title: "Advanced Systems",
                                        text: "Understanding computing architectures, operating systems and system performance.",
                                    },
                                    {
                                        number: "02",
                                        title: "Algorithms",
                                        text: "Developing deeper expertise in advanced algorithms and formal computational models.",
                                    },
                                    {
                                        number: "03",
                                        title: "Data & Intelligence",
                                        text: "Exploring databases, data management and emerging computational applications.",
                                    },
                                    {
                                        number: "04",
                                        title: "Networks",
                                        text: "Building knowledge across computer and optical networking technologies.",
                                    },
                                ].map((item) => (
                                    <div
                                        key={item.number}
                                        className="bg-white p-7 sm:p-8"
                                    >
                                        <span className="font-serif text-sm text-[#8F7746]">
                                            {item.number}
                                        </span>

                                        <h3 className="mt-5 font-serif text-[25px] leading-tight text-[#20235A]">
                                            {item.title}
                                        </h3>

                                        <p className="mt-4 text-sm leading-7 text-[#1E1917]/55">
                                            {item.text}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* =========================================================
            CURRICULUM
        ========================================================== */}
                <section className="mx-auto max-w-[1440px] px-6 py-20 sm:px-10 lg:px-16 lg:py-28">
                    <div className="grid gap-12 lg:grid-cols-[0.72fr_1.28fr] lg:gap-24">
                        <div>
                            <div className="sticky top-28">
                                <div className="flex items-center gap-3">
                                    <span className="h-px w-10 bg-[#8F7746]" />

                                    <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#8F7746]">
                                        Curriculum Focus
                                    </span>
                                </div>

                                <h2 className="mt-6 font-serif text-[40px] leading-[1.05] tracking-[-0.025em] text-[#20235A] sm:text-[50px]">
                                    Advanced Computing and Specialised Learning
                                </h2>

                                <p className="mt-6 max-w-md text-[15px] leading-8 text-[#1E1917]/60">
                                    As part of the M.Tech CSE programme at an emerging M.Tech CSE College in Kerala, students gain theoretical and practical expertise in Advanced Operating Systems, DBMS, Algorithms, Computer Architecture, Computer Networks, Optical Networks and Computer Systems Performance Analysis.
                                </p>

                                <div className="mt-9 inline-flex items-center gap-3 border border-[#20235A]/15 px-5 py-3">
                                    <Cpu className="h-4 w-4 text-[#8F7746]" />

                                    <span className="text-xs font-semibold uppercase tracking-[0.15em] text-[#20235A]">
                                        {curriculumAreas.length} Core Areas
                                    </span>
                                </div>
                            </div>
                        </div>

                        <div className="border-t border-[#20235A]/15">
                            {curriculumAreas.map((area, index) => (
                                <div
                                    key={area}
                                    className="group flex items-center justify-between gap-6 border-b border-[#20235A]/15 py-6 sm:py-7"
                                >
                                    <div className="flex items-center gap-6">
                                        <span className="font-serif text-sm text-[#8F7746]">
                                            {String(index + 1).padStart(2, "0")}
                                        </span>

                                        <h3 className="font-serif text-[22px] leading-tight text-[#20235A] transition-colors duration-300 group-hover:text-[#8F7746] sm:text-[26px]">
                                            {area}
                                        </h3>
                                    </div>

                                    <ArrowUpRight className="h-5 w-5 shrink-0 text-[#20235A]/25 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#8F7746]" />
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* =========================================================
            RESEARCH
        ========================================================== */}

                <section className="relative overflow-hidden bg-[#20235A]">
                    <div className="pointer-events-none absolute -right-32 -top-32 h-[450px] w-[450px] rounded-full border border-white/[0.06]" />
                    <div className="pointer-events-none absolute -right-20 -top-20 h-[330px] w-[330px] rounded-full border border-white/[0.06]" />

                    <div className="relative mx-auto max-w-[1440px] px-6 py-20 sm:px-10 lg:px-16 lg:py-28">

                        {/* Heading */}
                        <div className="grid gap-8 border-b border-white/15 pb-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-end lg:gap-20 lg:pb-16">

                            <div>
                                <div className="mb-7 flex items-center gap-3">
                                    <span className="h-px w-10 bg-[#D2B87C]" />

                                    <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#D2B87C]">
                                        Areas of Research
                                    </span>
                                </div>

                                <h2 className="max-w-3xl font-serif text-[38px] font-normal leading-[1.1] tracking-[-0.025em] text-white sm:text-5xl lg:text-[60px]">
                                    Exploring the Frontiers of
                                    <span className="text-[#D2B87C]"> Computer Science.</span>
                                </h2>
                            </div>

                            <div className="lg:pb-2">
                                <p className="max-w-xl text-[14px] leading-7 text-white/65 sm:text-base sm:leading-8">
                                    At an M.Tech Computer Science College in Thrissur, research opportunities help students explore emerging fields such as Natural Language Processing, Data Mining and Business Intelligence, Image Processing, Clustering, Multi-core Processing and High-Performance Computing through practical projects and research-driven applications.
                                </p>
                            </div>
                        </div>

                        {/* Research Areas */}
                        <div className="grid gap-0 sm:grid-cols-2 lg:grid-cols-3">
                            {researchAreas.map((area, index) => {
                                const Icon = area.icon;

                                return (
                                    <div
                                        key={area.title}
                                        className="group relative flex min-h-[220px] flex-col justify-between border-b border-white/15 py-8 sm:px-7 sm:py-9 lg:min-h-[245px] lg:px-9 lg:py-10 lg:[&:nth-child(3n+1)]:pl-0 lg:[&:nth-child(3n)]:pr-0 lg:[&:nth-child(3n+2)]:border-l lg:[&:nth-child(3n+2)]:border-white/15 lg:[&:nth-child(3n+2)]:pl-9 lg:[&:nth-child(3n)]:border-l lg:[&:nth-child(3n)]:border-white/15"
                                    >
                                        <div className="flex items-start justify-between">
                                            <div className="flex h-12 w-12 items-center justify-center border border-[#D2B87C]/35 transition-colors duration-300 group-hover:bg-[#D2B87C]">
                                                <Icon className="h-5 w-5 text-[#D2B87C] transition-colors duration-300 group-hover:text-[#20235A]" />
                                            </div>

                                            <span className="font-serif text-[30px] text-white/20 transition-colors duration-300 group-hover:text-[#D2B87C]">
                                                {String(index + 1).padStart(2, "0")}
                                            </span>
                                        </div>

                                        <div className="mt-10">
                                            <h3 className="max-w-sm font-serif text-[23px] leading-snug text-white transition-colors duration-300 group-hover:text-[#D2B87C] sm:text-[25px]">
                                                {area.title}
                                            </h3>

                                            <div className="mt-5 h-px w-8 bg-[#D2B87C]/50 transition-all duration-300 group-hover:w-16" />
                                        </div>
                                    </div>
                                );
                            })}
                        </div>

                        {/* Bottom Accent */}
                        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-7">
                            <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/40">
                                Research · Innovation · Advanced Computing
                            </span>

                            <span className="text-xs text-[#D2B87C]">
                                M.Tech Computer Science
                            </span>
                        </div>
                    </div>
                </section>


                {/* =========================================================
            RESEARCH STATEMENT
        ========================================================== */}
                <section className="mx-auto max-w-[1440px] px-6 py-20 sm:px-10 lg:px-16 lg:py-28">
                    <div className="border-t border-[#20235A]/15 pt-12 lg:pt-16">
                        <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:items-start lg:gap-24">
                            <div>
                                <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#8F7746]">
                                    The M.Tech. Perspective
                                </span>
                            </div>

                            <div>
                                <blockquote className="max-w-5xl font-serif text-[32px] leading-[1.16] tracking-[-0.02em] text-[#20235A] sm:text-[42px] lg:text-[50px]">
                                    “Efficient computing begins where advanced knowledge meets
                                    the ability to solve complex problems.”
                                </blockquote>

                                <div className="mt-8 flex items-center gap-4">
                                    <span className="h-px w-12 bg-[#D2B87C]" />
                                    <span className="text-sm text-[#1E1917]/50">
                                        Advanced Computer Science & Engineering
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>



            </main>

            <FooterSection />
        </>
    );
};

export default MTechCSEPage;