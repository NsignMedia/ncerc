
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { asset } from "@/lib/asset";

import {
    ArrowRight,
    ArrowUpRight,
    Award,
    BookOpen,
    Building2,
    CheckCircle2,
    GraduationCap,
    Globe2,
    Landmark,
    Languages,
    MapPin,
    Microscope,
    Plane,
    ShieldCheck,
    Users,
    BriefcaseBusiness,
    BadgeCheck,
    HeartHandshake,
    Trophy,
} from "lucide-react";

import SiteHeader from "@/components/header/SiteHeader";
import FooterSection from "@/components/home/FooterSection";

const admissionContacts = [
    {
        name: "Mr. M. Srinivas Nair",
        role: "Administrative Manager",
        phone: "+91 8606559777",
        href: "tel:+918606559777",
    },
    {
        name: "Mr. Rajesh A R",
        role: "Admission Officer",
        phone: "+91 9656000005",
        href: "tel:+919656000005",
    },
    {
        name: "Mr. Suresh M",
        role: "Admission Officer",
        phone: "+91 9605771555",
        href: "tel:+919605771555",
    },
    {
        name: "Mr. Prajeesh Raj",
        role: "Admission Officer",
        phone: "+91 7510331777",
        href: "tel:+917510331777",
    },
];

const reasons = [
    {
        icon: Award,
        title: "Autonomous Excellence",
        description:
            "Freedom to design industry-aligned and up-to-date curricula that respond to changing educational and professional needs.",
    },
    {
        icon: ShieldCheck,
        title: "Top-tier Accreditation",
        description:
            "NAAC 'A' Grade, NBA accreditation in CSE and Mechatronics, and AICTE approval.",
    },
    {
        icon: Building2,
        title: "State-of-the-Art Infrastructure",
        description:
            "A green campus with modern laboratories, digital library, Wi-Fi, sports facilities and extensive hostel options.",
    },
    {
        icon: BriefcaseBusiness,
        title: "Strong Industry Connections",
        description:
            "Internships, industry projects, opportunities through the IoT Centre of Excellence and dedicated placement support.",
    },
];

const highlights = [
    "Skill-based curriculum aligned with evolving industry demands",
    "Experienced faculty committed to teaching and mentoring",
    "Autonomous status supporting academic innovation and flexibility",
    "Cultural exchange and interaction with students from diverse backgrounds",
    "Career opportunities supported by industry partnerships and placement services",
    "Technology and research initiatives through NGI Technology Business Incubator",
    "Efficient academic delivery with result dissemination within four days",
    "Co-curricular opportunities through NCC, NSS, IEDC, IEEE and more",
];

const internationalBenefits = [
    {
        icon: BookOpen,
        title: "Global-standard Curriculum",
        description:
            "Practical laboratory experiences, project exposure and industry internships designed to develop relevant professional skills.",
    },
    {
        icon: GraduationCap,
        title: "Scholarship Opportunities",
        description:
            "Financial assistance opportunities and affordable fee structures for eligible international students.",
    },
    {
        icon: Globe2,
        title: "Cultural Immersion",
        description:
            "Experience Kerala's rich heritage through its festivals, traditions, cuisine and welcoming community life.",
    },
    {
        icon: Users,
        title: "Holistic Student Life",
        description:
            "Participate in NCC, NSS, engineering societies, sports and other activities that enrich campus experiences.",
    },
    {
        icon: BriefcaseBusiness,
        title: "Career Launchpad",
        description:
            "Benefit from placement support, industry networks and an academic approach focused on employability.",
    },
];

const studyProgramFeatures = [
    {
        icon: Trophy,
        title: "Scholarships & Assistantships",
        description:
            "Financial support opportunities for meritorious international candidates.",
    },
    {
        icon: Languages,
        title: "Orientation & Integration",
        description:
            "Dedicated induction support with language and cultural guidance.",
    },
    {
        icon: HeartHandshake,
        title: "International Student Support",
        description:
            "Guidance with admissions, visa-related matters and adapting to campus life.",
    },
];

const page = () => {
    return (
        <>
            <SiteHeader />

            <main className="overflow-hidden bg-[#FAF7F2]">

                {/* =====================================================
                    HERO SECTION
                ===================================================== */}
                <section className="relative flex min-h-[570px] items-center overflow-hidden bg-[#20235A] pt-28 sm:min-h-[620px] lg:min-h-[680px]">

                    <div className="absolute inset-0">

                        <div className="absolute inset-0 bg-gradient-to-r from-[#171A43] via-[#20235A]/95 to-[#20235A]/65" />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#171A43]/70 via-transparent to-[#171A43]/20" />
                    </div>

                    {/* Decorative circles */}
                    <div className="pointer-events-none absolute -right-32 top-10 h-[500px] w-[500px] rounded-full border border-[#D2B87C]/20" />
                    <div className="pointer-events-none absolute -right-12 top-28 h-[350px] w-[350px] rounded-full border border-[#D2B87C]/15" />

                    <div className="relative z-10 mx-auto w-full max-w-[1536px] px-5 py-20 sm:px-8 lg:px-12 xl:px-16">

                        <div className="max-w-4xl">

                            <div className="mb-7 flex items-center gap-3">
                                <span className="h-px w-10 bg-[#D2B87C]" />
                                <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.28em] text-[#D2B87C] sm:text-xs">
                                    International Admissions
                                </span>
                            </div>

                            <h1 className="font-display text-5xl font-medium leading-[1.08] text-white sm:text-6xl lg:text-[76px]">
                                Study in
                                <span className="block italic text-[#D2B87C]">
                                    India.
                                </span>
                            </h1>

                            <p className="mt-7 max-w-2xl font-sans text-sm leading-7 text-white/75 sm:text-base sm:leading-8">
                                Begin your journey at Nehru College of
                                Engineering & Research Centre. Discover
                                quality education, global opportunities and
                                a vibrant campus experience in the heart of
                                Kerala.
                            </p>

                            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
                                <Link
                                    href="https://www.studyinindia.gov.in/Index"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group inline-flex min-h-12 items-center justify-center gap-3 bg-[#D2B87C] px-7 py-3 font-sans text-xs font-bold uppercase tracking-[0.12em] text-[#20235A] transition-all duration-300 hover:bg-white"
                                >
                                    Register Now
                                    <ArrowUpRight
                                        size={17}
                                        className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                                    />
                                </Link>

                                <a
                                    href="#institute"
                                    className="inline-flex min-h-12 items-center justify-center gap-3 border border-white/35 px-7 py-3 font-sans text-xs font-semibold uppercase tracking-[0.12em] text-white transition-all duration-300 hover:border-[#D2B87C] hover:text-[#D2B87C]"
                                >
                                    Discover NCERC
                                    <ArrowRight size={16} />
                                </a>
                            </div>

                            <div className="mt-14 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-white/15 pt-7">
                                <div className="flex items-center gap-3">
                                    <Landmark className="text-[#D2B87C]" size={20} />
                                    <span className="font-sans text-xs text-white/80">
                                        Autonomous Institution
                                    </span>
                                </div>

                                <div className="flex items-center gap-3">
                                    <MapPin className="text-[#D2B87C]" size={20} />
                                    <span className="font-sans text-xs text-white/80">
                                        Kerala, India
                                    </span>
                                </div>

                                <div className="flex items-center gap-3">
                                    <Globe2 className="text-[#D2B87C]" size={20} />
                                    <span className="font-sans text-xs text-white/80">
                                        Global Learning Community
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r from-[#D2B87C] via-[#D2B87C]/40 to-transparent" />
                </section>


                {/* =====================================================
                    REGISTRATION INTRO
                ===================================================== */}
                <section className="relative z-20 mx-auto -mt-1 max-w-[1536px] px-5 pt-12 sm:px-8 sm:pt-16 lg:px-12 xl:px-16">

                    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">

                        <div className="flex flex-col justify-center">
                            <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.25em] text-[#A1844D] sm:text-xs">
                                Your International Journey Begins Here
                            </span>

                            <h2 className="mt-4 max-w-2xl font-display text-3xl font-medium leading-tight text-[#20235A] sm:text-4xl lg:text-[46px]">
                                Be part of a global learning community
                                <span className="italic text-[#A1844D]"> shaping the future.</span>
                            </h2>

                            <p className="mt-5 max-w-xl font-sans text-sm leading-7 text-slate-600 sm:text-base sm:leading-8">
                                Apply today to be part of a global learning
                                community committed to shaping the future.
                                Explore the Study in India programme and take
                                your first step towards an enriching academic
                                experience at NCERC.
                            </p>
                        </div>

                        {/* Registration card */}
                        <div className="relative overflow-hidden bg-[#20235A] p-7 sm:p-9 lg:p-10">

                            <div className="absolute -right-14 -top-14 h-48 w-48 rounded-full border border-[#D2B87C]/20" />
                            <div className="absolute -right-5 -top-5 h-28 w-28 rounded-full border border-[#D2B87C]/15" />

                            <div className="relative">
                                <div className="flex items-center justify-between gap-4">
                                    <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.24em] text-[#D2B87C]">
                                        Study in India
                                    </span>
                                    <Globe2 className="text-[#D2B87C]" size={25} />
                                </div>

                                <h3 className="mt-7 font-display text-3xl font-medium text-white sm:text-4xl">
                                    Start your application.
                                </h3>

                                <p className="mt-4 max-w-md font-sans text-sm leading-7 text-white/65">
                                    Access the official Study in India
                                    registration portal to explore the
                                    programme and begin your registration.
                                </p>

                                <Link
                                    href="https://www.studyinindia.gov.in/Index"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group mt-8 inline-flex w-full items-center justify-between border border-[#D2B87C]/60 px-5 py-4 font-sans text-xs font-semibold uppercase tracking-[0.13em] text-[#D2B87C] transition-all duration-300 hover:bg-[#D2B87C] hover:text-[#20235A] sm:w-auto sm:min-w-[260px]"
                                >
                                    Official Registration Portal
                                    <ArrowUpRight
                                        size={18}
                                        className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                                    />
                                </Link>
                            </div>
                        </div>
                    </div>
                </section>


                {/* =====================================================
                    INSTITUTE INTRODUCTION
                ===================================================== */}
                <section
                    id="institute"
                    className="scroll-mt-24 py-20 sm:py-24 lg:py-28"
                >
                    <div className="mx-auto grid max-w-[1536px] grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20 lg:px-12 xl:px-16">

                        {/* Institute image */}
                        <div className="relative mx-auto w-full max-w-[650px] lg:mx-0">

                            <div className="absolute -bottom-5 -left-5 hidden h-28 w-28 border-b-2 border-l-2 border-[#D2B87C] sm:block" />

                            <div className="relative h-[300px] overflow-hidden sm:h-[420px] lg:h-[510px]">
                                <Image
                                    src={asset("/images/study_in_india.webp")}
                                    alt="Nehru College of Engineering and Research Centre"
                                    fill
                                    unoptimized
                                    sizes="(min-width: 1024px) 50vw, 100vw"
                                    className="object-cover"
                                />

                                <div className="absolute inset-0 bg-gradient-to-t from-[#20235A]/40 to-transparent" />
                            </div>

                            <div className="absolute -bottom-5 right-0 bg-[#20235A] px-5 py-4 sm:right-[-15px] sm:px-8 sm:py-6">
                                <span className="block font-display text-3xl font-semibold text-[#D2B87C] sm:text-4xl">
                                    2002
                                </span>
                                <span className="mt-1 block font-sans text-[9px] font-semibold uppercase tracking-[0.2em] text-white/80 sm:text-[10px]">
                                    Established
                                </span>
                            </div>
                        </div>

                        {/* Institute content */}
                        <div className="pt-5 lg:pt-0">

                            <div className="mb-5 flex items-center gap-3">
                                <span className="h-px w-9 bg-[#B99B5E]" />
                                <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.25em] text-[#A1844D] sm:text-xs">
                                    About the Institution
                                </span>
                            </div>

                            <h2 className="font-display text-3xl font-medium leading-tight text-[#20235A] sm:text-4xl lg:text-[46px]">
                                A Gateway to Excellence at
                                <span className="block italic text-[#A1844D]">
                                    NCERC.
                                </span>
                            </h2>

                            <p className="mt-6 font-sans text-sm leading-7 text-slate-600 sm:text-[15px] sm:leading-8">
                                Nehru College of Engineering & Research Centre
                                (NCERC), an esteemed autonomous college in
                                Kerala, is situated on the serene banks of
                                the river Nila. Established in 2002, NCERC
                                is a premier institution affiliated with
                                Kerala State APJ Abdul Kalam Technological
                                University and has been conferred with
                                autonomous status by UGC.
                            </p>

                            <p className="mt-4 font-sans text-sm leading-7 text-slate-600 sm:text-[15px] sm:leading-8">
                                At NCERC, we are committed to providing a
                                top-notch academic curriculum, excellent
                                teaching pedagogy and innovative evaluation
                                methods. As an NBA-accredited engineering
                                college in Thrissur, we offer undergraduate
                                and postgraduate programmes in Engineering,
                                Management and IT.
                            </p>

                            <div className="mt-8 grid grid-cols-2 gap-5 border-t border-[#20235A]/10 pt-7">
                                <div>
                                    <GraduationCap className="mb-3 text-[#A1844D]" size={25} />
                                    <span className="block font-display text-lg font-semibold text-[#20235A]">
                                        Academic Excellence
                                    </span>
                                    <span className="mt-1 block font-sans text-xs leading-5 text-slate-500">
                                        Learning built around innovation
                                    </span>
                                </div>

                                <div>
                                    <Microscope className="mb-3 text-[#A1844D]" size={25} />
                                    <span className="block font-display text-lg font-semibold text-[#20235A]">
                                        Research & Innovation
                                    </span>
                                    <span className="mt-1 block font-sans text-xs leading-5 text-slate-500">
                                        Knowledge with practical impact
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>


                {/* =====================================================
                    WHY CHOOSE NCERC
                ===================================================== */}
                <section className="bg-white py-20 sm:py-24 lg:py-28">
                    <div className="mx-auto max-w-[1536px] px-5 sm:px-8 lg:px-12 xl:px-16">

                        <div className="mx-auto mb-12 max-w-3xl text-center sm:mb-16">

                            <div className="mb-5 flex items-center justify-center gap-3">
                                <span className="h-px w-8 bg-[#B99B5E]" />
                                <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.25em] text-[#A1844D] sm:text-xs">
                                    The NCERC Advantage
                                </span>
                                <span className="h-px w-8 bg-[#B99B5E]" />
                            </div>

                            <h2 className="font-display text-3xl font-medium leading-tight text-[#20235A] sm:text-4xl lg:text-5xl">
                                Why choose
                                <span className="italic text-[#A1844D]"> NCERC?</span>
                            </h2>

                            <p className="mt-5 font-sans text-sm leading-7 text-slate-500 sm:text-base">
                                An educational environment where academic
                                quality, innovation and professional growth
                                come together.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">

                            {reasons.map(({ icon: Icon, title, description }, index) => (
                                <div
                                    key={title}
                                    className="group relative border border-[#20235A]/10 bg-[#FAF7F2] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#D2B87C]/70 hover:bg-white hover:shadow-[0_15px_40px_rgba(32,35,90,0.07)] sm:p-7"
                                >
                                    <span className="font-display text-sm italic text-[#B99B5E]">
                                        0{index + 1}
                                    </span>

                                    <div className="my-6 flex h-12 w-12 items-center justify-center bg-[#20235A] text-[#D2B87C] transition-colors duration-300 group-hover:bg-[#D2B87C] group-hover:text-[#20235A]">
                                        <Icon size={23} strokeWidth={1.5} />
                                    </div>

                                    <h3 className="font-display text-xl font-semibold leading-snug text-[#20235A]">
                                        {title}
                                    </h3>

                                    <p className="mt-3 font-sans text-[13px] leading-7 text-slate-500">
                                        {description}
                                    </p>

                                    <div className="mt-6 h-px w-full bg-[#D2B87C]/40 transition-all duration-300 group-hover:bg-[#20235A]/30" />
                                </div>
                            ))}
                        </div>
                    </div>
                </section>


                {/* =====================================================
                    KEY HIGHLIGHTS
                ===================================================== */}
                <section className="relative overflow-hidden bg-[#20235A] py-20 sm:py-24 lg:py-28">

                    <div className="pointer-events-none absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full border border-white/10" />
                    <div className="pointer-events-none absolute -right-20 -top-20 h-[350px] w-[350px] rounded-full border border-[#D2B87C]/15" />

                    <div className="relative mx-auto grid max-w-[1536px] grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:px-12 xl:px-16">

                        <div>
                            <div className="mb-5 flex items-center gap-3">
                                <span className="h-px w-9 bg-[#D2B87C]" />
                                <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.25em] text-[#D2B87C] sm:text-xs">
                                    Learning Beyond Limits
                                </span>
                            </div>

                            <h2 className="font-display text-3xl font-medium leading-tight text-white sm:text-4xl lg:text-5xl">
                                The NCERC
                                <span className="block italic text-[#D2B87C]">
                                    difference.
                                </span>
                            </h2>

                            <p className="mt-6 max-w-md font-sans text-sm leading-7 text-white/65 sm:text-base sm:leading-8">
                                From innovative teaching methods to vibrant
                                student communities, every aspect of the
                                NCERC experience is designed to help students
                                grow academically, professionally and personally.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 gap-x-8 sm:grid-cols-2">

                            {highlights.map((item, index) => (
                                <div
                                    key={item}
                                    className="flex gap-4 border-b border-white/15 py-5"
                                >
                                    <span className="mt-0.5 font-display text-sm italic text-[#D2B87C]">
                                        {String(index + 1).padStart(2, "0")}
                                    </span>

                                    <p className="m-0 font-sans text-sm leading-7 text-white/80">
                                        {item}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>


                {/* =====================================================
                    STUDY IN INDIA PROGRAMME
                ===================================================== */}
                <section className="py-20 sm:py-24 lg:py-28">
                    <div className="mx-auto max-w-[1536px] px-5 sm:px-8 lg:px-12 xl:px-16">

                        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">

                            <div>
                                <div className="mb-5 flex items-center gap-3">
                                    <span className="h-px w-9 bg-[#B99B5E]" />
                                    <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.25em] text-[#A1844D] sm:text-xs">
                                        Global Education
                                    </span>
                                </div>

                                <h2 className="font-display text-3xl font-medium leading-tight text-[#20235A] sm:text-4xl lg:text-[48px]">
                                    The Study in
                                    <span className="block italic text-[#A1844D]">
                                        India Programme.
                                    </span>
                                </h2>

                                <p className="mt-6 font-sans text-sm leading-7 text-slate-600 sm:text-base sm:leading-8">
                                    As part of India's initiative to
                                    internationalise higher education, NCERC
                                    welcomes global learners into its
                                    engineering community. Aligned with the
                                    Ministry of Education's mission, the
                                    institution offers a supportive environment
                                    for international students.
                                </p>
                            </div>

                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">

                                {studyProgramFeatures.map(({ icon: Icon, title, description }) => (
                                    <div
                                        key={title}
                                        className="border border-[#20235A]/10 bg-white p-6 transition-all duration-300 hover:border-[#D2B87C]/70 hover:shadow-lg sm:p-7"
                                    >
                                        <div className="mb-6 flex h-12 w-12 items-center justify-center bg-[#20235A] text-[#D2B87C]">
                                            <Icon size={23} strokeWidth={1.5} />
                                        </div>

                                        <h3 className="font-display text-xl font-semibold leading-snug text-[#20235A]">
                                            {title}
                                        </h3>

                                        <p className="mt-3 font-sans text-[13px] leading-7 text-slate-500">
                                            {description}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>


                {/* =====================================================
                    INTERNATIONAL STUDENT ADVANTAGES
                ===================================================== */}
                <section className="bg-white py-20 sm:py-24 lg:py-28">
                    <div className="mx-auto max-w-[1536px] px-5 sm:px-8 lg:px-12 xl:px-16">

                        <div className="mb-12 max-w-3xl sm:mb-16">
                            <div className="mb-5 flex items-center gap-3">
                                <span className="h-px w-9 bg-[#B99B5E]" />
                                <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.25em] text-[#A1844D] sm:text-xs">
                                    Your Journey in India
                                </span>
                            </div>

                            <h2 className="font-display text-3xl font-medium leading-tight text-[#20235A] sm:text-4xl lg:text-5xl">
                                A world of opportunities
                                <span className="block italic text-[#A1844D]">
                                    awaits you.
                                </span>
                            </h2>

                            <p className="mt-5 max-w-2xl font-sans text-sm leading-7 text-slate-500 sm:text-base sm:leading-8">
                                Discover the academic, cultural and
                                professional advantages of studying at NCERC
                                as an international student.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 gap-x-12 sm:grid-cols-2 lg:grid-cols-3">

                            {internationalBenefits.map(({ icon: Icon, title, description }, index) => (
                                <div
                                    key={title}
                                    className="group flex gap-5 border-t border-[#20235A]/15 py-7 sm:py-8"
                                >
                                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#FAF7F2] text-[#A1844D] transition-colors duration-300 group-hover:bg-[#20235A] group-hover:text-[#D2B87C]">
                                        <Icon size={21} strokeWidth={1.5} />
                                    </div>

                                    <div>
                                        <span className="font-display text-xs italic text-[#B99B5E]">
                                            0{index + 1}
                                        </span>

                                        <h3 className="mt-2 font-display text-xl font-semibold text-[#20235A]">
                                            {title}
                                        </h3>

                                        <p className="mt-3 font-sans text-[13px] leading-7 text-slate-500">
                                            {description}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="mt-8 border-l-2 border-[#D2B87C] bg-[#FAF7F2] p-6 sm:p-8">
                            <div className="flex gap-4">
                                <BadgeCheck className="mt-1 shrink-0 text-[#A1844D]" size={23} />

                                <p className="font-sans text-sm leading-7 text-slate-600 sm:text-[15px]">
                                    NCERC offers international students a
                                    vibrant engineering education rooted in
                                    excellence, innovation and cultural
                                    diversity — making it an outstanding
                                    choice for those coming to India to pursue
                                    their engineering dreams.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>


                {/* =====================================================
                    ADMISSION CONTACTS
                ===================================================== */}
                <section id="admission-contacts" className="scroll-mt-24 py-20 sm:py-24 lg:py-28">
                    <div className="mx-auto grid max-w-[1536px] grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20 lg:px-12 xl:px-16">

                        <div>
                            <div className="mb-5 flex items-center gap-3">
                                <span className="h-px w-9 bg-[#B99B5E]" />
                                <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.25em] text-[#A1844D] sm:text-xs">
                                    We Are Here to Help
                                </span>
                            </div>

                            <h2 className="font-display text-3xl font-medium leading-tight text-[#20235A] sm:text-4xl lg:text-5xl">
                                Connect with our
                                <span className="block italic text-[#A1844D]">
                                    admission team.
                                </span>
                            </h2>

                            <p className="mt-6 font-sans text-sm leading-7 text-slate-600 sm:text-base sm:leading-8">
                                For more information about the Study in India
                                programme, admission procedures and
                                application assistance, please contact our
                                Admission Coordinator or Nodal Officer.
                            </p>

                            <Link
                                href="https://www.studyinindia.gov.in/Index"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group mt-8 inline-flex items-center gap-3 bg-[#20235A] px-6 py-4 font-sans text-xs font-semibold uppercase tracking-[0.12em] text-white transition-all duration-300 hover:bg-[#343970]"
                            >
                                Visit Registration Portal
                                <ArrowUpRight size={17} className="text-[#D2B87C] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                            </Link>
                        </div>

                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">

                            {admissionContacts.map((contact, index) => (
                                <div
                                    key={contact.name}
                                    className="group flex flex-col justify-between border border-[#20235A]/10 bg-white p-6 transition-all duration-300 hover:border-[#D2B87C]/70 hover:shadow-[0_12px_30px_rgba(32,35,90,0.06)] sm:p-7"
                                >
                                    <div>
                                        <span className="font-display text-sm italic text-[#B99B5E]">
                                            CONTACT 0{index + 1}
                                        </span>

                                        <h3 className="mt-4 font-display text-xl font-semibold text-[#20235A]">
                                            {contact.name}
                                        </h3>

                                        <p className="mt-1 font-sans text-xs text-slate-500">
                                            {contact.role}
                                        </p>
                                    </div>

                                    <a
                                        href={contact.href}
                                        className="mt-7 flex items-center justify-between border-t border-[#20235A]/10 pt-4 font-sans text-sm font-semibold text-[#20235A] transition-colors duration-300 hover:text-[#A1844D]"
                                    >
                                        {contact.phone}
                                        <ArrowUpRight
                                            size={17}
                                            className="text-[#B99B5E] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                                        />
                                    </a>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>




            </main>

            <FooterSection />
        </>
    );
};

export default page;