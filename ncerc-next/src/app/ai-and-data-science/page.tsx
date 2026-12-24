import SiteHeader from "@/components/header/SiteHeader";
import FooterSection from "@/components/home/FooterSection";
import type { Metadata } from "next";
import {
    ArrowRight,
    ArrowUpRight,
    BarChart3,
    BrainCircuit,
    BriefcaseBusiness,
    Building2,
    Check,
    ChevronRight,
    Code2,
    Database,
    GraduationCap,
    LineChart,
    Network,
    Sparkles,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { asset } from "@/lib/asset";

export const metadata: Metadata = {
    title: "Best M.Tech Artificial Intelligence and Data Science Colleges in Kerala",

    description:
        "M.Tech Artificial Intelligence and Data Science at NCERC, with advanced learning in AI, Machine Learning, Big Data Analytics, Deep Learning and Data Mining.",

    keywords: [
        "M.Tech Data Science Course in Kerala",
        "M.Tech AI and Data Science in Kerala",
        "M.Tech AI and Data Science Admission 2026",
        "M.Tech AI and Data Science",
    ],

    alternates: {
        canonical: "https://ncerc.ac.in/ai-and-data-science",
    },

    openGraph: {
        title: "Best M.Tech Artificial Intelligence and Data Science Colleges in Kerala",
        description:
            "M.Tech Artificial Intelligence and Data Science at NCERC, with advanced learning in AI, Machine Learning, Big Data Analytics, Deep Learning and Data Mining.",
        url: "https://ncerc.ac.in/ai-and-data-science",
        siteName: "Nehru College of Engineering and Research Centre",
        locale: "en_IN",
        type: "website",
    },

    twitter: {
        card: "summary_large_image",
        title: "Best M.Tech Artificial Intelligence and Data Science Colleges in Kerala",
        description:
            "M.Tech Artificial Intelligence and Data Science at NCERC, with advanced learning in AI, Machine Learning, Big Data Analytics, Deep Learning and Data Mining.",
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

const page = () => {
    const disciplines = [
        "Artificial Intelligence",
        "Machine Learning",
        "Data Mining",
        "Big Data Analytics",
        "Deep Learning",
        "Natural Language Processing",
        "Data Visualization",
        "Statistical Modelling",
    ];

    const keyAreas = [
        "Mathematical Foundations for Data Science",
        "Big Data Analytics",
        "Natural Language Processing",
        "Artificial Intelligence Algorithms",
        "Data Visualization and Interpretation",
        "Research Methodology and Dissertation",
        "Machine Learning and Deep Learning",
        "Data Mining and Data Warehousing",
        "Computer Vision",
        "Optimization Techniques",
        "AI Ethics and Responsible AI",
    ];

    const advantages = [
        {
            number: "01",
            title: "Ph.D. Research Opportunities",
            description:
                "As an approved Ph.D. Research Centre under APJ Abdul Kalam Technological University, NCERC provides opportunities to explore advanced research and doctoral studies in emerging technologies.",
            icon: GraduationCap,
        },
        {
            number: "02",
            title: "Industry-Relevant Curriculum",
            description:
                "At NCERC, M.Tech AI and Data Science  programme covers Artificial Intelligence, Machine Learning and Big Data Analytics, introducing students to technologies and applications shaping modern industries.",
            icon: BriefcaseBusiness,
        },
        {
            number: "03",
            title: "Research & Innovation Culture",
            description:
                "Students can engage in research projects, innovation activities and collaborative initiatives with faculty members and research scholars to explore emerging technological challenges.",
            icon: Sparkles,
        },
        {
            number: "04",
            title: "Advanced Laboratories",
            description:
                "Computing laboratories, AI tools and data analytics platforms support practical experimentation, technical learning and the application of advanced concepts.",
            icon: Database,
        },
        {
            number: "05",
            title: "Skill-Based Learning",
            description:
                "Our programme highlights programming, algorithm design, data analysis and AI-based problem-solving, helping students develop the technical and analytical skills needed for professional growth. Explore M.Tech AI and Data Science Admission 2026 at NCERC to take the next step towards advanced learning in intelligent technologies. ",
            icon: Code2,
        },
    ];

    const careerRoles = [
        "Data Scientist",
        "Artificial Intelligence Engineer",
        "Machine Learning Engineer",
        "Data Analyst",
        "AI Research Scientist",
        "Big Data Engineer",
        "Business Intelligence Analyst",
        "AI Software Developer",
        "Data Engineer",
        "Robotics and Automation Engineer",
    ];

    const industries = [
        "Information Technology",
        "Healthcare and Medical Research",
        "Finance and Banking",
        "E-commerce and Digital Marketing",
        "Telecommunications",
        "Automotive and Robotics",
        "Cybersecurity",
        "Smart Cities and IoT",
        "Government and Research Organizations",
    ];

    const futureAreas = [
        {
            title: "Automation & Intelligent Systems",
            icon: BrainCircuit,
        },
        {
            title: "Predictive Analytics",
            icon: LineChart,
        },
        {
            title: "Smart Digital Platforms",
            icon: Network,
        },
        {
            title: "Data-Driven Decision Making",
            icon: BarChart3,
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
                        <div className="grid min-h-[700px] items-stretch lg:grid-cols-[1fr_0.82fr]">
                            {/* Hero Content */}
                            <div className="flex flex-col justify-center py-20 lg:py-28 lg:pr-16">
                                <div className="mb-8 flex items-center gap-4">
                                    <span className="h-px w-12 bg-[#D2B87C]" />

                                    <span className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#D2B87C]">
                                        Postgraduate Programme
                                    </span>
                                </div>

                                <h1 className="max-w-4xl font-serif text-[44px] leading-[0.98] tracking-[-0.035em] text-white sm:text-[58px] lg:text-[68px] xl:text-[76px]">
                                    M.Tech.
                                    <span className="block text-[#D2B87C]">
                                        Artificial Intelligence
                                    </span>
                                    <span className="block">& Data Science</span>
                                </h1>

                                <p className="mt-8 max-w-2xl text-[16px] leading-8 text-white/70 sm:text-[17px]">
                                    Focusing on artificial intelligence, machine learning, big data analytics and intelligent computing, the M.Tech Artificial Intelligence & Data Science is an advanced postgraduate programme that prepares students to develop data-driven solutions and explore emerging technologies. Explore M.Tech AI and Data Science in Kerala at NCERC, which opens opportunities for advanced learning, research and innovation.
                                </p>

                                <div className="mt-10 flex flex-wrap items-center gap-5">
                                    <a
                                        href="#about"
                                        className="group inline-flex w-full items-center justify-center gap-3 bg-[#D2B87C] px-6 py-4 text-sm font-semibold text-[#20235A] transition hover:bg-white sm:w-auto"
                                    >
                                        Explore Programme
                                        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                                    </a>

                                    <div className="flex w-full items-center justify-center gap-3 text-center text-sm text-white/55 sm:w-auto">
                                        <span className="h-2 w-2 shrink-0 rounded-full bg-[#D2B87C]" />
                                        Two-Year Postgraduate Programme
                                    </div>
                                </div>
                            </div>

                            {/* Hero Image */}
                            <div className="relative min-h-[430px] overflow-hidden lg:min-h-full">
                                <Image
                                    src={asset("/images/dpt/Mtech-Ai-Data-Science/M.Tech_Ai_Data_Science.webp")}
                                    alt="Artificial intelligence and data science technology"
                                    className="absolute inset-0 h-full w-full object-cover"
                                    width={1000}
                                    height={750}
                                    sizes="(max-width: 1024px) 100vw, 400px"
                                />
                                <div className="absolute inset-0 bg-gradient-to-r from-[#20235A] via-[#20235A]/25 to-transparent" />

                                <div className="absolute bottom-8 left-8 right-8 hidden border border-white/20 bg-[#20235A]/75 p-6 backdrop-blur-md sm:left-10 sm:right-10 sm:p-7 lg:block">
                                    <div className="flex items-start justify-between gap-5">
                                        <div>
                                            <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#D2B87C]">
                                                Programme Focus
                                            </span>

                                            <p className="mt-3 max-w-sm font-serif text-left text-[23px] leading-tight text-white hyphens-auto">
                                                Intelligence, data, algorithms & innovation.
                                            </p>
                                        </div>

                                        <Code2 className="mt-1 h-6 w-6 shrink-0 text-[#D2B87C]" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="h-px bg-[#D2B87C]/20" />
                </section>

                {/* =========================================================
            ABOUT
        ========================================================== */}
                <section
                    id="about"
                    className="mx-auto max-w-[1440px] px-6 py-20 sm:px-10 lg:px-16 lg:py-28"
                >
                    <div className="grid gap-12 lg:grid-cols-[0.65fr_1.35fr] lg:gap-24">
                        <div>
                            <div className="flex items-center gap-3">
                                <Sparkles className="h-5 w-5 text-[#8F7746]" />

                                <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#8F7746]">
                                    About the Programme
                                </span>
                            </div>

                            <div className="mt-7 h-px w-full bg-[#20235A]/10" />

                            <div className="mt-7">
                                <span className="font-serif text-5xl text-[#20235A]">
                                    AI + Data
                                </span>

                                <p className="mt-2 max-w-[220px] text-xs uppercase leading-5 tracking-[0.14em] text-[#1E1917]/45">
                                    Intelligent technologies for a data-driven future
                                </p>
                            </div>
                        </div>

                        <div>
                            <h2 className="max-w-4xl font-serif text-[38px] leading-[1.08] tracking-[-0.025em] text-[#20235A] sm:text-[48px] lg:text-[56px]">
                                Transforming complex data into intelligent solutions and meaningful innovation.
                            </h2>

                            <div className="mt-8 space-y-6 text-[16px] leading-8 text-[#1E1917]/65 sm:text-[17px]">
                                <p>
                                    Artificial Intelligence and Data Science have the power to reshape modern computing through intelligent automation, predictive analytics and data-driven decision-making. The M.Tech AI and Data Science in Kerala at Nehru College of Engineering and Research Centre (NCERC) develops advanced knowledge in Artificial Intelligence, Machine Learning, Big Data Analytics and Computational Intelligence. Integrating theoretical foundations with practical applications, the programme prepares students to design intelligent systems and address real-world challenges. NCERC's recognition as an approved PhD. Research Centre under APJ Abdul Kalam Technological University (KTU) further supports research and innovation in emerging technological fields.
                                </p>


                            </div>
                        </div>
                    </div>
                </section>

                {/* =========================================================
            WHAT IS M.TECH AI & DATA SCIENCE
        ========================================================== */}
                <section className="bg-[#F2EFE8]">
                    <div className="mx-auto max-w-[1440px] px-6 py-20 sm:px-10 lg:px-16 lg:py-28">
                        <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
                            <div>
                                <div className="mb-5 flex items-center gap-3">
                                    <span className="h-px w-10 bg-[#8F7746]" />

                                    <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#8F7746]">
                                        Programme Overview
                                    </span>
                                </div>

                                <h2 className="font-serif text-[40px] leading-[1.06] tracking-[-0.025em] text-[#20235A] sm:text-[52px]">
                                    Where Artificial Intelligence meets Data Science
                                </h2>

                                <p className="mt-7 max-w-xl text-[16px] leading-8 text-[#1E1917]/65">
                                    M.Tech Artificial Intelligence & Data Science is a two-year postgraduate engineering programme that combines intelligent computing, machine learning, statistical modelling and big data analytics.  If you are a student exploring the M.Tech Data Science Course in Kerala, NCERC’s programme is a suitable choice which develops expertise in designing intelligent systems, analysing complex datasets and building data-driven solutions
                                </p>

                                <div className="mt-9 flex items-center gap-4">
                                    <div className="flex h-12 w-12 items-center justify-center bg-[#20235A] text-[#D2B87C]">
                                        <Database className="h-5 w-5" />
                                    </div>

                                    <div>
                                        <span className="block text-sm font-semibold text-[#20235A]">
                                            Data + Intelligence
                                        </span>
                                        <span className="text-xs text-[#1E1917]/50">
                                            Integrated multidisciplinary learning
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <div>
                                <p className="mb-7 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8F7746]">
                                    Programme Integrates
                                </p>

                                <div className="grid gap-px overflow-hidden border border-[#20235A]/10 bg-[#20235A]/10 sm:grid-cols-2">
                                    {disciplines.map((discipline, index) => (
                                        <div
                                            key={discipline}
                                            className="group flex items-center justify-between gap-5 bg-white p-6 transition hover:bg-[#20235A]"
                                        >
                                            <div className="flex items-center gap-4">
                                                <span className="font-serif text-sm text-[#8F7746] group-hover:text-[#D2B87C]">
                                                    {String(index + 1).padStart(2, "0")}
                                                </span>

                                                <span className="font-serif text-[21px] leading-tight text-[#20235A] transition-colors group-hover:text-white">
                                                    {discipline}
                                                </span>
                                            </div>

                                            <ArrowUpRight className="h-4 w-4 shrink-0 text-[#20235A]/20 transition group-hover:text-[#D2B87C]" />
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* =========================================================
            KEY AREAS OF STUDY
        ========================================================== */}
                <section className="mx-auto max-w-[1440px] px-6 py-20 sm:px-10 lg:px-16 lg:py-28">
                    <div className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-24">
                        <div>
                            <div className="sticky top-28">
                                <div className="flex items-center gap-3">
                                    <span className="h-px w-10 bg-[#8F7746]" />

                                    <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#8F7746]">
                                        Key Areas of Study
                                    </span>
                                </div>

                                <h2 className="mt-6 font-serif text-[40px] leading-[1.05] tracking-[-0.025em] text-[#20235A] sm:text-[50px]">
                                    Learning Beyond Conventional Computing
                                </h2>

                                <p className="mt-6 max-w-md text-[15px] leading-8 text-[#1E1917]/60">
                                    The M.Tech AI and Data Science curriculum incorporates mathematical foundations, Artificial Intelligence algorithms, Machine Learning, Deep Learning, Big Data Analytics, Natural Language Processing, Computer Vision and Data Mining. This course equips the students to develop the technical expertise to address complex challenges in a rapidly evolving digital landscape, making it a relevant M.Tech Data Science Course in Kerala.
                                </p>

                                <div className="mt-9 inline-flex items-center gap-3 border border-[#20235A]/15 px-5 py-3">
                                    <BrainCircuit className="h-4 w-4 text-[#8F7746]" />

                                    <span className="text-xs font-semibold uppercase tracking-[0.15em] text-[#20235A]">
                                        {keyAreas.length} Study Areas
                                    </span>
                                </div>
                            </div>
                        </div>

                        <div className="border-t border-[#20235A]/15">
                            {keyAreas.map((area, index) => (
                                <div
                                    key={area}
                                    className="group flex items-center justify-between gap-6 border-b border-[#20235A]/15 py-6 sm:py-7"
                                >
                                    <div className="flex items-center gap-6">
                                        <span className="font-serif text-sm text-[#8F7746]">
                                            {String(index + 1).padStart(2, "0")}
                                        </span>

                                        <h3 className="font-serif text-[21px] leading-tight text-[#20235A] transition-colors duration-300 group-hover:text-[#8F7746] sm:text-[25px]">
                                            {area}
                                        </h3>
                                    </div>

                                    <ChevronRight className="h-5 w-5 shrink-0 text-[#20235A]/20 transition-all duration-300 group-hover:translate-x-1 group-hover:text-[#8F7746]" />
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* =========================================================
            ADVANTAGES
        ========================================================== */}
                <section className="bg-[#20235A]">
                    <div className="mx-auto max-w-[1440px] px-6 py-20 sm:px-10 lg:px-16 lg:py-28">
                        <div className="grid gap-14 lg:grid-cols-[0.72fr_1.28fr] lg:gap-24">
                            <div>
                                <div className="flex items-center gap-3">
                                    <span className="h-px w-10 bg-[#D2B87C]" />

                                    <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#D2B87C]">
                                        Why NCERC
                                    </span>
                                </div>

                                <h2 className="mt-7 max-w-xl font-serif text-[40px] leading-[1.06] tracking-[-0.025em] text-white sm:text-[52px]">
                                    An Academic Environment for Learning, Research and Innovation.
                                </h2>

                                <p className="mt-7 max-w-lg text-[16px] leading-8 text-white/60">
                                    NCERC's M.Tech AI and Data Science programme combines advanced academic learning with practical exposure, research opportunities and technical skill development.
                                </p>
                            </div>

                            <div className="border-t border-white/10">
                                {advantages.map((advantage) => {
                                    const Icon = advantage.icon;

                                    return (
                                        <div
                                            key={advantage.number}
                                            className="group grid gap-6 border-b border-white/10 py-7 sm:grid-cols-[70px_1fr_auto] sm:items-start sm:py-8"
                                        >
                                            <span className="font-serif text-sm text-[#D2B87C]">
                                                {advantage.number}
                                            </span>

                                            <div>
                                                <h3 className="font-serif text-[27px] leading-tight text-white">
                                                    {advantage.title}
                                                </h3>

                                                <p className="mt-3 max-w-2xl text-sm leading-7 text-white/50">
                                                    {advantage.description}
                                                </p>
                                            </div>

                                            <div className="flex h-11 w-11 items-center justify-center border border-white/10 transition group-hover:border-[#D2B87C]/50">
                                                <Icon className="h-5 w-5 text-[#D2B87C]" />
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                </section>

                {/* =========================================================
            SKILL BASED LEARNING
        ========================================================== */}
                <section className="mx-auto max-w-[1440px] px-6 py-20 sm:px-10 lg:px-16 lg:py-28">
                    <div className="grid overflow-hidden border border-[#20235A]/10 lg:grid-cols-[0.85fr_1.15fr]">
                        <div className="bg-[#F2EFE8] p-8 sm:p-12 lg:p-14">
                            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8F7746]">
                                Skill-Based Learning
                            </span>

                            <h2 className="mt-6 font-serif text-[38px] leading-[1.06] tracking-[-0.025em] text-[#20235A] sm:text-[48px]">
                                Building practical expertise in AI and Data Science.
                            </h2>

                            <p className="mt-6 max-w-lg text-[15px] leading-8 text-[#1E1917]/60">
                                The M.Tech AI and Data Science in Kerala programme at NCERC emphasises programming proficiency, algorithm design, data analysis, statistical modelling and AI-based problem-solving. By incorporating practical applications and research-oriented learning, students develop the technical and analytical skills required to work with intelligent systems and next-generation AI and data science applications.
                            </p>
                        </div>

                        <div className="grid bg-white sm:grid-cols-2">
                            {[
                                "Programming Skills",
                                "Algorithm Design",
                                "Data Analysis Techniques",
                                "AI-Based Problem Solving",
                            ].map((skill, index) => (
                                <div
                                    key={skill}
                                    className="border-b border-[#20235A]/10 p-7 sm:p-9"
                                >
                                    <div className="flex h-10 w-10 items-center justify-center bg-[#20235A] text-[#D2B87C]">
                                        <Check className="h-4 w-4" />
                                    </div>

                                    <span className="mt-7 block font-serif text-sm text-[#8F7746]">
                                        {String(index + 1).padStart(2, "0")}
                                    </span>

                                    <h3 className="mt-3 font-serif text-[25px] leading-tight text-[#20235A]">
                                        {skill}
                                    </h3>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* =========================================================
            CAREER OPPORTUNITIES
        ========================================================== */}

                <section className="bg-[#F2EFE8]">
                    <div className="mx-auto max-w-[1440px] px-6 py-20 sm:px-10 lg:px-16 lg:py-28">

                        {/* Section Heading */}
                        <div className="mb-14  lg:mb-16">
                            <div className="mb-6 flex items-center gap-3">
                                <BriefcaseBusiness className="h-5 w-5 text-[#8F7746]" />

                                <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#8F7746]">
                                    Career Opportunities
                                </span>
                            </div>

                            <h2 className="font-serif text-[36px] leading-[1.12] tracking-[-0.025em] text-[#20235A] sm:text-5xl lg:text-[58px]">
                                Explore career pathways across AI, analytics and intelligent computing.
                            </h2>

                            <p className="mt-6  text-sm leading-7 text-[#1E1917]/65 sm:text-base sm:leading-8">
                                If you are a graduate of the M.Tech AI and Data Science programme at NCERC, then you can explore professional opportunities in Artificial Intelligence, Machine Learning, Data Analytics, Software Development and Research. From developing intelligent applications to interpreting complex datasets, the programme prepares students for specialised roles across technology, engineering and data-driven industries.
                            </p>
                        </div>

                        {/* Career Roles */}
                        <div className="border-t border-[#20235A]/15 pt-8">
                            <div className="mb-8 flex items-center justify-between">
                                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8F7746]">
                                    Popular Job Roles
                                </p>

                                <span className="text-xs text-[#20235A]/45">
                                    Career Pathways
                                </span>
                            </div>

                            <div className="grid gap-0 sm:grid-cols-2 lg:grid-cols-3">
                                {careerRoles.map((role, index) => (
                                    <div
                                        key={role}
                                        className="group flex min-h-[100px] items-center gap-5 border-b border-[#20235A]/15 py-6 sm:pr-6 sm:even:pl-6 lg:pr-8 lg:odd:pl-0 lg:even:pl-8 lg:[&:nth-child(3n+1)]:pl-0 lg:[&:nth-child(3n+2)]:border-l lg:[&:nth-child(3n+2)]:pl-8 lg:[&:nth-child(3n)]:border-l lg:[&:nth-child(3n)]:pl-8"
                                    >
                                        <span className="font-serif text-sm text-[#8F7746]/70">
                                            {String(index + 1).padStart(2, "0")}
                                        </span>

                                        <span className="flex-1 font-serif text-lg leading-snug text-[#20235A] transition-colors duration-300 group-hover:text-[#8F7746] sm:text-xl">
                                            {role}
                                        </span>

                                        <ArrowUpRight className="h-4 w-4 shrink-0 text-[#8F7746] opacity-60 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:opacity-100" />
                                    </div>
                                ))}
                            </div>
                        </div>

                    </div>
                </section>


                {/* =========================================================
            INDUSTRIES
        ========================================================== */}
                <section className="mx-auto max-w-[1440px] px-6 py-20 sm:px-10 lg:px-16 lg:py-28">
                    <div className="mb-14 ">
                        <div className="mb-5 flex items-center gap-3">
                            <span className="h-px w-10 bg-[#8F7746]" />

                            <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#8F7746]">
                                Industry Applications
                            </span>
                        </div>

                        <h2 className="font-serif text-[40px] leading-[1.06] tracking-[-0.025em] text-[#20235A] sm:text-[52px]">
                            Applying AI and Data Science to real-world challenges.
                        </h2>

                        <p className="mt-6 text-[16px] leading-8 text-[#1E1917]/60">
                            The M.Tech AI and Data Science programme introduces students to technologies transforming industries through intelligent automation, predictive analytics and data-driven decision-making. AI and data science offer applications across diverse professional sectors, from healthcare diagnostics and financial forecasting to e-commerce, robotics, cybersecurity and smart infrastructure.
                        </p>
                    </div>

                    <div className="grid gap-px overflow-hidden border border-[#20235A]/10 bg-[#20235A]/10 sm:grid-cols-2 lg:grid-cols-3">
                        {industries.map((industry, index) => (
                            <div
                                key={industry}
                                className="group flex min-h-[150px] flex-col justify-between bg-white p-7 transition-colors duration-300 hover:bg-[#20235A] sm:p-8"
                            >
                                <div className="flex items-start justify-between gap-5">
                                    <Building2 className="h-5 w-5 text-[#8F7746] transition group-hover:text-[#D2B87C]" />

                                    <span className="font-serif text-sm text-[#20235A]/25 transition group-hover:text-white/25">
                                        {String(index + 1).padStart(2, "0")}
                                    </span>
                                </div>

                                <h3 className="mt-8 font-serif text-[22px] leading-tight text-[#20235A] transition group-hover:text-white">
                                    {industry}
                                </h3>
                            </div>
                        ))}
                    </div>

                    <div className="mt-8 flex items-center gap-4 border-l-2 border-[#D2B87C] pl-5">
                        <p className="max-w-4xl text-sm leading-7 text-[#1E1917]/55">
                            Applications include autonomous vehicles, healthcare
                            diagnostics, financial forecasting, and personalized
                            recommendation systems.
                        </p>
                    </div>
                </section>

                {/* =========================================================
            FUTURE SCOPE
        ========================================================== */}
                <section className="bg-[#20235A]">
                    <div className="mx-auto max-w-[1440px] px-6 py-20 sm:px-10 lg:px-16 lg:py-28">
                        <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
                            <div>
                                <div className="flex items-center gap-3">
                                    <span className="h-px w-10 bg-[#D2B87C]" />

                                    <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#D2B87C]">
                                        Future Scope
                                    </span>
                                </div>

                                <h2 className="mt-7 max-w-xl font-serif text-[40px] leading-[1.06] tracking-[-0.025em] text-white sm:text-[52px]">
                                    Shaping the future through AI and data-driven innovation.
                                </h2>

                                <p className="mt-7 max-w-lg text-[16px] leading-8 text-white/60">
                                    The M.Tech AI and Data Science programme prepares students to explore evolving fields such as intelligent automation, predictive analytics, machine learning and advanced data science applications, opening pathways to research and professional opportunities in a technology-driven world.
                                </p>
                            </div>

                            <div className="grid gap-px overflow-hidden border border-white/10 bg-white/10 sm:grid-cols-2">
                                {futureAreas.map((area, index) => {
                                    const Icon = area.icon;

                                    return (
                                        <div
                                            key={area.title}
                                            className="group bg-[#20235A] p-8 transition hover:bg-[#292C69] sm:p-10"
                                        >
                                            <div className="flex items-start justify-between">
                                                <div className="flex h-12 w-12 items-center justify-center border border-[#D2B87C]/30">
                                                    <Icon className="h-5 w-5 text-[#D2B87C]" />
                                                </div>

                                                <span className="font-serif text-sm text-white/20">
                                                    {String(index + 1).padStart(2, "0")}
                                                </span>
                                            </div>

                                            <h3 className="mt-10 max-w-xs font-serif text-[26px] leading-tight text-white">
                                                {area.title}
                                            </h3>

                                            <div className="mt-7 h-px w-8 bg-[#D2B87C]/50 transition-all duration-300 group-hover:w-14" />
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                </section>

                {/* =========================================================
            CLOSING STATEMENT
        ========================================================== */}

                <section className="overflow-hidden bg-[#F2EFE8]">
                    <div className="mx-auto max-w-[1440px] px-6 py-20 sm:px-10 lg:px-16 lg:py-28">

                        {/* Section Label */}
                        <div className="mb-12 flex items-center gap-4">
                            <span className="h-px w-10 bg-[#8F7746]" />
                            <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#8F7746]">
                                The NCERC Advantage
                            </span>
                        </div>

                        {/* Main Content */}
                        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">

                            {/* Image */}
                            <div className="relative">
                                <div className="relative aspect-[5/4] w-full overflow-hidden">
                                    <Image
                                        src={asset("/images/dpt/Mtech-Ai-Data-Science/ai_datascience_image.webp")}
                                        alt="Artificial intelligence and data science research"
                                        fill
                                        sizes="(max-width: 1024px) 100vw, 55vw"
                                        className="object-cover object-center "
                                    />
                                </div>

                                {/* Image Accent */}
                                <div className="absolute -bottom-4 -right-4 -z-10 h-full w-full border border-[#D2B87C]" />
                            </div>

                            {/* Content */}
                            <div className="relative lg:py-8">
                                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8F7746]">
                                    Learning Beyond Classrooms
                                </span>

                                <h2 className="mt-6 font-serif text-[36px] leading-[1.12] tracking-[-0.025em] text-[#20235A] sm:text-[46px] lg:text-[52px]">
                                    Advancing AI knowledge through research, learning and innovation.
                                </h2>

                                <div className="my-7 h-px w-16 bg-[#D2B87C]" />

                                <p className="max-w-2xl text-[15px] leading-8 text-[#1E1917]/65 sm:text-base">
                                    Students exploring M.Tech AI and Data Science in Kerala can consider the postgraduate programme offered by Nehru College of Engineering and Research Centre (NCERC). We offers an academic environment focused on advanced computing, intelligent technologies and data-driven innovation. With modern infrastructure, research-oriented learning and recognition as an approved Ph.D. Research Centre under APJ Abdul Kalam Technological University, NCERC supports students in pursuing higher studies, research and professional opportunities in Artificial Intelligence and Data Science.
                                </p>

                                {/* Supporting Highlights */}
                                <div className="mt-9 grid grid-cols-2 gap-6 border-t border-[#20235A]/15 pt-7">
                                    <div>
                                        <span className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8F7746]">
                                            Academic Focus
                                        </span>
                                        <p className="font-serif text-lg text-[#20235A]">
                                            Advanced Computing
                                        </p>
                                    </div>

                                    <div>
                                        <span className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8F7746]">
                                            Research Focus
                                        </span>
                                        <p className="font-serif text-lg text-[#20235A]">
                                            Intelligent Innovation
                                        </p>
                                    </div>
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

export default page;