
"use client";

import React, { useState } from "react";
import {
    ArrowDown,
    BookOpen,
    GraduationCap,
    Lightbulb,
    Microscope,
    UserRound,
    ExternalLink,
    Atom,
    Brain,
    Network,
    Award,
} from "lucide-react";

import SiteHeader from "@/components/header/SiteHeader";
import FooterSection from "@/components/home/FooterSection";

/* -------------------------------------------------------
   FACULTY DATA
------------------------------------------------------- */

const courses = [
    ["01", "2026", "B. Tech", "IV", "EEE", "Electrical Machines I"],
    ["02", "2026", "B. Tech", "IV", "EEE", "Electrical Machines I Lab"],
    ["03", "2026", "B. Tech", "II", "ME", "Basics of Electrical Engineering"],
    ["04", "2026", "B. Tech", "II", "EEE", "Electrical Workshop"],
    ["05", "2025", "B. Tech", "V", "EEE", "Synchronous and Induction Machines"],
    ["06", "2025", "B. Tech", "V", "EEE", "Electrical Machines II Lab"],
    ["07", "2025", "B. Tech", "VII", "EEE", "Electric Drives"],
    ["08", "2025", "B. Tech", "I", "ELE", "Basics of Electrical Engineering"],
    ["09", "2025", "B. Tech", "I", "ELE", "Electrical Workshop"],
];

const journalPublications = [
    [
        "01",
        "Integrated Buck-Boost Converter\nInternational Journal of Scientific Engineering and Research (IJSER)\nISSN (Online): 2347-3878 | Volume 2, Issue 1, January 2014",
        "2014",
    ],
    [
        "02",
        "MATLAB/Simulink Model of PV Integrated DC-DC Converter System\nJournal of Emerging Technologies and Innovative Research\nISSN: 2349-5162 | Volume 2, Issue 6, May 2015",
        "2015",
    ],
    [
        "03",
        "A Switched Boost Inverter fed Three Phase Induction Motor Drive\nJournal of Emerging Technologies and Innovative Research\nISSN: 2349-5162 | Volume 2, Issue 6, May 2015",
        "2015",
    ],
    [
        "04",
        "A Voltage-Fed Full Bridge AC-AC Series Resonant Converter for High Power Induction Heating Applications\nInternational Journal of Advanced Research in Electrical, Electronics and Instrumentation Engineering\nISSN: 2320-3765 | Volume 4, Issue 6, June 2015",
        "2015",
    ],
    [
        "05",
        "High Step Up Flyback Converter with Nondissipative Snubber for Solar Energy Application\nInternational Journal of Advanced Research in Electrical, Electronics and Instrumentation Engineering\nISSN: 2320-3765 | Volume 4, Issue 7, July 2015",
        "2015",
    ],
    [
        "06",
        "V/F Control of an Induction Motor Fed by Switched Boost Inverter\nInternational Journal of Advanced Research in Electrical, Electronics and Instrumentation Engineering\nISSN: 2320-3765 | Volume 4, Issue 8, August 2015",
        "2015",
    ],
    [
        "07",
        "Artificial Intelligence Controlled Microinverter for PV Applications\nInternational Journal of Innovative Research in Science, Engineering and Technology\nISSN: 2347-6710 | Volume 5, Issue 7, July 2016",
        "2016",
    ],
    [
        "08",
        "Soft Switched Flyback Microinverter for Photovoltaic Applications with Artificial Intelligence Control\nInternational Journal of Advanced Research in Electrical and Electronics Engineering\nISSN: 2321-4775 | Volume 2, Issue 2, June 2016",
        "2016",
    ],
    [
        "09",
        "A High Efficiency Step-Up DC-DC Converter Combining KY and Multilevel Modular Converter with Low Switching Voltage and Current Stress\nImperial Journal of Interdisciplinary Research (IJIR)\nVolume 3, Issue 4, 2017 | Pages 2016–2021 | ISSN: 2454-1362",
        "2017",
    ],
    [
        "10",
        "Wireless Charging of Electric Vehicle\nJournal of Image Processing and Intelligent Remote Sensing (JIPIRS)\nVolume 2, Issue 2, February–March 2022",
        "2022",
    ],
    [
        "11",
        "Optimization of Energy Conversion Efficiency of PV System\nJournal of Image Processing and Intelligent Remote Sensing (JIPIRS)\nVolume 2, Issue 2, February–March 2022",
        "2022",
    ],
];

const conferencePublications = [
    [
        "01",
        "Multiple Input DC-DC Boost Converter for Hybrid Photovoltaic Fuel Cell/Battery Power System\nInternational Conference on Emerging Trends in Engineering and Technology (ICETET’14)",
        "International",
        "07.03.2014",
    ],
    [
        "02",
        "Integrated Buck-Boost AC/DC Converter with Zero Voltage Switching\nInternational Conference on Emerging Trends in Engineering and Technology (ICETET’14)",
        "International",
        "28.03.2014",
    ],
    [
        "03",
        "Assymetrical duty cycle control series load resonant soft switching high frequency inverter with switched capacitor for Induction heat application\nInternational Conference on Emerging Trends in Engineering and Technology (ICETET’15)",
        "International",
        "13.03.2015",
    ],
    [
        "04",
        "A noval Full Bridge Series Resonant Boost Converter For Induction Heating Applications\nInternational Conference on Emerging Trends in Engineering and Technology (ICETET’15)",
        "International",
        "24.05.2015",
    ],
    [
        "05",
        "A Novel Microinverter for PV Applications with Artificial Intelligence Control\nInternational Conference on Innovations in Information, Embedded and Communication Systems (ICIIECS’16)",
        "International",
        "17.03.2016",
    ],
    [
        "06",
        "Wireless Charging of Electric Vehicle\nInternational Conference on Emerging Trends in Signals and Information (ICETSSI-2021)",
        "International",
        "28.05.2021",
    ],
    [
        "07",
        "Performance comparison of Floating Solar Plant and Ground Mounted Solar Plant in Southern State of India\nInternational Conference on Electrical and Computer Engineering Researches (ICECER 2025)",
        "International",
        "06–08 December 2025",
    ],
];

const profileSections = [
    { id: "about", label: "About Me" },
    { id: "research", label: "Research" },
    { id: "courses", label: "Courses" },
    { id: "publications", label: "Publications" },
    { id: "books", label: "Books" },
    { id: "researcher-profiles", label: "Researcher Profiles" },
];

/* -------------------------------------------------------
   REUSABLE COMPONENTS
------------------------------------------------------- */

function SectionHeading({
    number,
    eyebrow,
    title,
    description,
}: {
    number: string;
    eyebrow: string;
    title: string;
    description?: string;
}) {
    return (
        <div className="mb-8">
            <div className="mb-3 flex items-center gap-3">
                <span className="text-[11px] font-medium tracking-[0.18em] text-[#927B4D]">
                    {number}
                </span>
                <span className="h-px w-8 bg-[#D2B87C]" />
                <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#927B4D]">
                    {eyebrow}
                </span>
            </div>

            <h2 className="font-serif text-2xl font-normal leading-tight text-[#20235A] sm:text-3xl">
                {title}
            </h2>

            {description && (
                <p className="mt-3 max-w-2xl text-sm leading-7 text-[#69666B]">
                    {description}
                </p>
            )}

            <div className="mt-5 h-[2px] w-12 bg-[#D2B87C]" />
        </div>
    );
}

function DetailItem({
    label,
    value,
}: {
    label: string;
    value: string;
}) {
    return (
        <div className="border-b border-[#EAE4D9] py-4 last:border-b-0">
            <p className="text-[9px] font-medium uppercase tracking-[0.16em] text-[#927B4D]">
                {label}
            </p>
            <p className="mt-2 break-words text-sm leading-6 text-[#393947]">
                {value}
            </p>
        </div>
    );
}

function DataTable({
    headers,
    rows,
    emptyMessage,
}: {
    headers: string[];
    rows: string[][];
    emptyMessage?: string;
}) {
    return (
        <div className="overflow-hidden border border-[#E6DFD3] bg-white">
            <div className="overflow-x-auto">
                <table className="w-full min-w-[700px] border-collapse text-left">
                    <thead>
                        <tr className="bg-[#20235A]">
                            {headers.map((header) => (
                                <th
                                    key={header}
                                    className="px-4 py-4 text-[9px] font-medium uppercase tracking-[0.13em] text-[#E5D4A9]"
                                >
                                    {header}
                                </th>
                            ))}
                        </tr>
                    </thead>

                    <tbody>
                        {rows.length > 0 ? (
                            rows.map((row, rowIndex) => (
                                <tr
                                    key={rowIndex}
                                    className={`border-b border-[#EEE9E0] last:border-b-0 ${rowIndex % 2 === 0
                                            ? "bg-white"
                                            : "bg-[#FAF8F4]"
                                        }`}
                                >
                                    {row.map((cell, cellIndex) => (
                                        <td
                                            key={cellIndex}
                                            className={`whitespace-pre-line px-4 py-4 text-xs leading-6 text-[#55535B] ${cellIndex === 0
                                                    ? "text-[#927B4D]"
                                                    : ""
                                                }`}
                                        >
                                            {cell}
                                        </td>
                                    ))}
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td
                                    colSpan={headers.length}
                                    className="px-5 py-10 text-center text-sm leading-7 text-[#77747A]"
                                >
                                    {emptyMessage ||
                                        "No details have been provided."}
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

/* -------------------------------------------------------
   RESEARCHER PROFILE CARD
------------------------------------------------------- */

function ProfileCard({
    icon,
    label,
    value,
    href,
}: {
    icon: React.ReactNode;
    label: string;
    value: string;
    href?: string;
}) {
    const content = (
        <div className="border border-[#E6DFD3] bg-[#FAF7F2] p-6 transition-colors hover:border-[#D2B87C] sm:p-7">
            <div className="flex items-center gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center bg-white text-[#927B4D]">
                    {icon}
                </div>

                <div className="min-w-0">
                    <p className="text-[9px] font-medium uppercase tracking-[0.18em] text-[#927B4D]">
                        {label}
                    </p>
                    <p className="mt-1 break-words text-sm leading-6 text-[#393947]">
                        {value}
                    </p>
                </div>

                {href && (
                    <ExternalLink
                        size={15}
                        className="ml-auto shrink-0 text-[#927B4D]"
                    />
                )}
            </div>
        </div>
    );

    if (href) {
        return (
            <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="block"
            >
                {content}
            </a>
        );
    }

    return content;
}

/* -------------------------------------------------------
   PAGE
------------------------------------------------------- */

export default function MaheswaranKFacultyPage() {
    const [activePublication, setActivePublication] = useState<
        "journal" | "conference"
    >("journal");

    return (
        <>
            <SiteHeader />

            {/* PROFILE HERO */}
            <section className="relative isolate overflow-hidden bg-[#20235A]">
                <div className="absolute inset-0 bg-gradient-to-br from-[#20235A] via-[#20235A] to-[#171A43]" />

                <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full border border-[#D2B87C]/15" />
                <div className="pointer-events-none absolute -right-6 -top-6 h-52 w-52 rounded-full border border-[#D2B87C]/15" />
                <div className="pointer-events-none absolute -bottom-40 left-1/3 h-80 w-80 rounded-full border border-white/5" />

                <div className="relative mx-auto max-w-7xl px-5 pb-14 pt-16 sm:px-8 sm:pb-16 sm:pt-20 lg:px-12 lg:pb-20 lg:pt-24">
                    <div className="flex items-center gap-3">
                        <span className="h-px w-10 bg-[#D2B87C]" />
                        <p className="text-xs font-medium uppercase tracking-[0.25em] text-[#D2B87C]">
                            Faculty Profile
                        </p>
                    </div>

                    <div className="mt-7 grid gap-10 lg:grid-cols-[1fr_280px] lg:items-end">
                        <div>
                            <p className="text-xs font-medium uppercase tracking-[0.22em] text-white/50">
                                Department of Electrical and Electronics Engineering
                            </p>

                            <h1 className="mt-4 font-serif text-4xl font-normal leading-[1.12] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-[68px]">
                                Maheswaran K
                            </h1>

                            <p className="mt-4 font-serif text-xl italic text-[#D2B87C] sm:text-2xl">
                                Assistant Professor
                            </p>

                            <div className="mt-7 flex flex-wrap gap-3">
                                <span className="border border-white/20 px-4 py-2 text-[10px] tracking-wide text-white/80">
                                    M.E – Power Electronics and Drives
                                </span>

                                <span className="border border-white/20 px-4 py-2 text-[10px] tracking-wide text-white/80">
                                    B.E – Electrical and Electronics Engineering
                                </span>
                            </div>

                            <div className="mt-8 flex items-center gap-3">
                                <span className="h-px w-10 bg-[#D2B87C]" />
                                <span className="text-[10px] uppercase tracking-[0.18em] text-white/50">
                                    NCERC Unique ID: E1952
                                </span>
                            </div>
                        </div>

                        {/* ACADEMIC PROFILE PANEL */}
                        <div className="border border-[#D2B87C]/35 bg-white/[0.04] p-6 backdrop-blur-sm">
                            <p className="text-[9px] font-medium uppercase tracking-[0.2em] text-[#D2B87C]">
                                Academic Profile
                            </p>

                            <div className="mt-5 space-y-5">
                                <div className="flex items-center gap-3">
                                    <GraduationCap
                                        size={19}
                                        className="shrink-0 text-[#D2B87C]"
                                        strokeWidth={1.5}
                                    />
                                    <div>
                                        <p className="text-[9px] uppercase tracking-[0.13em] text-white/45">
                                            Qualifications
                                        </p>
                                        <p className="mt-1 text-xs leading-5 text-white/90">
                                            M.E, B.E
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-3">
                                    <Microscope
                                        size={19}
                                        className="shrink-0 text-[#D2B87C]"
                                        strokeWidth={1.5}
                                    />
                                    <div>
                                        <p className="text-[9px] uppercase tracking-[0.13em] text-white/45">
                                            Teaching Focus
                                        </p>
                                        <p className="mt-1 text-xs leading-5 text-white/90">
                                            Electrical Machines and Electric Drives
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-3">
                                    <Brain
                                        size={19}
                                        className="shrink-0 text-[#D2B87C]"
                                        strokeWidth={1.5}
                                    />
                                    <div>
                                        <p className="text-[9px] uppercase tracking-[0.13em] text-white/45">
                                            Research Area
                                        </p>
                                        <p className="mt-1 text-xs leading-5 text-white/90">
                                            Power Electronics and Renewable Energy
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-3">
                                    <BookOpen
                                        size={19}
                                        className="shrink-0 text-[#D2B87C]"
                                        strokeWidth={1.5}
                                    />
                                    <div>
                                        <p className="text-[9px] uppercase tracking-[0.13em] text-white/45">
                                            Institutional Roles
                                        </p>
                                        <p className="mt-1 text-xs leading-5 text-white/90">
                                            NSS Program Officer and Sports Co-convener
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <a
                                href="#about"
                                className="mt-7 flex items-center justify-between border-t border-white/15 pt-4 text-[9px] font-medium uppercase tracking-[0.16em] text-[#D2B87C] transition-colors hover:text-white"
                            >
                                Explore Profile
                                <ArrowDown size={15} />
                            </a>
                        </div>
                    </div>
                </div>

                <div className="absolute inset-x-0 bottom-0 h-[3px] bg-[#D2B87C]" />
            </section>

            <main className="bg-white [&_p]:text-justify">

                {/* Add your existing EEE Department Navigation component here */}

                {/* PROFILE NAVIGATION */}
                <div className="border-b border-[#EAE4D9] bg-white">
                    <div className="mx-auto flex max-w-7xl gap-6 overflow-x-auto px-5 py-4 sm:px-8 lg:px-12">
                        {profileSections.map((section) => (
                            <a
                                key={section.id}
                                href={`#${section.id}`}
                                className="shrink-0 text-[9px] font-medium uppercase tracking-[0.13em] text-[#77747A] transition-colors hover:text-[#927B4D]"
                            >
                                {section.label}
                            </a>
                        ))}
                    </div>
                </div>

                {/* ABOUT SECTION */}
                <section
                    id="about"
                    className="scroll-mt-24 bg-[#FAF7F2] px-5 py-14 sm:px-8 sm:py-20 lg:px-12"
                >
                    <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_310px] lg:gap-16">
                        <div>
                            <SectionHeading
                                number="01"
                                eyebrow="Introduction"
                                title="About Maheswaran K"
                                description="Academic background, teaching responsibilities and institutional contributions."
                            />

                            <div className="space-y-5 text-sm leading-8 text-[#55535B]">
                                <p>
                                    I am a dedicated engineering faculty member teaching core subjects such as process design, process control, and optimization. My role focuses on strengthening students’ technical knowledge while developing their analytical and problem-solving skills.
                                </p>

                                <p>
                                    I am also actively involved in research within engineering domains, contributing to advancements in process systems and optimization techniques. Additionally, I mentor students in academic and research projects, fostering innovation and critical thinking. I contribute to curriculum development to ensure alignment with current industry practices and emerging technologies.
                                </p>

                                <p>
                                    Beyond academics, I serve as an NSS Program Officer, where I organize and coordinate community outreach programs, social awareness campaigns, environmental initiatives, and student volunteer activities that foster civic responsibility, leadership, and teamwork. I also serve as the Sports Co-convener for the college, supporting the planning and conduct of sports events and promoting physical well-being and team spirit among students.
                                </p>
                            </div>
                        </div>

                        <aside className="h-fit border border-[#E4DCCE] bg-white p-6">
                            <div className="mb-4 flex items-center gap-3">
                                <div className="flex h-10 w-10 items-center justify-center bg-[#F5F0E6] text-[#927B4D]">
                                    <UserRound size={19} strokeWidth={1.5} />
                                </div>
                                <div>
                                    <p className="font-serif text-lg text-[#20235A]">
                                        Professional Details
                                    </p>
                                    <p className="text-[9px] uppercase tracking-[0.13em] text-[#927B4D]">
                                        Faculty Information
                                    </p>
                                </div>
                            </div>

                            <DetailItem
                                label="Designation"
                                value="Assistant Professor"
                            />

                            <DetailItem
                                label="Department"
                                value="Electrical and Electronics Engineering"
                            />

                            <DetailItem
                                label="Qualification"
                                value="M.E – Power Electronics and Drives; B.E – Electrical and Electronics Engineering"
                            />

                            <DetailItem
                                label="NCERC Unique ID"
                                value="E1952"
                            />

                            <DetailItem
                                label="Institutional Roles"
                                value="NSS Program Officer; Sports Co-convener"
                            />
                        </aside>
                    </div>
                </section>

                {/* RESEARCH SECTION */}
                <section
                    id="research"
                    className="scroll-mt-24 bg-white px-5 py-14 sm:px-8 sm:py-20 lg:px-12"
                >
                    <div className="mx-auto max-w-7xl">
                        <SectionHeading
                            number="02"
                            eyebrow="Academic Exploration"
                            title="Research Interests"
                            description="Research contributions and academic interests in engineering domains."
                        />

                        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
                            <div className="border-l-2 border-[#D2B87C] pl-6">
                                <div className="flex items-center gap-3">
                                    <Microscope
                                        size={19}
                                        className="text-[#927B4D]"
                                        strokeWidth={1.5}
                                    />
                                    <p className="text-[10px] font-medium uppercase tracking-[0.15em] text-[#927B4D]">
                                        Research Focus
                                    </p>
                                </div>

                                <h3 className="mt-4 font-serif text-2xl font-normal leading-snug text-[#20235A] sm:text-3xl">
                                    Engineering Systems, Process Control and Optimization
                                </h3>

                                <p className="mt-5 text-sm leading-8 text-[#55535B]">
                                    The supplied faculty profile describes research involvement in engineering domains, particularly advancements in process systems and optimization techniques. Specific research interests and formal areas of specialization have not been separately provided.
                                </p>

                                <div className="mt-7">
                                    <p className="mb-4 text-[10px] font-medium uppercase tracking-[0.15em] text-[#927B4D]">
                                        Research Themes Reflected in About
                                    </p>

                                    <div className="flex flex-wrap gap-2">
                                        {[
                                            "Engineering Domains",
                                            "Process Systems",
                                            "Optimization Techniques",
                                            "Analytical Methods",
                                            "Problem Solving",
                                        ].map((item) => (
                                            <span
                                                key={item}
                                                className="border border-[#E6DFD3] bg-[#FAF7F2] px-3 py-2 text-xs text-[#55535B]"
                                            >
                                                {item}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <div className="border border-[#E8E1D5] bg-[#FAF7F2] p-6 sm:p-8">
                                <div className="flex items-center gap-3">
                                    <Lightbulb
                                        size={20}
                                        className="text-[#927B4D]"
                                        strokeWidth={1.5}
                                    />
                                    <p className="text-[10px] font-medium uppercase tracking-[0.15em] text-[#927B4D]">
                                        Academic Contributions
                                    </p>
                                </div>

                                <div className="mt-6 space-y-0">
                                    {[
                                        "Student mentoring and academic projects",
                                        "Curriculum development",
                                        "Innovation and critical thinking",
                                        "Community outreach and NSS activities",
                                        "Sports activities and student engagement",
                                    ].map((item, index) => (
                                        <div
                                            key={item}
                                            className="flex items-start gap-4 border-b border-[#E6DFD3] py-4 last:border-b-0"
                                        >
                                            <span className="pt-0.5 text-[10px] tracking-wider text-[#927B4D]">
                                                0{index + 1}
                                            </span>
                                            <p className="text-sm leading-6 text-[#55535B]">
                                                {item}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* COURSES SECTION */}
                <section
                    id="courses"
                    className="scroll-mt-24 bg-[#FAF7F2] px-5 py-14 sm:px-8 sm:py-20 lg:px-12"
                >
                    <div className="mx-auto max-w-7xl">
                        <SectionHeading
                            number="03"
                            eyebrow="Teaching Contributions"
                            title="Courses Handled"
                            description="Courses and subjects handled across the B.Tech academic programmes."
                        />

                        <DataTable
                            headers={[
                                "Sl. No.",
                                "Year",
                                "Stream",
                                "Sem",
                                "Branch",
                                "Subject",
                            ]}
                            rows={courses}
                        />
                    </div>
                </section>

                {/* PUBLICATIONS SECTION */}
                <section
                    id="publications"
                    className="scroll-mt-24 bg-white px-5 py-14 sm:px-8 sm:py-20 lg:px-12"
                >
                    <div className="mx-auto max-w-7xl">
                        <SectionHeading
                            number="04"
                            eyebrow="Research Contributions"
                            title="Publications – Conference / Journal Details"
                            description="Journal articles and conference papers listed in the faculty academic profile."
                        />

                        <div className="mb-8 grid grid-cols-2 gap-4 sm:max-w-md">
                            <div className="border border-[#E6DFD3] bg-[#FAF7F2] p-5">
                                <p className="font-serif text-3xl font-normal text-[#20235A]">
                                    11
                                </p>
                                <p className="mt-2 text-[9px] uppercase tracking-[0.18em] text-[#927B4D]">
                                    Journal Publications
                                </p>
                            </div>

                            <div className="border border-[#E6DFD3] bg-[#FAF7F2] p-5">
                                <p className="font-serif text-3xl font-normal text-[#20235A]">
                                    07
                                </p>
                                <p className="mt-2 text-[9px] uppercase tracking-[0.18em] text-[#927B4D]">
                                    Conference Publications
                                </p>
                            </div>
                        </div>

                        {/* PUBLICATION TABS */}
                        <div className="mb-7 flex flex-wrap items-center justify-between gap-4 border-b border-[#EAE4D9] pb-4">
                            <p className="font-serif text-xl text-[#20235A]">
                                Publication Records
                            </p>

                            <div className="flex gap-2">
                                <button
                                    type="button"
                                    onClick={() => setActivePublication("journal")}
                                    className={`border px-5 py-2.5 text-[9px] font-medium uppercase tracking-[0.13em] transition-colors ${activePublication === "journal"
                                            ? "border-[#20235A] bg-[#20235A] text-white"
                                            : "border-[#E6DFD3] bg-[#FAF7F2] text-[#55535B] hover:border-[#927B4D]"
                                        }`}
                                >
                                    Journals (11)
                                </button>

                                <button
                                    type="button"
                                    onClick={() => setActivePublication("conference")}
                                    className={`border px-5 py-2.5 text-[9px] font-medium uppercase tracking-[0.13em] transition-colors ${activePublication === "conference"
                                            ? "border-[#20235A] bg-[#20235A] text-white"
                                            : "border-[#E6DFD3] bg-[#FAF7F2] text-[#55535B] hover:border-[#927B4D]"
                                        }`}
                                >
                                    Conferences (07)
                                </button>
                            </div>
                        </div>

                        {activePublication === "journal" ? (
                            <DataTable
                                headers={[
                                    "Sl. No.",
                                    "Title / Journal Details",
                                    "Year",
                                ]}
                                rows={journalPublications}
                            />
                        ) : (
                            <DataTable
                                headers={[
                                    "Sl. No.",
                                    "Title / Conference Details",
                                    "National / International",
                                    "Year / Date",
                                ]}
                                rows={conferencePublications}
                            />
                        )}
                    </div>
                </section>

                {/* BOOKS SECTION */}
                <section
                    id="books"
                    className="scroll-mt-24 bg-[#FAF7F2] px-5 py-14 sm:px-8 sm:py-20 lg:px-12"
                >
                    <div className="mx-auto max-w-7xl">
                        <SectionHeading
                            number="05"
                            eyebrow="Academic Contributions"
                            title="Books"
                            description="Book publications and academic contributions."
                        />

                        <DataTable
                            headers={[
                                "Sl. No.",
                                "Year",
                                "Date of Publication",
                                "Title of the Book",
                                "Published By",
                                "Edition",
                            ]}
                            rows={[]}
                            emptyMessage="No book publication details have been provided."
                        />
                    </div>
                </section>

                {/* RESEARCHER PROFILES */}
                <section
                    id="researcher-profiles"
                    className="scroll-mt-24 bg-white px-5 py-14 sm:px-8 sm:py-20 lg:px-12"
                >
                    <div className="mx-auto max-w-7xl">
                        <SectionHeading
                            number="06"
                            eyebrow="Academic Identity"
                            title="Researcher Profiles"
                            description="Research identifiers and academic profiles associated with Maheswaran K."
                        />

                        <div className="grid gap-5 md:grid-cols-2">
                            <ProfileCard
                                icon={<Award size={19} strokeWidth={1.5} />}
                                label="Researcher ID"
                                value="Not provided"
                            />

                            <ProfileCard
                                icon={<Atom size={19} strokeWidth={1.5} />}
                                label="NCERC Unique ID"
                                value="E1952"
                            />

                            <ProfileCard
                                icon={<GraduationCap size={19} strokeWidth={1.5} />}
                                label="ORCID Profile"
                                value="Not provided"
                            />

                            <ProfileCard
                                icon={<Brain size={19} strokeWidth={1.5} />}
                                label="Google Scholar Profile"
                                value="View Google Scholar Profile"
                                href="https://scholar.google.co.in/citations?user=Hxy2EisAAAAJ&hl=en&citsig=AHomdjW64ndVTKqWcMvdz49TBbIq"
                            />
                        </div>
                    </div>
                </section>

              
            </main>

            <FooterSection />
        </>
    );
}
