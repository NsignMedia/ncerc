import type { Metadata } from "next";
import React from "react";
import SiteHeader from "@/components/header/SiteHeader";
import FooterSection from "@/components/home/FooterSection";
import {
    ArrowUpRight,
    Award,
    Laptop,
    ArrowRight,
} from "lucide-react";
import McaNavigation from "./mcanavigation/mcanavigation";
import Image from "next/image";
import { asset } from "@/lib/asset";
import McaFaq from "./McaFaq";
export const metadata: Metadata = {
    title: "Best MCA Colleges in Kerala | MCA Colleges in Kerala, Thrissur",

    description:
        " MCA at NCERC, an NBA-accredited, Best MCA college in kerala , providing software development, computer applications, practical projects, industry exposure and placement support.",

    keywords: [
        "Best MCA College in Kerala",
        "MCA College in Thrissur",
        "Best MCA colleges in Kerala",
        "Top MCA college in kerala",
        "Best MCA college in South India",
    ],

    alternates: {
        canonical: "https://ncerc.ac.in/mca",
    },

    openGraph: {
        title: "Best MCA Colleges in Kerala | MCA Colleges in Kerala, Thrissur",
        description:
            "MCA at NCERC, an NBA-accredited, Best MCA college in kerala, providing software development, computer applications, practical projects, industry exposure and placement support.",
        url: "https://ncerc.ac.in/mca",
        siteName: "Nehru College of Engineering and Research Centre",
        locale: "en_IN",
        type: "website",
    },

    twitter: {
        card: "summary_large_image",
        title: "Best MCA Colleges in Kerala | MCA Colleges in Kerala, Thrissur",
        description:
            "MCA at NCERC, an NBA-accredited, Best MCA college in kerala, providing software development, computer applications, practical projects, industry exposure and placement support.",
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

export default function McaPage() {
    return (
        <main className="min-h-screen overflow-x-hidden bg-[#FAF7F2] text-[#1E1917]">
            <SiteHeader />
            {/* =====================================================
                HERO
            ===================================================== */}

            <section className="relative overflow-hidden bg-[#20235A]">
                <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16">
                    <div className="grid min-h-[720px] items-stretch lg:grid-cols-[1fr_0.82fr]">

                        {/* Hero Content */}
                        <div className="flex flex-col justify-center py-20 lg:py-28 lg:pr-16">

                            <div className="mb-8 flex flex-wrap items-center gap-4">
                                <span className="h-px w-12 bg-[#D2B87C]" />

                                <span className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#D2B87C]">
                                    Department of Computer Applications
                                </span>

                            </div>

                            <h1 className="max-w-4xl font-serif text-[46px] leading-[0.97] tracking-[-0.035em] text-white sm:text-[60px] lg:text-[70px] xl:text-[78px]">
                                Master of
                                <span className="block text-[#D2B87C]">
                                    Computer Applications
                                </span>
                            </h1>

                            <p className="mt-5 max-w-xl text-[14px] font-semibold uppercase tracking-[0.14em] text-white/50 !text-left">
                                Computing • Software Development •  Application Technologies
                            </p>

                            <p className="mt-8 max-w-2xl text-[16px] leading-8 text-white/70 sm:text-[17px] hyphens-auto">
                                Are you looking for the Best MCA College in Kerala? Then our two-year postgraduate programme at NCERC is the perfect choice. Our programme is designed to build strong technical expertise in computer applications, programming, software development and emerging technologies. Combining intensive theoretical knowledge with hands-on projects, practical learning and industry exposure, the MCA programme at NCERC prepares students for professional opportunities across the evolving IT sector.

                            </p>

                            <div className="mt-10 flex w-full flex-col gap-4 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center sm:gap-5">
                                <a
                                    href="#about"
                                    className="group inline-flex w-full items-center justify-center gap-3 bg-[#D2B87C] px-6 py-4 text-sm font-semibold text-[#20235A] transition hover:bg-white sm:w-auto"
                                >
                                    Explore MCA
                                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                                </a>

                                <a
                                    href="#eligibility"
                                    className="inline-flex w-full items-center justify-center gap-3 border border-white/25 px-6 py-4 text-sm font-semibold text-white transition hover:border-[#D2B87C] hover:text-[#D2B87C] sm:w-auto"
                                >
                                    Admission Eligibility
                                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
                                </a>
                            </div>

                            {/* Programme Information */}
                            <div className="mt-12 flex items-center gap-4 border-t border-white/10 pt-7">
                                <div className="flex h-12 w-12 items-center justify-center border border-[#D2B87C]/40">
                                    <Award className="h-5 w-5 text-[#D2B87C]" />
                                </div>

                                <div>
                                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D2B87C]">
                                        Accreditation
                                    </p>

                                    <p className="mt-1 text-sm text-white/55">
                                        NBA Accredited Programme
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Hero Image */}
                        <div className="relative min-h-[450px] overflow-hidden lg:min-h-full">
                            <Image
                                src={asset("/images/dpt/mca/Mca_Hero_img.webp")}
                                alt="Advanced computer science and technology"
                                fill
                                priority
                                sizes="(max-width: 1024px) 100vw, 45vw"
                                className="object-cover"
                            />

                            <div className="absolute inset-0 bg-gradient-to-r from-[#20235A] via-[#20235A]/20 to-transparent" />

                            <div className="absolute bottom-8 left-8 right-8 border border-white/20 bg-[#20235A]/75 p-6 backdrop-blur-md sm:left-10 sm:right-10 sm:p-7">
                                <div className="absolute bottom-8 left-8 right-8 hidden border border-white/20 bg-[#20235A]/75 p-6 backdrop-blur-md sm:left-10 sm:right-10 sm:p-7 lg:block">
                                    <div className="flex items-start justify-between gap-5">
                                        <div>
                                            <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#D2B87C]">
                                                Computing Education
                                            </span>

                                            <p className="mt-3 max-w-sm font-serif text-[23px] leading-tight text-white text-left">
                                                Knowledge, innovation and technology for tomorrow.
                                            </p>
                                        </div>

                                        <Laptop className="mt-1 h-6 w-6 shrink-0 text-[#D2B87C]" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="h-px bg-[#D2B87C]/20" />
            </section>
            {/* =====================================================
                QUICK FACTS
            ===================================================== */}
            {/* <section className="border-b border-[#1E1917]/10 bg-white">
                <div className="mx-auto grid max-w-[1440px] grid-cols-2 md:grid-cols-4">
                    {quickFacts.map((fact, index) => (
                        <div
                            key={fact.label}
                            className={`px-5 py-6 sm:px-8 lg:px-10 ${index !== quickFacts.length - 1
                                ? "border-r border-[#1E1917]/10"
                                : ""
                                }`}
                        >
                            <p className="font-serif text-[32px] leading-none tracking-[-0.025em] text-[#20235A] sm:text-[38px]">
                                {fact.number}
                            </p>

                            <p className="mt-2 text-[8px] font-semibold uppercase tracking-[0.16em] text-[#1E1917]/55 sm:text-[9px]">
                                {fact.label}
                            </p>
                        </div>
                    ))}
                </div>
            </section> */}
            <McaNavigation />
            {/* =====================================================
    MCA DEPARTMENT CONTENT
===================================================== */}
            <section className="bg-[#FAF7F2]">
                <div className="mx-auto max-w-[1440px] px-6 py-20 sm:px-10 lg:px-16 lg:py-28">

                    {/* ABOUT */}
                    <div id="about" className="grid gap-10 lg:grid-cols-[0.65fr_1.35fr] lg:gap-20">
                        <div>
                            <span className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#B99A5B]">
                                Discover MCA
                            </span>
                            <h2 className="mt-4 font-serif text-4xl leading-tight text-[#20235A] sm:text-5xl">
                                About the <br /><span className="text-[#B99A5B]">Course</span>
                            </h2>
                            <div className="mt-6 h-[2px] w-16 bg-[#D2B87C]" />
                        </div>

                        <div className="text-[15px] leading-[2] text-[#625E5A] sm:text-base">
                            <p>
                                The Master of Computer Applications (MCA) at NCERC is a two-year postgraduate programme designed to develop skilled, industry-ready professionals in computing and information technology. Spread across four semesters, the programme combines intensive theoretical learning with practical training in programming languages, software development, system software and contemporary computer applications.
                            </p>
                            <br />
                            <p>
                                This course equips students to get hands-on experience through minor projects, technical seminars, club activities and MCA Association forums that encourage collaboration, creativity and continuous learning. The programme also provides opportunities to engage with industry and undertake real-time projects during the fourth semester, helping students understand practical industry requirements and software development processes. As a reputed MCA College in Thrissur, we offer a career-focused postgraduate education in computer applications.
                            </p>
                            <br />
                            <p>
                                Supported by placement assistance and a holistic learning approach, NCERC aims to establish itself as a preferred destination for students exploring the Best MCA College in South India. With our focus on technical expertise, communication skills, problem-solving and professional ethics, the programme prepares graduates for diverse opportunities in the IT sector, research and entrepreneurship.
                            </p>
                        </div>
                    </div>

                    <div className="my-20 h-px bg-[#D2B87C]/30" />

                    {/* OBJECTIVES */}
                    <div className="grid gap-10 lg:grid-cols-[0.65fr_1.35fr] lg:gap-20">
                        <div>
                            <span className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#B99A5B]">
                                Our Approach
                            </span>
                            <h2 className="mt-4 font-serif text-4xl text-[#20235A] sm:text-5xl">
                                Programme <span className="text-[#B99A5B]">Objectives</span>
                            </h2>
                            <p className="mt-5 text-sm leading-7 text-[#77717A]">
                                The programme aims to develop strong technical knowledge,
                                professional skills and practical experience in computer
                                applications.
                            </p>
                        </div>

                        <div className="grid gap-4 sm:grid-cols-2">
                            {[
                                "To impart basic understanding of concepts, strategies, tools and techniques if Information technology.",
                                "To provide a strong foundation in all technical aspects of computers and their applications.",
                                "To develop communication capabilities and soft skills necessary for contemporary IT professionals.",
                                "To help to acquire experience in IT application in industry through projects on computer application software.",
                                "To redefine the learning experience through Club Activities, team MCA Association Forums & NCERC Holistic Approach.",
                            ].map((item, index) => (
                                <div
                                    key={index}
                                    className="group flex gap-4 border border-[#D2B87C]/25 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#D2B87C] hover:shadow-lg sm:last:col-span-2"
                                >
                                    <span className="font-serif text-2xl text-[#B99A5B]/60 transition-colors group-hover:text-[#20235A]">
                                        0{index + 1}
                                    </span>
                                    <p className="text-sm leading-7 text-[#625E5A]">
                                        {item}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="my-20 h-px bg-[#D2B87C]/30" />

                    {/* HOD MESSAGE */}
                    <div id="hod-message">
                        <div className="mb-12">
                            <span className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#B99A5B]">
                                Academic Leadership
                            </span>
                            <h2 className="mt-4 font-serif text-4xl text-[#20235A] sm:text-5xl">
                                HoD's <span className="text-[#B99A5B]">Message</span>
                            </h2>
                            <div className="mt-6 h-[2px] w-16 bg-[#D2B87C]" />
                        </div>

                        <div className="grid gap-10 lg:grid-cols-[0.65fr_1.35fr] lg:gap-16">
                            {/* HOD PROFILE */}
                            <div>
                                <div className="mx-auto max-w-[340px] overflow-hidden border border-[#D2B87C]/40 bg-white p-3 shadow-xl lg:mx-0">
                                    <div className="relative aspect-[4/5] overflow-hidden bg-[#EAE6DE]">
                                        <Image
                                            src={asset("/images/dpt/mca/Hod_mca.webp")}
                                            alt="Dr. Sudheer Sankara Marar, Professor and Head of MCA"
                                            fill
                                            sizes="(max-width: 1024px) 80vw, 340px"
                                            className="object-cover object-top"
                                        />
                                    </div>

                                    <div className="px-3 py-5 text-center">
                                        <h3 className="font-serif text-xl text-[#20235A]">
                                            Dr. Sudheer Sankara Marar
                                        </h3>
                                        <p className="mt-2 text-xs font-semibold uppercase tracking-[0.15em] text-[#B99A5B]">
                                            Professor & HOD - MCA
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* HOD MESSAGE CONTENT */}
                            <div className="space-y-6 text-[15px] leading-[2] text-[#625E5A] sm:text-base">
                                <p>
                                    Coaching students to apply knowledge and skills is one
                                    exceptionally high impact method to foster their
                                    capabilities across all scholarly disciplines.
                                </p>

                                <blockquote className="border-y border-[#D2B87C]/40 bg-white px-6 py-8 text-center sm:px-10">
                                    <span className="font-serif text-5xl leading-none text-[#D2B87C]">
                                        “
                                    </span>
                                    <p className="font-serif text-xl italic leading-relaxed text-[#20235A] sm:text-2xl ">
                                        Knowledge is the Potential.
                                        <br />
                                        Applying that knowledge is Power.
                                        <br />
                                        Understanding situations of Applications is the real wisdom..!
                                    </p>
                                    <p className="mt-5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#927B4D]">
                                        Takeda Shingen, Japanese Military leader and Warlord
                                    </p>
                                </blockquote>

                                <p>
                                    Applications play a vital role in all Computer domains
                                    as it is an end-user program that enables the users to
                                    do many things in an Information system. These
                                    applications form the core of any Computer based modus
                                    operandi systems.
                                </p>

                                <p>
                                    Today in digital era, We live in a world of diversified
                                    apps..! Lifestyle apps, Social apps, Entertainment apps,
                                    Communication apps, Governance apps.. At this point,
                                    applications are an integral part of our daily lives;
                                    even businesses that never would’ve needed apps in the
                                    past, are now rapidly getting into the game.
                                    Applications which allow performing explicit tasks are
                                    available for PCs, Mobile devices & Media platforms.
                                </p>

                                <p>
                                    The notion that ‘technology is the application of
                                    science’, reasons the precise selection of appropriate
                                    knowledge, the adoption of various criteria and the
                                    re-shaping of knowledge to make it acquiescent to the
                                    technologist.
                                </p>

                                <p>
                                    In this context, Application oriented PG programs like
                                    MCA becomes more significant and practical. Master of
                                    Computer Applications programme is a perfect blend of
                                    intensive theory and practical work, which enables the
                                    students to get familiar with the updated Computational
                                    conventions using latest programming methodologies
                                    and large number of Applications.
                                </p>

                                <p>
                                    Recently during the Covid19 period, we have been
                                    witnessing the prominent role that the IT is providing
                                    to almost all domains, be it business, education or
                                    governance.. This has undoubtfully boosted the very
                                    demand of Computer Application Professionals; and
                                    NCERC-MCA is all set to deliver that breed of
                                    specialists.
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="my-20 h-px bg-[#D2B87C]/30" />

                    {/* VISION & MISSION */}
                    <div className="grid gap-6 lg:grid-cols-2">
                        <div className="relative overflow-hidden bg-[#20235A] p-8 sm:p-12">
                            <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#D2B87C]">
                                Our Direction
                            </span>
                            <h2 className="mt-5 font-serif text-4xl text-white">
                                Our <span className="text-[#D2B87C]">Vision</span>
                            </h2>
                            <div className="my-7 h-px w-14 bg-[#D2B87C]" />
                            <p className="text-[15px] leading-[2] text-white/75">
                                To create a school of distinction for the PG students,
                                prepare them to be industry- ready, and achieve Academic
                                excellence by continuous endorsement of the Faculty team
                                in terms of Academics, Applications & Research.
                            </p>
                            <span className="absolute -bottom-12 -right-5 font-serif text-[180px] leading-none text-white/[0.04]">
                                V
                            </span>
                        </div>

                        <div className="relative overflow-hidden border border-[#D2B87C]/40 bg-white p-8 sm:p-12">
                            <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#B99A5B]">
                                Our Commitment
                            </span>
                            <h2 className="mt-5 font-serif text-4xl text-[#20235A]">
                                Our <span className="text-[#B99A5B]">Mission</span>
                            </h2>
                            <div className="my-7 h-px w-14 bg-[#D2B87C]" />
                            <div className="space-y-5 text-[14px] leading-[1.9] text-[#625E5A]">
                                <p>
                                    The Department of Computer Applications strives to
                                    provide quality and competency- based education and
                                    fine-tune the younger generation through Curricular,
                                    Co-Curricular and Extra-curricular activities so as to
                                    encounter the Professional and Personnel challenges
                                    ahead with Pragmatic skills & courage, thereby
                                    ‘Creating the True Citizens’.
                                </p>
                                <p>
                                    We intend to facilitate our students to assimilate the
                                    latest technological know-how and to imbibe discipline,
                                    culture and spiritually, and to mould them into
                                    technological giants, dedicated research scientists
                                    and intellectual leaders of the country who can spread
                                    the beams of light and happiness among the poor and the
                                    underprivileged.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* MISSION OBJECTIVES */}
                    <div className="mt-8 grid gap-4 sm:grid-cols-3">
                        {[
                            "To provide quality and competency- based Education",
                            "To fine-tune the younger generation through Curricular, Co-Curricular and Extra-curricular activities",
                            "To encounter the Professional and Personnel challenges ahead with Pragmatic skills & courage, thereby ‘Creating the True Citizens’.",
                        ].map((item, index) => (
                            <div
                                key={index}
                                className="border border-[#D2B87C]/30 bg-white p-6"
                            >
                                <span className="font-serif text-3xl text-[#D2B87C]">
                                    0{index + 1}
                                </span>
                                <p className="mt-4 text-sm leading-7 text-[#625E5A]">
                                    {item}
                                </p>
                            </div>
                        ))}
                    </div>

                    <div className="my-20 h-px bg-[#D2B87C]/30" />

                    {/* PROGRAM EDUCATIONAL OBJECTIVES */}
                    <div className="mb-10">
                        <span className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#B99A5B]">
                            Academic Framework
                        </span>
                        <h2 className="mt-4 font-serif text-4xl text-[#20235A] sm:text-5xl">
                            Programme Educational <span className="text-[#B99A5B]">Objectives</span>
                        </h2>
                        <p className="mt-4 text-sm text-[#77717A]">
                            Program Educational Objectives (PEOs)
                        </p>
                    </div>

                    <div className="grid gap-5 md:grid-cols-3">
                        {[
                            "Be successfully employed in computing profession as well as multidisciplinary domains in supportive and leadership roles.",
                            "Promote Research, Design Thinking and services in the field of Computer Applications through strong Technical skills.",
                            "Device Holistic approach focusing Methodical talents and Communication skills so as to be Industry-ready Expert or an Entrepreneur.",
                        ].map((item, index) => (
                            <div
                                key={index}
                                className="group border border-[#D2B87C]/30 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                            >
                                <span className="font-serif text-4xl text-[#D2B87C]">
                                    0{index + 1}
                                </span>
                                <h3 className="mt-5 text-xs font-bold uppercase tracking-[0.18em] text-[#20235A]">
                                    PEO {index + 1}
                                </h3>
                                <p className="mt-4 text-sm leading-7 text-[#625E5A]">
                                    {item}
                                </p>
                            </div>
                        ))}
                    </div>

                    <div className="my-20 h-px bg-[#D2B87C]/30" />

                    {/* PROGRAM OUTCOMES */}
                    <div className="mb-10">
                        <span className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#B99A5B]">
                            Graduate Attributes
                        </span>
                        <h2 className="mt-4 font-serif text-4xl text-[#20235A] sm:text-5xl">
                            Programme <span className="text-[#B99A5B]">Outcomes</span>
                        </h2>
                        <p className="mt-4 text-sm text-[#77717A]">
                            Program Outcomes (POs)
                        </p>
                    </div>

                    <div className="grid gap-4 md:grid-cols-2">
                        {[
                            {
                                title: "Foundation Knowledge",
                                description: "Apply knowledge of mathematics, programming logic and coding fundamentals for solution architecture and problem solving.",
                            },
                            {
                                title: "Problem Analysis",
                                description: "Identify, review, formulate and analyse problems for primarily focusing on customer requirements using critical thinking frameworks.",
                            },
                            {
                                title: "Development of Solutions",
                                description: "Design, develop and investigate problems with as an innovative approach for solutions incorporating ESG/SDG goals.",
                            },
                            {
                                title: "Modern Tool Usage",
                                description: "Select, adapt and apply modern computational tools such as development of algorithms with an understanding of the limitations including human biases.",
                            },
                            {
                                title: "Individual and Teamwork",
                                description: "Function and communicate effectively as an individual or a team leader in diverse and multidisciplinary groups. Use methodologies such as agile.",
                            },
                            {
                                title: "Project Management and Finance",
                                description: "Use the principles of project management such as scheduling, work breakdown structure and be conversant with the principles of Finance for profitable project management.",
                            },
                            {
                                title: "Ethics",
                                description: "Commit to professional ethics in managing software projects with financial aspects. Learn to use new technologies for cyber security and insulate customers from malware",
                            },
                            {
                                title: "Life-long learning",
                                description: "Change management skills and the ability to learn, keep up with contemporary technologies and ways of working",
                            },
                        ].map((item, index) => (
                            <div
                                key={index}
                                className="flex gap-5 border border-[#D2B87C]/25 bg-white p-6 transition-colors duration-300 hover:border-[#D2B87C]"
                            >
                                <span className="flex h-11 w-11 shrink-0 items-center justify-center bg-[#20235A] font-serif text-sm text-[#D2B87C]">
                                    {`PO${index + 1}`}
                                </span>
                                <div>
                                    <h3 className="font-serif text-xl text-[#20235A]">
                                        {item.title}
                                    </h3>
                                    <p className="mt-2 text-sm leading-7 text-[#77717A]">
                                        {item.description}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="my-20 h-px bg-[#D2B87C]/30" />

                    {/* PROGRAM SPECIFIC OUTCOMES */}
                    <div className="mb-10">
                        <span className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#B99A5B]">
                            Specialised Competencies
                        </span>
                        <h2 className="mt-4 font-serif text-4xl text-[#20235A] sm:text-5xl">
                            Programme Specific <span className="text-[#B99A5B]">Outcomes</span>
                        </h2>
                        <p className="mt-4 text-sm text-[#77717A]">
                            Program Specific Outcomes (PSOs)
                        </p>
                    </div>

                    <div className="grid gap-5 md:grid-cols-3">
                        {[
                            "Ability to apply Sci-Tech knowledge to analyse, design and develop computing solutions by employing modern computer languages, environments and Digital platforms that can solve complex problems",
                            "Ability to anticipate the changing direction of computational technology, evaluate it and communicate the likely utility of that for building software systems that would perform tasks related to Industry, Research and Academia",
                            "Ability to inculcate the Holistic wisdom of Engineering and Management principles to accomplish projects effectively and create innovative career path",
                        ].map((item, index) => (
                            <div
                                key={index}
                                className="border-t-2 border-[#D2B87C] bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                            >
                                <span className="font-serif text-4xl text-[#D2B87C]">
                                    0{index + 1}
                                </span>
                                <h3 className="mt-4 text-xs font-bold uppercase tracking-[0.18em] text-[#20235A]">
                                    PSO {index + 1}
                                </h3>
                                <p className="mt-4 text-sm leading-7 text-[#625E5A]">
                                    {item}
                                </p>
                            </div>
                        ))}
                    </div>

                    <div className="my-20 h-px bg-[#D2B87C]/30" />

                    {/* ELIGIBILITY */}
                    <div
                        id="eligibility"
                        className="relative overflow-hidden bg-[#20235A] p-8 sm:p-12 lg:p-16"
                    >
                        <div className="relative z-10 grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
                            <div>
                                <span className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#D2B87C]">
                                    Admission Requirements
                                </span>
                                <h2 className="mt-5 font-serif text-4xl leading-tight text-white sm:text-5xl">
                                    MCA Admission <span className="text-[#D2B87C]">Eligibility</span>
                                </h2>
                                <div className="my-7 h-[2px] w-16 bg-[#D2B87C]" />
                                <p className="text-sm leading-7 text-white/60">
                                    Eligibility Criteria For 2 Year MCA Program
                                </p>
                            </div>

                            <div className="space-y-6">
                                <div className="flex gap-5 border border-white/15 bg-white/[0.05] p-6">
                                    <span className="font-serif text-3xl text-[#D2B87C]">
                                        01
                                    </span>
                                    <div>
                                        <h3 className="font-serif text-xl text-white">
                                            Qualifying Degree
                                        </h3>
                                        <p className="mt-3 text-sm leading-8 text-white/70">
                                            Candidates should have Passed BCA / Bachelor
                                            Degree in Computer Science Engineering or
                                            equivalent Degree
                                            <br />
                                            <span className="my-2 block text-xs font-bold uppercase tracking-[0.2em] text-[#D2B87C]">
                                                OR
                                            </span>
                                            Passed B.Sc. /B.Com /B.A with Mathematics at
                                            10+2 Level or at Graduation Level. The
                                            candidate should have secured a minimum
                                            aggregate of 50% marks in their qualifying
                                            Exam but, it is 45% for candidates belonging
                                            to reserved category. For SC/ST candidates,
                                            a minimum pass in the degree exam is
                                            sufficient; no rounding off of percentage
                                            of marks to the nearest higher integer is
                                            permitted.
                                        </p>
                                    </div>
                                </div>

                                <div className="flex gap-5 border border-white/15 bg-white/[0.05] p-6">
                                    <span className="font-serif text-3xl text-[#D2B87C]">
                                        02
                                    </span>
                                    <div>
                                        <h3 className="font-serif text-xl text-white">
                                            Entrance Examination
                                        </h3>
                                        <p className="mt-3 text-sm leading-8 text-white/70">
                                            The candidate should be eligible in the
                                            Kerala MCA Entrance exam, being conducted
                                            by LBS.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <span className="pointer-events-none absolute -bottom-20 -right-5 font-serif text-[220px] leading-none text-white/[0.035]">
                            MCA
                        </span>
                    </div>
                </div>
            </section>
            <McaFaq />
            <FooterSection />
        </main>
    );
};


