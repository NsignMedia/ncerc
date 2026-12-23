"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
    ArrowUpRight,
    BriefcaseBusiness,
    ChevronRight,
    Handshake,
    Lightbulb,
    Target,
    TrendingUp,
    Users,
} from "lucide-react";

import SiteHeader from "@/components/header/SiteHeader";
import FooterSection from "@/components/home/FooterSection";
import { asset } from "@/lib/asset";

const RECRUITERS_BASE = asset("/images/placements/placement-status");
const placementStats = [
    {
        value: "435+",
        label: "Offers",
        icon: BriefcaseBusiness,
    },
    {
        value: "30+",
        label: "Companies",
        icon: Handshake,
    },
    {
        value: "18 Lakhs",
        label: "Highest Salary",
        icon: TrendingUp,
    },
    {
        value: "3 Lakhs",
        label: "Average Salary / Annum",
        icon: Target,
    },
];

const philosophy = [
    {
        number: "01",
        title: "Create",
        description:
            "Fostering innovation, critical thinking, and problem-solving abilities among students.",
        icon: Lightbulb,
    },
    {
        number: "02",
        title: "Collaborate",
        description:
            "Building meaningful partnerships with industry leaders, organizations, and professionals to co-create learning experiences and opportunities.",
        icon: Handshake,
    },
    {
        number: "03",
        title: "Compensate",
        description:
            "Ensuring students are not only employable but also rewarded with career opportunities that match their skills and potential.",
        icon: TrendingUp,
    },
];

const recruiters = [
    {
        name: "Prime",
        image: `${RECRUITERS_BASE}/PRIME.webp `,
    },
    {
        name: "Renex",
        image: `${RECRUITERS_BASE}/RENEX.webp  `,
    },
    {
        name: "Rialto",
        image: `${RECRUITERS_BASE}/RIALTO.webp  `,
    },
    {
        name: "We Guide",
        image: `${RECRUITERS_BASE}/WE-GUIDE-copy.webp  `,
    },
    {
        name: "Wipro",
        image: `${RECRUITERS_BASE}/WIPRO.webp  `,
    },
    {
        name: "Acutro",
        image: `${RECRUITERS_BASE}/Acutro.webp  `,
    },
    {
        name: "Atos",
        image: `${RECRUITERS_BASE}/Atos.webp `,
    },
    {
        name: "Averixis Solution",
        image: `${RECRUITERS_BASE}/AVERIXIS SOLUTION-01.webp  `,
    },
    {
        name: "Bonfiglioli",
        image: `${RECRUITERS_BASE}/Bonfiglioli.webp  `,
    },
    {
        name: "Codeyoung",
        image: `${RECRUITERS_BASE}/CODEYOUNG.webp  `,
    },
    {
        name: "Corizo",
        image: `${RECRUITERS_BASE}/Corizo.webp  `,
    },
    {
        name: "Genz Educate Wing",
        image: `${RECRUITERS_BASE}/Genz-educate-wing.webp  `,
    },
    {
        name: "Glowlogics",
        image: `${RECRUITERS_BASE}/glowlogics.webp  `,
    },
    {
        name: "Gurit",
        image: `${RECRUITERS_BASE}/Gurit.webp  `,
    },
    {
        name: "Hykon",
        image: `${RECRUITERS_BASE}/Hykon.webp  `,
    },
    {
        name: "John Deere",
        image: `${RECRUITERS_BASE}/John-deere.webp  `,
    },
    {
        name: "Pentagon",
        image: `${RECRUITERS_BASE}/PentagonLogo.webp`,
    },
    {
        name: "Qspider",
        image: `${RECRUITERS_BASE}/Qspider.webp `,
    },
    {
        name: "SFO",
        image: `${RECRUITERS_BASE}/SFO.webp  `,
    },
    {
        name: "Speridians",
        image: `${RECRUITERS_BASE}/Speridians.webp `,
    },
    {
        name: "TCS",
        image: `${RECRUITERS_BASE}/TCS.webp  `,
    },
    {
        name: "Unlox",
        image: `${RECRUITERS_BASE}/Unlox.webp `,
    },
    {
        name: "Valeo",
        image: `${RECRUITERS_BASE}/Valeo.webp `,
    },
    {
        name: "Victory Ads",
        image: `${RECRUITERS_BASE}/Victory-Ads.webp `,
    },
    {
        name: "VIVNOVATIONS",
        image: `${RECRUITERS_BASE}/VIVNOVATIONS.webp  `,
    },
    {
        name: "Wogletech",
        image: `${RECRUITERS_BASE}/wogletech.webp `,
    },
    {
        name: "Zone",
        image: `${RECRUITERS_BASE}/Zone.webp  `,
    },
];

export default function PlacementStatusPage() {
    return (
        <>
            <SiteHeader />

            <main className="bg-[#faf7f2] text-[#20235A]">

                {/* =====================================================
                    HERO
                ===================================================== */}


                <section className="relative isolate overflow-hidden bg-[#20235A]">
                    {/* Background gradient */}
                    <div className="absolute inset-0 -z-10 bg-gradient-to-br from-[#20235A]/95 via-[#20235A]/90 to-[#15183f]/95" />

                    {/* Decorative circles */}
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

                    {/* Decorative dots */}
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute right-[12%] top-12 hidden h-32 w-32 opacity-30 lg:block"
                        style={{
                            backgroundImage:
                                "radial-gradient(#D2B87C 1.5px, transparent 1.5px)",
                            backgroundSize: "14px 14px",
                        }}
                    />

                    {/* Hero content */}
                    <div className="mx-auto max-w-[1280px] px-6 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-20">

                        {/* Breadcrumb */}
                        <div className="mb-10 flex items-center gap-2 text-xs sm:mb-12">
                            <Link
                                href="/"
                                className="text-white/40 transition-colors hover:text-[#D2B87C]"
                            >
                                Home
                            </Link>

                            <ChevronRight size={13} className="text-white/20" />

                            <span className="text-[#D2B87C]">
                                Placements
                            </span>
                        </div>

                        <div className="grid items-end gap-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-16">

                            {/* Main heading */}
                            <div>
                                <div className="flex items-center gap-3">
                                    <span className="h-px w-10 shrink-0 bg-[#D2B87C]" />

                                    <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D2B87C]">
                                        NCP &amp; IR
                                    </span>
                                </div>

                                <h1
                                    id="page-title"
                                    className="m-0 mt-5 max-w-4xl font-display text-[44px] font-semibold leading-[1.03] tracking-[-0.025em] text-white sm:text-[56px] lg:text-[66px]"
                                >
                                    From Campus
                                    <span className="block text-[#D2B87C]">
                                        to Corporate.
                                    </span>
                                </h1>

                                <div
                                    aria-hidden="true"
                                    className="mt-6 h-px w-20 bg-[#D2B87C]"
                                />

                                <p className="m-0 mt-6 max-w-2xl text-base leading-8 text-white/70 sm:text-lg">
                                    Building industry-ready professionals through training,
                                    mentorship, industry engagement and meaningful career
                                    opportunities.
                                </p>
                            </div>

                            {/* Hero statement */}
                            <div className="max-w-sm border-l-2 border-[#D2B87C] py-2 pl-6">

                                <p className="m-0 text-xs font-semibold uppercase tracking-[0.16em] text-[#D2B87C]">
                                    Placement Status
                                </p>

                                <h2 className="m-0 mt-4 font-serif text-[30px] font-normal leading-tight text-white">
                                    Careers Begin.
                                    <br />
                                    <span className="italic text-[#D2B87C]">
                                        Futures Take Shape.
                                    </span>
                                </h2>

                                <p className="m-0 mt-4 max-w-[260px] text-sm leading-[1.9] text-white/70">
                                    2025–26 Academic Year
                                </p>

                                {/* Placement statistics */}
                                <div className="mt-7 flex items-center gap-6">

                                    <div>
                                        <span className="block font-serif text-3xl text-white">
                                            435+
                                        </span>

                                        <span className="mt-1 block text-[9px] uppercase tracking-[0.18em] text-white/45">
                                            Offers
                                        </span>
                                    </div>

                                    <div className="h-10 w-px bg-white/15" />

                                    <div>
                                        <span className="block font-serif text-3xl text-[#D2B87C]">
                                            18L
                                        </span>

                                        <span className="mt-1 block text-[9px] uppercase tracking-[0.18em] text-white/45">
                                            Highest
                                        </span>
                                    </div>

                                </div>
                            </div>
                        </div>
                    </div>
                </section>




                {/* =====================================================
                    PLACEMENT STATISTICS
                ===================================================== */}
                <section className="border-b border-[#20235A]/10 bg-white">

                    <div className="mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-14">

                        <div className="grid sm:grid-cols-2 lg:grid-cols-4">

                            {placementStats.map((stat, index) => {

                                const Icon = stat.icon;

                                return (
                                    <div
                                        key={stat.label}
                                        className={`group px - 5 py - 8 sm: px - 7 lg: py - 10 ${index !== placementStats.length - 1
                                            ? "border-b border-[#20235A]/10 lg:border-b-0 lg:border-r"
                                            : ""
                                            } `}
                                    >

                                        <div className="flex items-start justify-between">

                                            <Icon
                                                size={19}
                                                strokeWidth={1.5}
                                                className="text-[#D2B87C]"
                                            />

                                            <span className="text-[9px] text-[#20235A]/25">
                                                2025–26
                                            </span>

                                        </div>


                                        <div className="mt-7">

                                            <span className="block font-serif text-3xl text-[#20235A] sm:text-4xl">
                                                {stat.value}
                                            </span>

                                            <span className="mt-2 block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#20235A]/40">
                                                {stat.label}
                                            </span>

                                        </div>

                                    </div>
                                );
                            })}

                        </div>

                    </div>

                </section>


                {/* =====================================================
                    ABOUT NCP & IR
                ===================================================== */}
                <section className="mx-auto max-w-[1400px] px-6 py-16 sm:px-10 lg:px-14 lg:py-24">

                    <div className="grid gap-12 lg:grid-cols-[280px_1fr]">

                        <div>

                            <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#D2B87C]">
                                01 / NCP & IR
                            </span>

                            <div className="mt-5 h-px w-12 bg-[#20235A]/15" />

                            <p className="mt-6 max-w-xs text-sm leading-7 text-[#20235A]/45">
                                Nehru Centre for Placement & Industry Relations
                                serves as a strategic bridge between academia
                                and industry.
                            </p>

                        </div>


                        <div className="max-w-4xl">

                            <h2 className="font-serif text-3xl leading-tight sm:text-4xl lg:text-5xl">
                                Preparing students for the world beyond the
                                classroom.
                            </h2>


                            <div className="mt-8 space-y-5 text-sm leading-8 text-[#20235A]/60 sm:text-base">

                                <p>
                                    NCP & IR (Nehru Centre for Placement &
                                    Industry Relations) serves as a strategic
                                    bridge between academia and industry,
                                    committed to shaping students into
                                    well-rounded, industry-ready professionals.
                                </p>

                                <p>
                                    The centre places a strong emphasis on the
                                    holistic development of learners by
                                    integrating life skills, technical
                                    expertise, and domain-specific competencies
                                    that align with evolving industry
                                    expectations.
                                </p>

                                <p>
                                    Through a structured ecosystem of training,
                                    mentorship, and industry engagement, NCP &
                                    IR empowers students to confidently
                                    transition from campus to corporate
                                    environments.
                                </p>

                                <p>
                                    It facilitates continuous learning
                                    opportunities, including value-added
                                    programs, certification courses,
                                    internships, live projects, and
                                    interactions with industry experts —
                                    ensuring students gain both theoretical
                                    knowledge and practical exposure.
                                </p>

                            </div>

                        </div>

                    </div>

                </section>


                {/* =====================================================
                    CREATE COLLABORATE COMPENSATE
                ===================================================== */}
                <section className="bg-[#20235A]">

                    <div className="mx-auto max-w-[1400px] px-6 py-16 sm:px-10 lg:px-14 lg:py-24">

                        <div className="grid gap-12 lg:grid-cols-[0.55fr_1fr]">

                            {/* Intro */}
                            <div>

                                <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#D2B87C]">
                                    02 / Guiding Philosophy
                                </span>

                                <h2 className="mt-5 max-w-md font-serif text-3xl leading-tight text-white sm:text-4xl">
                                    Create.
                                    <br />
                                    Collaborate.
                                    <br />
                                    <span className="text-[#D2B87C]">
                                        Compensate.
                                    </span>
                                </h2>

                                <p className="mt-6 max-w-md text-sm leading-7 text-white/45">
                                    At the heart of NCP & IR lies a guiding
                                    philosophy focused on developing,
                                    connecting and rewarding student talent.
                                </p>

                            </div>


                            {/* Philosophy cards */}
                            <div className="border-t border-white/10">

                                {philosophy.map((item) => {

                                    const Icon = item.icon;

                                    return (
                                        <div
                                            key={item.number}
                                            className="group grid gap-5 border-b border-white/10 py-7 sm:grid-cols-[60px_55px_1fr] sm:items-start"
                                        >

                                            <span className="font-serif text-lg text-[#D2B87C]">
                                                {item.number}
                                            </span>


                                            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-[#D2B87C]">
                                                <Icon
                                                    size={17}
                                                    strokeWidth={1.5}
                                                />
                                            </div>


                                            <div>

                                                <h3 className="font-serif text-2xl text-white">
                                                    {item.title}
                                                </h3>

                                                <p className="mt-2 max-w-xl text-sm leading-7 text-white/45">
                                                    {item.description}
                                                </p>

                                            </div>

                                        </div>
                                    );
                                })}

                            </div>

                        </div>

                    </div>

                </section>


                {/* =====================================================
                    RECRUITERS INTRO
                ===================================================== */}
                <section className="mx-auto max-w-[1400px] px-6 pb-10 pt-16 sm:px-10 lg:px-14 lg:pb-14 lg:pt-24">

                    <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">

                        <div>

                            <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#D2B87C]">
                                03 / Industry Connect
                            </span>

                            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
                                Our recruiters
                            </h2>

                        </div>


                        <p className="max-w-md text-sm leading-7 text-[#20235A]/45">
                            Industry partnerships create opportunities for
                            students to connect their academic learning with
                            professional environments.
                        </p>

                    </div>

                </section>


                {/* =====================================================
                    RECRUITER LOGOS
                ===================================================== */}
                <section className="bg-white">

                    <div className="mx-auto max-w-[1400px] px-6 pb-20 sm:px-10 lg:px-14 lg:pb-28">

                        <div className="grid grid-cols-2 border-l border-t border-[#20235A]/10 sm:grid-cols-3 lg:grid-cols-5">

                            {recruiters.map((recruiter) => (

                                <div
                                    key={recruiter.name}
                                    className="group flex min-h-[130px] items-center justify-center border-b border-r border-[#20235A]/10 p-6 transition-colors duration-300 hover:bg-[#faf7f2]"
                                >

                                    <div className="relative h-16 w-full">

                                        <Image
                                            src={recruiter.image}
                                            alt={`${recruiter.name} recruiter`}
                                            fill
                                            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                                            className="object-contain grayscale opacity-65 transition-all duration-300 group-hover:grayscale-0 group-hover:opacity-100"
                                        />

                                    </div>

                                </div>

                            ))}

                        </div>

                    </div>

                </section>


                {/* =====================================================
                    CLOSING SECTION
                ===================================================== */}
                <section className="bg-[#faf7f2]">

                    <div className="mx-auto max-w-[1400px] px-6 py-16 sm:px-10 lg:px-14 lg:py-24">

                        <div className="grid gap-10 lg:grid-cols-[1fr_0.7fr] lg:items-end">

                            <div>

                                <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#D2B87C]">
                                    Placements · 2025–26
                                </span>

                                <h2 className="mt-5 max-w-3xl font-serif text-4xl leading-tight sm:text-5xl">
                                    Connecting talent with opportunity.
                                </h2>

                            </div>


                            <div className="border-l border-[#20235A]/10 pl-6">

                                <Users
                                    size={20}
                                    strokeWidth={1.5}
                                    className="text-[#D2B87C]"
                                />

                                <p className="mt-5 text-sm leading-7 text-[#20235A]/50">
                                    Through continuous training, industry
                                    interaction and career-focused learning,
                                    NCP & IR supports students in making the
                                    transition from academic life to
                                    professional environments.
                                </p>

                            </div>

                        </div>

                    </div>

                </section>





            </main>

            <FooterSection />
        </>
    );
};


