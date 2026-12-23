import Image from "next/image";
import type { Metadata } from "next";
import {
    Award,
    BadgeCheck,
    CalendarDays,
    CheckCircle2,
    GraduationCap,
    HandCoins,
    Settings2,
    ShieldCheck,
    Star,
    Users,
    ArrowUpRight,
    BookOpen,
    Building2,
    Microscope,
} from "lucide-react";

import SiteHeader from "@/components/header/SiteHeader";
import FooterSection from "@/components/home/FooterSection";
import collegeImage from "../../../public/images/explore_college.webp";

export const metadata: Metadata = {
    title: "Autonomous Engineering Colleges in Kerala |  Private Engineering Colleges in Kerala",
    description:
        "NCERC is an NAAC-accredited autonomous engineering college among Kerala’s top 10 private engineering colleges, offering industry-focused B.Tech programs.",
    keywords: [
        "Best engineering colleges in Thrissur",
        "Autonomous Engineering Colleges in Kerala",
        "Naac Accredited Colleges in Kerala",
        "Engineering Colleges in Kerala",
        "Top Engineering Colleges in Kerala",
        "Engineering Colleges in thrissur",
        "Autonomous Engineering Colleges in Kerala",
        "NAAC Accredited Engineering Colleges in Kerala",
    ],
};

const accreditations = [
    {
        icon: Star,
        title: "NBA Accredited",
        description:
            "Recognised among institutions maintaining high standards in engineering education.",
    },
    {
        icon: Award,
        title: "UGC Approved",
        description:
            "A recognised institution among the Autonomous Engineering Colleges in Kerala.",
    },
    {
        icon: BadgeCheck,
        title: "NAAC ‘A’ Accredited",
        description:
            "Recognised among NAAC Accredited Engineering Colleges in Kerala, reflecting our commitment to quality education.",
    },
    {
        icon: Settings2,
        title: "AICTE Approved",
        description:
            "Ensures our programmes meet the academic standards set by AICTE, supporting our place among the Top Engineering Colleges in Kerala.",
    },
];

const achievements = [
    { icon: CalendarDays, label: "Established", value: "2002" },
    { icon: Users, label: "Students", value: "3000+" },
    { icon: GraduationCap, label: "Alumni", value: "8500+" },
    { icon: HandCoins, label: "Scholarships", value: "10000+" },
];

const evaluationAreas = [
    "Teaching-learning process",
    "Research and innovation",
    "Infrastructure and facilities",
    "Governance and management practices",
];

const affiliations = [
    {
        icon: ShieldCheck,
        number: "01",
        title: "Autonomous Institution Affiliated to APJ Abdul Kalam Technological University",
        description:
            "NCERC's autonomous status allows us to develop industry-linked programmes and keep ourselves updated with upcoming changes in the education landscape. Our affiliation with APJ Abdul Kalam Technological University ensures academic standards and quality assurance, strengthening our position among the recognised Engineering Colleges in Thrissur.",
    },
    {
        icon: Settings2,
        number: "02",
        title: "AICTE Approval",
        description:
            "Our AICTE approval reflects compliance with the prescribed standards and guidelines for technical education.It reinforces our commitment to quality learning, practical knowledge and developing competent engineers, contributing to our reputation among the Best Engineering Colleges in Thrissur.",
    },
    {
        icon: BadgeCheck,
        number: "03",
        title: "NBA Accreditation",
        description:
            "NBA accreditation recognises the quality and standards of our engineering programmes through a comprehensive evaluation process. Along with our NAAC accreditation, it reflects our commitment to academic quality and continuous improvement, aligning NCERC with recognised NAAC Accredited Colleges in Kerala.",
    },
];

const SectionEyebrow = ({ children }: { children: React.ReactNode }) => (
    <div className="mb-5 flex items-center gap-3">
        <span className="h-px w-9 bg-[#B99B5E]" />
        <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.25em] text-[#A1844D] sm:text-xs">
            {children}
        </span>
    </div>
);

export default function About() {
    return (
        <main className="w-full overflow-hidden bg-[#FAF7F2]">
            <SiteHeader />

            {/* =====================================================
                HERO / ABOUT INTRODUCTION
            ===================================================== */}
            <section className="relative overflow-hidden bg-[#20235A] pt-28 sm:pt-32">

                {/* Background decoration */}
                <div className="pointer-events-none absolute -right-40 -top-32 h-[500px] w-[500px] rounded-full border border-[#D2B87C]/15" />
                <div className="pointer-events-none absolute -right-16 top-10 h-[340px] w-[340px] rounded-full border border-[#D2B87C]/10" />

                <div className="relative mx-auto grid max-w-[1536px] grid-cols-1 items-center gap-12 px-5 pb-16 sm:px-8 sm:pb-20 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 lg:px-12 lg:pb-24 xl:px-16">

                    {/* Introduction */}
                    <div className="relative z-10">

                        <SectionEyebrow>
                            ABOUT US
                        </SectionEyebrow>

                        <h1 className="max-w-2xl font-display text-[40px] font-medium leading-[1.1] text-white sm:text-5xl lg:text-[58px] xl:text-[64px]">
                            Nehru College of Engineering
                            <span className="block italic text-[#D2B87C]">
                                &amp; Research Centre
                            </span>
                        </h1>

                        <p className="mt-7 max-w-xl font-sans text-sm leading-7 text-white/70 sm:text-base sm:leading-8">
                            Nehru College of Engineering &amp; Research Centre
                            (NCERC) is among the recognised Engineering
                            Colleges in Kerala, known for high academic
                            standards and career-oriented learning. Affiliated
                            with APJ Abdul Kalam Technological University,
                            NCERC is one of the top Engineering Colleges in
                            Kerala, committed to high-quality education and
                            student success.
                        </p>

                        <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3 font-sans text-[10px] font-semibold uppercase tracking-[0.17em] text-white/80 sm:text-xs">
                            <span>LEARN</span>
                            <span className="text-[#D2B87C]">|</span>
                            <span>INNOVATE</span>
                            <span className="text-[#D2B87C]">|</span>
                            <span>BUILD YOUR FUTURE</span>
                        </div>
                    </div>

                    {/* Hero image */}
                    <div className="relative mx-auto w-full max-w-[680px] lg:mx-0 lg:ml-auto">

                        <div className="absolute -right-3 -top-3 h-20 w-20 border-r border-t border-[#D2B87C] sm:-right-4 sm:-top-4 sm:h-28 sm:w-28" />

                        <div className="relative h-[290px] overflow-hidden sm:h-[400px] lg:h-[480px] xl:h-[530px]">
                            <Image
                                src={collegeImage}
                                alt="Nehru College of Engineering and Research Centre campus"
                                fill
                                priority
                                sizes="(min-width: 1280px) 55vw, (min-width: 1024px) 50vw, 100vw"
                                className="object-cover"
                            />

                            <div className="absolute inset-0 bg-gradient-to-t from-[#171A43]/65 via-transparent to-transparent" />

                            <div className="absolute bottom-0 left-0 p-5 sm:p-8">
                                <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.25em] text-[#D2B87C]">
                                    Nehru Group of Institutions
                                </span>
                                <p className="mt-2 font-display text-xl font-medium text-white sm:text-2xl">
                                    A legacy of learning and innovation.
                                </p>
                            </div>
                        </div>

                        <div className="absolute -bottom-3 -left-3 h-16 w-16 border-b border-l border-[#D2B87C] sm:-bottom-4 sm:-left-4 sm:h-24 sm:w-24" />
                    </div>
                </div>

                {/* Bottom line */}
                <div className="h-px w-full bg-gradient-to-r from-[#D2B87C] via-[#D2B87C]/30 to-transparent" />
            </section>


            {/* =====================================================
                OUR JOURNEY
            ===================================================== */}
            <section className="bg-[#FAF7F2] py-20 sm:py-24 lg:py-28">
                <div className="mx-auto grid max-w-[1536px] grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20 lg:px-12 xl:px-16">

                    <div>
                        <SectionEyebrow>
                            Our Journey
                        </SectionEyebrow>

                        <h2 className="font-display text-3xl font-medium leading-tight text-[#20235A] sm:text-4xl lg:text-[48px]">
                            Academic Growth
                            <span className="block italic text-[#A1844D]">
                                and a Future of Possibilities
                            </span>
                        </h2>

                        <p className="mt-6 font-sans text-sm leading-7 text-slate-600 sm:text-[15px] sm:leading-8">
                            At NCERC, we strive to offer education of the
                            highest quality with a curriculum that reflects
                            current industry standards and the latest
                            engineering advancements. As one of the recognised
                            Engineering Colleges in Kerala, we promote
                            effective teaching methodologies and assessment
                            practices to support students in their pursuit of
                            engineering careers.
                        </p>

                        <div className="mt-8 flex items-center gap-4 border-t border-[#20235A]/10 pt-6">
                            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#20235A] text-[#D2B87C]">
                                <BookOpen size={22} strokeWidth={1.5} />
                            </span>
                            <div>
                                <p className="font-display text-lg font-semibold text-[#20235A]">
                                    Education with Purpose
                                </p>
                                <p className="mt-1 font-sans text-xs text-slate-500">
                                    Knowledge, practical skills and innovation.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Accreditation list */}
                    <div className="border-y border-[#20235A]/15">

                        {accreditations.map(({ icon: Icon, title, description }, index) => (
                            <div
                                key={title}
                                className="group flex gap-5 border-b border-[#20235A]/10 py-6 last:border-b-0 sm:gap-7 sm:py-7"
                            >
                                <span className="font-display text-sm italic text-[#B99B5E]">
                                    0{index + 1}
                                </span>

                                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#D2B87C]/50 text-[#A1844D] transition-all duration-300 group-hover:bg-[#20235A] group-hover:text-[#D2B87C]">
                                    <Icon size={20} strokeWidth={1.5} />
                                </div>

                                <div className="min-w-0 flex-1">
                                    <h3 className="font-display text-lg font-semibold text-[#20235A] sm:text-xl">
                                        {title}
                                    </h3>

                                    <p className="mt-2 font-sans text-[13px] leading-7 text-slate-500 sm:text-sm">
                                        {description}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>


            {/* =====================================================
                ACHIEVEMENTS
            ===================================================== */}
            <section className="relative overflow-hidden bg-[#20235A] py-16 sm:py-20 lg:py-24">

                <div className="pointer-events-none absolute -right-32 -top-36 h-[430px] w-[430px] rounded-full border border-[#D2B87C]/15" />
                <div className="pointer-events-none absolute -right-10 -top-14 h-[280px] w-[280px] rounded-full border border-white/10" />

                <div className="relative mx-auto max-w-[1536px] px-5 sm:px-8 lg:px-12 xl:px-16">

                    <div className="mb-12 text-center">
                        <div className="mb-5 flex items-center justify-center gap-3">
                            <span className="h-px w-8 bg-[#D2B87C]" />
                            <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.25em] text-[#D2B87C] sm:text-xs">
                                Our Achievements
                            </span>
                            <span className="h-px w-8 bg-[#D2B87C]" />
                        </div>

                        <h2 className="font-display text-3xl font-medium text-white sm:text-4xl">
                            Building a Legacy of
                            <span className="italic text-[#D2B87C]"> Excellence.</span>
                        </h2>
                    </div>

                    <div className="grid grid-cols-2 gap-y-9 sm:grid-cols-4 sm:divide-x sm:divide-white/15">

                        {achievements.map(({ icon: Icon, label, value }, index) => (
                            <div
                                key={label}
                                className="flex flex-col items-center px-3 text-center sm:px-5"
                            >
                                <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-[#D2B87C]/50 text-[#D2B87C] sm:h-14 sm:w-14">
                                    <Icon size={22} strokeWidth={1.5} />
                                </span>

                                <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.16em] text-white/60 sm:text-xs">
                                    {label}
                                </span>

                                <span className="mt-2 font-display text-3xl font-semibold text-white sm:text-4xl lg:text-[42px]">
                                    {value}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>


            {/* =====================================================
                NAAC ACCREDITATION
            ===================================================== */}
            <section className="bg-white py-20 sm:py-24 lg:py-28">
                <div className="mx-auto grid max-w-[1536px] grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20 lg:px-12 xl:px-16">

                    {/* Accreditation visual */}
                    <div className="relative mx-auto w-full max-w-[560px] lg:mx-0">

                        <div className="relative flex min-h-[300px] flex-col items-center justify-center overflow-hidden bg-[#20235A] px-6 py-12 sm:min-h-[380px]">

                            <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full border border-[#D2B87C]/20" />
                            <div className="pointer-events-none absolute -left-16 -bottom-20 h-64 w-64 rounded-full border border-white/10" />

                            <span className="relative flex h-28 w-28 items-center justify-center rounded-full border-2 border-[#D2B87C] font-display text-6xl font-semibold text-[#D2B87C] sm:h-36 sm:w-36 sm:text-7xl">
                                A
                            </span>

                            <span className="relative mt-7 font-sans text-xs font-semibold uppercase tracking-[0.3em] text-white">
                                NAAC Accreditation
                            </span>

                            <span className="relative mt-3 h-px w-12 bg-[#D2B87C]" />

                            <p className="relative mt-4 font-display text-xl text-white sm:text-2xl">
                                A Commitment to Quality
                            </p>
                        </div>

                        <div className="absolute -bottom-3 -right-3 h-16 w-16 border-b border-r border-[#D2B87C] sm:-bottom-4 sm:-right-4 sm:h-24 sm:w-24" />
                    </div>

                    {/* Accreditation content */}
                    <div>
                        <SectionEyebrow>
                            NAAC 'A' Accreditation
                        </SectionEyebrow>

                        <h2 className="font-display text-3xl font-medium leading-tight text-[#20235A] sm:text-4xl lg:text-[46px]">
                            A Commitment to
                            <span className="block italic text-[#A1844D]">
                                Quality Education
                            </span>
                        </h2>

                        <p className="mt-6 font-sans text-sm leading-7 text-slate-600 sm:text-[15px] sm:leading-8">
                            The National Assessment and Accreditation Council
                            (NAAC), an autonomous body established by the
                            University Grants Commission (UGC), assesses and
                            accredits higher education institutions across
                            India. NCERC’s NAAC ‘A’ accreditation reflects our
                            commitment to quality education, student
                            development and continuous improvement,
                            strengthening its standing among NAAC Accredited
                            Engineering Colleges in Kerala.
                        </p>

                        <h3 className="mt-8 font-display text-xl font-semibold text-[#20235A]">
                            Key areas of evaluation include:
                        </h3>

                        <div className="mt-5 grid grid-cols-1 gap-x-7 gap-y-4 sm:grid-cols-2">
                            {evaluationAreas.map((area) => (
                                <div key={area} className="flex items-start gap-3">
                                    <CheckCircle2
                                        size={18}
                                        className="mt-0.5 shrink-0 text-[#B99B5E]"
                                    />
                                    <span className="font-sans text-sm leading-6 text-slate-600">
                                        {area}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>


            {/* =====================================================
                AFFILIATIONS & APPROVALS
            ===================================================== */}
            <section className="bg-[#FAF7F2] py-20 sm:py-24 lg:py-28">
                <div className="mx-auto max-w-[1536px] px-5 sm:px-8 lg:px-12 xl:px-16">

                    <div className="mx-auto mb-12 max-w-3xl text-center sm:mb-16">
                        <div className="mb-5 flex items-center justify-center gap-3">
                            <span className="h-px w-8 bg-[#B99B5E]" />
                            <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.25em] text-[#A1844D] sm:text-xs">
                                Our Affiliations &amp; Approvals
                            </span>
                            <span className="h-px w-8 bg-[#B99B5E]" />
                        </div>

                        <h2 className="font-display text-3xl font-medium leading-tight text-[#20235A] sm:text-4xl lg:text-5xl">
                            A Legacy of Quality
                            <span className="block italic text-[#A1844D]">
                                and Recognition
                            </span>
                        </h2>

                        <p className="mt-5 font-sans text-sm leading-7 text-slate-500 sm:text-base">
                            Our institutional affiliations and approvals
                            reinforce our commitment to recognised academic
                            standards and quality technical education.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 gap-8 md:grid-cols-3">

                        {affiliations.map(({ icon: Icon, number, title, description }) => (
                            <div
                                key={number}
                                className="group border-t border-[#B99B5E]/70 pt-6 transition-all duration-300"
                            >
                                <div className="flex items-center justify-between">
                                    <span className="font-display text-sm italic text-[#B99B5E]">
                                        {number}
                                    </span>

                                    <Icon
                                        size={23}
                                        strokeWidth={1.4}
                                        className="text-[#A1844D] transition-colors duration-300 group-hover:text-[#20235A]"
                                    />
                                </div>

                                <h3 className="mt-7 max-w-sm font-display text-xl font-semibold leading-snug text-[#20235A] sm:text-2xl">
                                    {title}
                                </h3>

                                <p className="mt-4 font-sans text-[13px] leading-7 text-slate-500 sm:text-sm">
                                    {description}
                                </p>

                                <div className="mt-7 h-px w-full bg-[#20235A]/10 transition-colors duration-300 group-hover:bg-[#B99B5E]" />
                            </div>
                        ))}
                    </div>
                </div>
            </section>
            <FooterSection />
        </main>
    );
}