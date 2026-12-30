import {
    ArrowUpRight,
    Award,
    BookOpen,
    Building2,
    CheckCircle2,
    FileText,
    Globe2,
    GraduationCap,
    Lightbulb,
    Microscope,
    Users,
} from "lucide-react";
import { asset } from "@/lib/asset";
import Image from "next/image";
import SiteHeader from "@/components/header/SiteHeader";
import FooterSection from "@/components/home/FooterSection";
import Link from "next/link";

const highlights = [
    {
        icon: BookOpen,
        title: "Skill-Based Curriculum",
        description:
            "Curriculum designed in line with current industry requirements to develop relevant professional skills.",
    },
    {
        icon: Microscope,
        title: "Research & Innovation",
        description:
            "Encourages research, development and industry-sponsored projects through dedicated academic initiatives.",
    },
    {
        icon: Building2,
        title: "World-Class Infrastructure",
        description:
            "Well-equipped laboratories, modern academic facilities and extensive resources support learning and research.",
    },
    {
        icon: GraduationCap,
        title: "Additional Certifications",
        description:
            "Students have opportunities to pursue additional diploma and certificate courses along with their graduation.",
    },
    {
        icon: Globe2,
        title: "Global Exposure",
        description:
            "International collaborations and university tie-ups provide students with wider academic exposure.",
    },
    {
        icon: Lightbulb,
        title: "Entrepreneurship",
        description:
            "Students are encouraged to explore entrepreneurial ideas and develop innovative solutions.",
    },
];

const advantages = [
    "IoT Centre of Excellence for industry-sponsored projects and internships.",
    "Student-centred academic environment responsive to present-day industry needs.",
    "Efficient examinations with timely publication of results.",
    "Make-up and supplementary examinations conducted within a planned academic schedule.",
    "Fast-track and accelerated examination opportunities.",
    "Strong emphasis on Research and Development.",
    "Green and eco-friendly diversified campus.",
    "MoUs with reputed industries for internships and placements.",
    "Strong alumni network supporting projects and internships.",
    "Internship opportunities during semester vacations.",
    "Career-oriented learning with placement support.",
    "Supported by NGI TBI & NSTEDB.",
];

const recognitions = [
    "Autonomous Institution",
    "NAAC Re-accredited with 'A' Grade",
    "NBA Accredited UG Programmes",
    "ISO 9001:2015 Certified Institution",
    "AICTE Approved Institution",
    "Affiliated to APJ Abdul Kalam Technological University",
];

const documents = [
    {
        title: "UGC Autonomous Status",
        description:
            "Official document relating to the autonomous status of NCERC.",
        href: "#",
    },
    {
        title: "Autonomous Status Document",
        description:
            "Official autonomous status document issued for NCERC.",
        href: asset("/documents/about-us/autonomous/Autonmous-Nehru-modified-ktu.pdf"),
    },
];

const tw = {
    page: "min-h-screen bg-white text-[#1e1917]",
    container:
        "mx-auto w-[calc(100%-48px)] max-w-[1440px] max-[900px]:w-[calc(100%-40px)] max-[640px]:w-[calc(100%-32px)]",
    eyebrow:
        "flex items-center gap-3 font-[family-name:var(--font-sans)] text-[10px] font-semibold tracking-[0.28em] text-[#987e49] uppercase max-[640px]:text-[9px]",
    eyebrowLight:
        "flex items-center gap-3 font-[family-name:var(--font-sans)] text-[10px] font-semibold tracking-[0.28em] text-[#d2b87c] uppercase max-[640px]:text-[9px]",
    title:
        "font-[family-name:var(--font-display)] text-[48px] font-semibold leading-[1.04] tracking-[-0.025em] max-[1100px]:text-[42px] max-[640px]:text-[36px] max-[640px]:leading-[1.06]",
    accent: "text-[#b69a60]",
    body:
        "font-[family-name:var(--font-sans)] text-[14px] leading-[1.85] text-[#68635e] max-[640px]:text-[13px] max-[640px]:leading-[1.8]",
    section: "py-24 max-[640px]:py-[76px]",
    goldLine: "h-px w-12 bg-[#d2b87c]",
};

function SectionEyebrow({
    children,
    light = false,
}: {
    children: React.ReactNode;
    light?: boolean;
}) {
    return (
        <div className={light ? tw.eyebrowLight : tw.eyebrow}>
            <span className={tw.goldLine} />
            {children}
        </div>
    );
}

export default function AutonomousPage() {
    return (
        <>
            <SiteHeader />

            <main className={tw.page}>

                {/* HERO */}

                <section className="relative overflow-hidden bg-[#20235a] text-white">
                    <div className="absolute inset-0">
                        {/* <Image
                            src="\images\aboutus\autonomous\college.webp"
                            alt="NCERC campus"
                            fill
                            priority
                            sizes="100vw"
                            className="object-cover object-center opacity-25"
                        /> */}

                        <div className="absolute inset-0 bg-gradient-to-r from-[#171a48] via-[#20235a]/95 to-[#20235a]/70" />

                        <div className="absolute -right-40 -top-40 h-[650px] w-[650px] rounded-full border border-[#d2b87c]/15" />

                        <div className="absolute -right-20 -top-20 h-[410px] w-[410px] rounded-full border border-[#d2b87c]/15" />
                    </div>

                    <div className={`${tw.container} relative z-10`}>
                        <div className="grid min-h-[650px] grid-cols-[1.1fr_0.9fr] items-center gap-16 py-28 max-[900px]:min-h-0 max-[900px]:grid-cols-1 max-[900px]:gap-12 max-[640px]:py-24">

                            <div className="max-w-[760px]">
                                <SectionEyebrow light>
                                    Institutional Excellence
                                </SectionEyebrow>

                                <h1 className="mt-9 font-[family-name:var(--font-display)] text-[64px] font-semibold leading-[1.02] tracking-[-0.035em] max-[1100px]:text-[56px] max-[640px]:text-[45px]">
                                    A new chapter
                                    <span className="block text-[#d2b87c]">
                                        in education.
                                    </span>
                                </h1>

                                <p className="mt-7 max-w-[590px] font-[family-name:var(--font-sans)] text-[15px] leading-[1.85] text-white/70 max-[640px]:text-sm">
                                    Nehru College of Engineering & Research Centre
                                    stands committed to academic excellence,
                                    research, innovation and industry-ready
                                    education through its autonomous framework.
                                </p>

                                <div className="mt-10 flex flex-wrap items-center gap-7 max-[640px]:flex-col max-[640px]:items-start">
                                    <Link
                                        href="#about-autonomy"
                                        className="group inline-flex w-full items-center justify-center gap-4 bg-[#d2b87c] px-7 py-4 font-[family-name:var(--font-sans)] text-[10px] font-semibold tracking-[0.18em] text-[#20235a] uppercase transition-all duration-300 hover:bg-white sm:w-fit"
                                    >
                                        Explore Autonomy
                                        <ArrowUpRight
                                            size={16}
                                            className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                                        />
                                    </Link>

                                    <div className="flex items-center gap-3 font-[family-name:var(--font-sans)] text-[9px] font-semibold tracking-[0.2em] text-white/55 uppercase">
                                        <span className="h-2 w-2 rounded-full bg-[#d2b87c]" />
                                        Established 2002
                                    </div>
                                </div>
                            </div>

                            <div className="relative mx-auto w-full max-w-[470px]">
                                <div className="absolute -right-5 -top-5 h-full w-full border border-[#d2b87c]/40" />

                                <div className="relative aspect-[4/5] overflow-hidden bg-[#161943]">
                                    <Image
                                        src={asset("/images/aboutus/autonomous/college.webp")}
                                        alt="Nehru College campus"
                                        fill
                                        sizes="(min-width: 900px) 470px, 100vw"
                                        className="object-cover transition-transform duration-700 hover:scale-105"
                                    />

                                    <div className="absolute inset-0 bg-gradient-to-t from-[#171a48]/90 via-transparent to-transparent" />

                                    <div className="absolute left-7 top-7 flex items-center gap-3 text-white">
                                        <Award size={27} strokeWidth={1.3} className="text-[#d2b87c]" />
                                        <span className="font-[family-name:var(--font-sans)] text-[9px] font-semibold tracking-[0.25em] uppercase">
                                            NCERC
                                        </span>
                                    </div>

                                    <div className="absolute bottom-8 left-8">
                                        <span className="font-[family-name:var(--font-sans)] text-[9px] font-semibold tracking-[0.25em] text-[#d2b87c] uppercase">
                                            Academic Excellence
                                        </span>

                                        <h2 className="mt-3 font-[family-name:var(--font-display)] text-4xl font-semibold text-white">
                                            Autonomous
                                            <span className="block text-[#d2b87c]">
                                                Institution.
                                            </span>
                                        </h2>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="relative z-10 border-t border-white/10">
                        <div className={`${tw.container} flex min-h-[58px] items-center justify-between font-[family-name:var(--font-sans)] text-[9px] font-semibold tracking-[0.2em] text-white/40 uppercase max-[640px]:text-[7px]`}>
                            <span>NEHRU COLLEGE OF ENGINEERING & RESEARCH CENTRE</span>
                            <span>EST. 2002</span>
                        </div>
                    </div>
                </section>

                {/* INTRODUCTION */}

                <section
                    id="about-autonomy"
                    className={`${tw.section} bg-[#f7f6f2]`}
                >
                    <div className={tw.container}>
                        <div className="grid grid-cols-[0.8fr_1.2fr] gap-20 max-[900px]:grid-cols-1 max-[900px]:gap-10">
                            <div>
                                <SectionEyebrow>
                                    01 — About NCERC
                                </SectionEyebrow>

                                <h2 className={`${tw.title} mt-7`}>
                                    Education with
                                    <span className={`block ${tw.accent}`}>
                                        a greater purpose.
                                    </span>
                                </h2>

                                <div className="mt-8 h-[3px] w-16 bg-[#d2b87c]" />
                            </div>

                            <div className="space-y-5">
                                <p className={tw.body}>
                                    Nehru College of Engineering and Research Centre
                                    (NCERC), established in 2002 by the founder
                                    chairman Late Shri P.K. Das, is committed to
                                    imparting world-class quality education in
                                    engineering and research.
                                </p>

                                <p className={tw.body}>
                                    NCERC is now an Autonomous Institution affiliated
                                    to APJ Abdul Kalam Technological University
                                    (KTU). The institution is ISO 9001:2015 certified,
                                    approved by AICTE, re-accredited by NAAC with an
                                    &apos;A&apos; Grade and has NBA accredited undergraduate
                                    programmes.
                                </p>

                                <p className={tw.body}>
                                    Over the years, NCERC has developed into a
                                    leading self-financing engineering institution
                                    in Thrissur, Kerala, with a strong focus on
                                    academic excellence, research, innovation and
                                    holistic student development.
                                </p>
                            </div>
                        </div>

                        <div className="mt-16 grid grid-cols-3 border-y border-[#20235a]/10 py-8 max-[640px]:grid-cols-1 max-[640px]:gap-7">
                            {[
                                ["2002", "Year of Establishment"],
                                ["NAAC A", "Accreditation Grade"],
                                ["UGC", "Autonomous Institution"],
                            ].map(([number, label]) => (
                                <div
                                    key={number}
                                    className="border-r border-[#20235a]/10 px-8 first:pl-0 last:border-0 max-[640px]:border-r-0 max-[640px]:px-0"
                                >
                                    <div className="font-[family-name:var(--font-display)] text-3xl font-semibold text-[#20235a]">
                                        {number}
                                    </div>
                                    <p className="mt-2 font-[family-name:var(--font-sans)] text-[9px] font-semibold tracking-[0.18em] text-[#817a70] uppercase">
                                        {label}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* AUTONOMY STORY */}

                <section className={`${tw.section} bg-white`}>
                    <div className={tw.container}>
                        <div className="grid grid-cols-[1fr_1fr] items-center gap-20 max-[900px]:grid-cols-1 max-[900px]:gap-12">
                            <div className="relative">
                                <div className="relative aspect-[4/4.3] overflow-hidden bg-[#20235a]">
                                    <Image
                                        src={asset("/images/aboutus/autonomous/campus_two.webp")}
                                        alt="NCERC campus building"
                                        fill
                                        sizes="(min-width: 900px) 550px, 100vw"
                                        className="object-cover transition-transform duration-700 hover:scale-105"
                                    />

                                    <div className="absolute inset-0 bg-gradient-to-t from-[#20235a]/70 to-transparent" />

                                    <div className="absolute bottom-7 left-7">
                                        <span className="font-[family-name:var(--font-sans)] text-[9px] font-semibold tracking-[0.25em] text-[#d2b87c] uppercase">
                                            NEHRU COLLEGE
                                        </span>
                                        <h3 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-semibold text-white">
                                            Thrissur, Kerala
                                        </h3>
                                    </div>
                                </div>

                                <div className="absolute -bottom-5 -right-5 flex h-[90px] w-[90px] items-center justify-center border-[6px] border-white bg-[#20235a] font-[family-name:var(--font-display)] text-2xl font-semibold text-[#d2b87c]">
                                    02
                                </div>
                            </div>

                            <div>
                                <SectionEyebrow>
                                    02 — Our Autonomy
                                </SectionEyebrow>

                                <h2 className={`${tw.title} mt-7`}>
                                    Independence that
                                    <span className={`block ${tw.accent}`}>
                                        inspires excellence.
                                    </span>
                                </h2>

                                <div className="mt-8 space-y-5">
                                    <p className={tw.body}>
                                        Achieving autonomous status reflects NCERC&apos;s
                                        continued commitment to academic excellence,
                                        research and innovation. The institution
                                        provides an environment where students can
                                        develop their intellectual abilities,
                                        professional skills and leadership potential.
                                    </p>

                                    <p className={tw.body}>
                                        Experienced faculty members, state-of-the-art
                                        infrastructure, well-equipped laboratories
                                        and extensive library resources contribute
                                        to a learning environment designed around
                                        the evolving needs of students and industry.
                                    </p>

                                    <p className={tw.body}>
                                        NCERC also places strong emphasis on
                                        co-curricular and extracurricular activities.
                                        Students are encouraged to participate in
                                        clubs, societies, events and initiatives
                                        that develop creativity, teamwork and
                                        leadership.
                                    </p>

                                    <p className={tw.body}>
                                        Strong industry partnerships and
                                        collaborations further provide students
                                        with opportunities for practical exposure,
                                        internships and hands-on experience in
                                        their chosen fields.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
                {/* RECOGNITION */}

                <section className={`${tw.section} bg-[#20235a] text-white`}>
                    <div className={tw.container}>
                        <div className="mb-14 grid grid-cols-[1fr_0.7fr] items-end gap-16 max-[900px]:grid-cols-1 max-[900px]:gap-6">
                            <div>
                                <SectionEyebrow light>
                                    03 — Recognition
                                </SectionEyebrow>

                                <h2 className={`${tw.title} mt-7`}>
                                    A recognised institution
                                    <span className="block text-[#d2b87c]">
                                        built on quality.
                                    </span>
                                </h2>
                            </div>

                            <p className="font-[family-name:var(--font-sans)] text-sm leading-[1.85] text-white/55">
                                NCERC&apos;s academic journey is supported by
                                recognised accreditations, certifications and
                                institutional approvals that reflect its
                                commitment to quality education.
                            </p>
                        </div>

                        <div className="grid grid-cols-3 border-l border-t border-white/10 max-[900px]:grid-cols-2 max-[640px]:grid-cols-1">
                            {recognitions.map((item, index) => (
                                <article
                                    key={item}
                                    className="group relative flex min-h-[210px] flex-col justify-between border-b border-r border-white/10 p-7 transition-all duration-300 hover:bg-white/[0.06] max-[640px]:min-h-[170px]"
                                >
                                    <div className="flex items-center justify-between">
                                        <span className="font-[family-name:var(--font-sans)] text-[10px] font-semibold tracking-[0.2em] text-white/30">
                                            {String(index + 1).padStart(2, "0")}
                                        </span>

                                        <CheckCircle2
                                            size={21}
                                            strokeWidth={1.3}
                                            className="text-[#d2b87c] transition-transform duration-300 group-hover:scale-110"
                                        />
                                    </div>

                                    <div>
                                        <div className="mb-5 h-px w-9 bg-[#d2b87c] transition-all duration-300 group-hover:w-16" />

                                        <h3 className="max-w-[270px] font-[family-name:var(--font-sans)] text-[15px] font-semibold leading-[1.55] text-white">
                                            {item}
                                        </h3>
                                    </div>
                                </article>
                            ))}
                        </div>
                    </div>
                </section>


                {/* KEY HIGHLIGHTS */}

                <section className={`${tw.section} bg-white`}>
                    <div className={tw.container}>
                        <div className="mb-14 max-w-[760px]">
                            <SectionEyebrow>
                                04 — Key Highlights
                            </SectionEyebrow>

                            <h2 className={`${tw.title} mt-7`}>
                                What autonomy enables
                                <span className={`block ${tw.accent}`}>
                                    at NCERC.
                                </span>
                            </h2>

                            <p className={`${tw.body} mt-6 max-w-[620px]`}>
                                The autonomous framework enables NCERC to create
                                learning opportunities that respond more closely
                                to students, research and the evolving needs
                                of industry.
                            </p>
                        </div>

                        <div className="grid grid-cols-3 gap-5 max-[900px]:grid-cols-2 max-[640px]:grid-cols-1">
                            {highlights.map((item, index) => {
                                const Icon = item.icon;

                                return (
                                    <article
                                        key={item.title}
                                        className="group relative min-h-[280px] overflow-hidden border border-[#20235a]/10 bg-[#faf9f6] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#d2b87c] hover:shadow-[0_20px_45px_rgba(32,35,90,0.08)]"
                                    >
                                        <div className="mb-10 flex items-center justify-between">
                                            <span className="font-[family-name:var(--font-sans)] text-[10px] font-semibold tracking-[0.2em] text-[#a5a19c]">
                                                {String(index + 1).padStart(2, "0")}
                                            </span>

                                            <div className="flex h-12 w-12 items-center justify-center border border-[#d2b87c]/60 text-[#20235a] transition-all duration-300 group-hover:bg-[#20235a] group-hover:text-[#d2b87c]">
                                                <Icon size={21} strokeWidth={1.4} />
                                            </div>
                                        </div>

                                        <div className="mb-5 h-px w-9 bg-[#d2b87c] transition-all duration-300 group-hover:w-16" />

                                        <h3 className="font-[family-name:var(--font-display)] text-xl font-semibold leading-[1.2] text-[#20235a]">
                                            {item.title}
                                        </h3>

                                        <p className="mt-4 max-w-[390px] font-[family-name:var(--font-sans)] text-[13px] leading-[1.75] text-[#6a655e]">
                                            {item.description}
                                        </p>

                                        <span className="pointer-events-none absolute -bottom-5 right-4 font-[family-name:var(--font-display)] text-[76px] font-semibold leading-none text-[#20235a]/[0.035]">
                                            0{index + 1}
                                        </span>
                                    </article>
                                );
                            })}
                        </div>
                    </div>
                </section>


                {/* STUDENT ADVANTAGES */}

                <section className={`${tw.section} bg-[#f7f6f2]`}>
                    <div className={tw.container}>
                        <div className="grid grid-cols-[0.8fr_1.2fr] items-start gap-20 max-[1100px]:gap-12 max-[900px]:grid-cols-1">

                            {/* LEFT CONTENT */}

                            <div>
                                <SectionEyebrow>
                                    05 — Student Advantage
                                </SectionEyebrow>

                                <h2 className={`${tw.title} mt-7`}>
                                    Designed around
                                    <span className={`block ${tw.accent}`}>
                                        student success.
                                    </span>
                                </h2>

                                <p className={`${tw.body} mt-6 max-w-[440px]`}>
                                    NCERC&apos;s autonomous framework supports flexible
                                    academic processes, industry exposure, research
                                    opportunities and career-oriented development.
                                </p>

                                <div className="group relative mt-9 overflow-hidden border border-[#d2b87c]/40">
                                    <div className="relative h-[320px] overflow-hidden">
                                        <Image
                                            src={asset("/images/aboutus/autonomous/autonomous_img_1.webp")}
                                            alt="Students collaborating in a university campus environment"
                                            fill
                                            sizes="(min-width: 900px) 450px, 100vw"
                                            className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                                        />

                                        <div className="absolute inset-0 bg-gradient-to-t from-[#20235a]/70 to-transparent" />

                                        <div className="absolute bottom-6 left-6">
                                            <span className="font-[family-name:var(--font-sans)] text-[9px] font-semibold tracking-[0.2em] text-[#d2b87c] uppercase">
                                                Beyond Academics
                                            </span>

                                            <h3 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-semibold text-white">
                                                Learn. Explore. Grow.
                                            </h3>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* RIGHT CONTENT */}

                            <div className="border-t border-[#20235a]/10">
                                {advantages.map((item, index) => (
                                    <div
                                        key={item}
                                        className="group grid grid-cols-[38px_1fr_22px] items-center gap-4 border-b border-[#20235a]/10 py-5 transition-all duration-300 hover:px-3 max-[640px]:grid-cols-[28px_1fr_18px] max-[640px]:gap-3"
                                    >
                                        <span className="font-[family-name:var(--font-sans)] text-[10px] font-semibold tracking-[0.12em] text-[#b69a60]">
                                            {String(index + 1).padStart(2, "0")}
                                        </span>

                                        <p className="font-[family-name:var(--font-sans)] text-[13px] leading-[1.65] text-[#4f4b47] max-[640px]:text-xs">
                                            {item}
                                        </p>

                                        <CheckCircle2
                                            size={17}
                                            strokeWidth={1.4}
                                            className="text-[#b69a60] transition-transform duration-300 group-hover:scale-110"
                                        />
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>


                {/* OFFICIAL DOCUMENTS */}

                <section className={`${tw.section} bg-white`}>
                    <div className={tw.container}>
                        <div className="grid grid-cols-[0.8fr_1.2fr] items-center gap-16 bg-[#20235a] p-14 max-[900px]:grid-cols-1 max-[900px]:gap-10 max-[640px]:p-7">

                            <div>
                                <SectionEyebrow light>
                                    06 — Official Documents
                                </SectionEyebrow>

                                <h2 className="mt-7 font-[family-name:var(--font-display)] text-[48px] font-semibold leading-[1.04] tracking-[-0.025em] text-white max-[1100px]:text-[42px] max-[640px]:text-[36px]">
                                    Autonomous status
                                    <span className="block text-[#d2b87c]">
                                        documents.
                                    </span>
                                </h2>

                                <p className="mt-6 max-w-[400px] font-[family-name:var(--font-sans)] text-sm leading-[1.85] text-white/55">
                                    Access the official documents related to
                                    NCERC&apos;s autonomous status and institutional
                                    recognition.
                                </p>
                            </div>

                            <div className="flex flex-col gap-3">
                                {documents.map((document, index) => (
                                    <a
                                        key={document.title}
                                        href={document.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="group grid grid-cols-[28px_48px_1fr_22px] items-center gap-4 border border-white/10 p-5 text-white transition-all duration-300 hover:translate-x-1 hover:border-[#d2b87c]/60 hover:bg-white/[0.04] max-[640px]:grid-cols-[20px_40px_1fr_18px] max-[640px]:gap-3 max-[640px]:p-3"
                                    >
                                        <span className="font-[family-name:var(--font-sans)] text-[9px] font-semibold tracking-[0.12em] text-white/30">
                                            0{index + 1}
                                        </span>

                                        <div className="flex h-12 w-12 items-center justify-center bg-[#d2b87c]/10 text-[#d2b87c] max-[640px]:h-10 max-[640px]:w-10">
                                            <FileText size={20} strokeWidth={1.4} />
                                        </div>

                                        <div className="min-w-0">
                                            <h3 className="font-[family-name:var(--font-sans)] text-sm font-semibold text-white max-[640px]:text-xs">
                                                {document.title}
                                            </h3>

                                            <p className="mt-1 font-[family-name:var(--font-sans)] text-[11px] leading-[1.55] text-white/45 max-[640px]:text-[10px]">
                                                {document.description}
                                            </p>
                                        </div>

                                        <ArrowUpRight
                                            size={20}
                                            strokeWidth={1.4}
                                            className="text-[#d2b87c] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                                        />
                                    </a>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>


                {/* CLOSING SECTION */}

                <section className="relative overflow-hidden bg-[#f2efe8] py-[110px] max-[640px]:py-[76px]">
                    <div className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#20235a]/[0.07]" />

                    <div className={`${tw.container} relative z-10`}>
                        <div className="mx-auto max-w-[850px] text-center">

                            <div className="mx-auto mb-7 flex h-[60px] w-[60px] items-center justify-center border border-[#d2b87c] text-[#b69a60]">
                                <Users size={26} strokeWidth={1.3} />
                            </div>

                            <div className="flex items-center justify-center gap-3 font-[family-name:var(--font-sans)] text-[10px] font-semibold tracking-[0.28em] text-[#987e49] uppercase max-[640px]:text-[8px]">
                                <span className="h-px w-12 bg-[#d2b87c]" />
                                The NCERC Difference
                                <span className="h-px w-12 bg-[#d2b87c]" />
                            </div>

                            <h2 className={`${tw.title} mt-8`}>
                                Building an ecosystem for
                                <span className={`block ${tw.accent}`}>
                                    future-ready engineers.
                                </span>
                            </h2>

                            <p className="mx-auto mt-6 max-w-[680px] font-[family-name:var(--font-sans)] text-sm leading-[1.85] text-[#625e59] max-[640px]:text-[13px]">
                                With autonomy, academic excellence and a strong
                                focus on research, innovation and industry
                                interaction, NCERC continues to create
                                opportunities for students to learn, explore
                                and grow.
                            </p>

                            <Link
                                href="/"
                                className="group mt-9 inline-flex items-center gap-3 border border-[#20235a] bg-[#20235a] px-7 py-4 font-[family-name:var(--font-sans)] text-[10px] font-semibold tracking-[0.18em] text-white uppercase transition-all duration-300 hover:bg-transparent hover:text-[#20235a]"
                            >
                                Discover NCERC
                                <ArrowUpRight
                                    size={16}
                                    className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                                />
                            </Link>
                        </div>
                    </div>
                </section>
            </main>

            <FooterSection />
        </>
    );
};

