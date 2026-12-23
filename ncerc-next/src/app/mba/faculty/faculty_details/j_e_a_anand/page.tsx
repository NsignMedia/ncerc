"use client";

import React from "react";
import {
    ArrowDown,
    Award,
    BookMarked,
    BookOpen,
    BrainCircuit,
    BriefcaseBusiness,
    FileText,
    Globe2,
    GraduationCap,
    Lightbulb,
    Microscope,
    Network,
    ShieldCheck,
    Users,
} from "lucide-react";

import SiteHeader from "@/components/header/SiteHeader";
import FooterSection from "@/components/home/FooterSection";
import DepartmentNavigation from "../../../DepartmentNav/DepartmentNav";

type SectionHeadingProps = {
    number: string;
    eyebrow: string;
    title: string;
    description?: string;
};

type DetailItemProps = {
    label: string;
    value: string;
};

type ExperienceItem = {
    title: string;
    description: string;
};

type ResearchArea = {
    number: string;
    title: string;
    description: string;
};

const qualifications = [
    "Management",
    "Human Resource Management",
    "E-Business",
    "English Literature",
    "Economics",
];

const academicHighlights = [
    { icon: GraduationCap, label: "Highest Qualification", value: "Ph.D. in Management" },
    { icon: Globe2, label: "International Exposure", value: "India, Papua New Guinea and the Republic of Maldives" },
    { icon: Microscope, label: "Research Focus", value: "Management, HRM, Business Analytics and AI" },
    { icon: BookOpen, label: "Scholarly Contributions", value: "Five authored books, research publications and a patent" },
];

const experienceAreas: ExperienceItem[] = [
    {
        title: "Academic Leadership and Administration",
        description: "Experience in senior academic responsibilities, institutional leadership, academic administration and institutional development.",
    },
    {
        title: "Academic Governance and Quality Assurance",
        description: "Contributions to academic governance, curriculum development, Outcome-Based Education (OBE) and institutional quality assurance.",
    },
    {
        title: "Teaching and Faculty Development",
        description: "More than 26 years of experience in higher education, teaching, faculty development and the delivery of management education.",
    },
    {
        title: "International Academic Programmes",
        description: "Academic experience across India, Papua New Guinea and the Republic of Maldives, including international programmes affiliated with Australian universities.",
    },
    {
        title: "Research Supervision",
        description: "Mentoring international Ph.D. scholars in research methodology, academic writing, data analysis and thesis development.",
    },
];

const researchAreas: ResearchArea[] = [
    { number: "01", title: "Human Resource Management", description: "People management, sustainable human resource practices and the strategic contribution of HRM to organisational performance." },
    { number: "02", title: "Organisational Behaviour", description: "The study of people, behaviour, leadership and organisational dynamics in contemporary workplaces." },
    { number: "03", title: "Strategic Management", description: "Strategic thinking, organisational direction and management approaches for a changing business environment." },
    { number: "04", title: "Business Analytics", description: "The application of analytical approaches and data-informed insights to business and management decisions." },
    { number: "05", title: "Artificial Intelligence in Management", description: "Emerging applications of artificial intelligence and technology-enabled approaches in management practice." },
    { number: "06", title: "Sustainable Human Resource Management", description: "Sustainable and responsible approaches to managing people and developing organisations." },
    { number: "07", title: "Digital Business", description: "Digital transformation, technology-enabled business models and contemporary digital business practices." },
    { number: "08", title: "Corporate Governance", description: "Ethical leadership, accountability and governance practices in modern organisations." },
];

const researchKeywords = [
    "Human Resource Management",
    "Organisational Behaviour",
    "Strategic Management",
    "Business Analytics",
    "Artificial Intelligence in Management",
    "Sustainable Human Resource Management",
    "Digital Business",
    "Corporate Governance",
];

const authoredBooks = [
    "Professional English",
    "International Business",
    "Digital Marketing",
    "Business Analytics",
    "Human Values and Ethics",
];

const mentoringAreas = [
    "Research methodology",
    "Academic writing",
    "Data analysis",
    "Thesis development",
];

const profileSections = [
    { id: "about", label: "About" },
    { id: "qualifications", label: "Qualifications" },
    { id: "experience", label: "Experience" },
    { id: "research", label: "Research" },
    { id: "publications", label: "Publications & Patent" },
    { id: "books", label: "Books" },
    { id: "mentoring", label: "Ph.D. Mentoring" },
];

function SectionHeading({ number, eyebrow, title, description }: SectionHeadingProps) {
    return (
        <div className="mb-8">
            <div className="mb-3 flex items-center gap-3">
                <span className="text-[11px] font-medium tracking-[0.18em] text-[#927B4D]">{number}</span>
                <span className="h-px w-8 bg-[#D2B87C]" />
                <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#927B4D]">{eyebrow}</span>
            </div>
            <h2 className="font-serif text-2xl font-normal leading-tight text-[#20235A] sm:text-3xl">{title}</h2>
            {description && <p className="mt-3 max-w-2xl text-sm leading-7 text-[#69666B]">{description}</p>}
            <div className="mt-5 h-[2px] w-12 bg-[#D2B87C]" />
        </div>
    );
}

function DetailItem({ label, value }: DetailItemProps) {
    return (
        <div className="border-b border-[#EAE4D9] py-4 last:border-b-0">
            <p className="text-[9px] font-medium uppercase tracking-[0.16em] text-[#927B4D]">{label}</p>
            <p className="mt-2 break-words text-sm leading-6 text-[#393947]">{value}</p>
        </div>
    );
}

function ExperienceCard({ item, index }: { item: ExperienceItem; index: number }) {
    return (
        <article className="grid gap-4 border-b border-[#EAE4D9] py-6 last:border-b-0 sm:grid-cols-[52px_1fr] sm:gap-6">
            <div className="flex h-11 w-11 items-center justify-center bg-[#F5F0E6] font-serif text-sm text-[#927B4D]">0{index + 1}</div>
            <div>
                <h3 className="font-serif text-xl font-normal leading-snug text-[#20235A]">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-[#69666B]">{item.description}</p>
            </div>
        </article>
    );
}

function ResearchCard({ item }: { item: ResearchArea }) {
    return (
        <article className="group border border-[#E6DFD3] bg-white p-6 transition-colors duration-300 hover:border-[#D2B87C] sm:p-7">
            <div className="flex items-center justify-between gap-4">
                <span className="text-[10px] font-medium tracking-[0.16em] text-[#927B4D]">{item.number}</span>
                <span className="h-px flex-1 bg-[#E8E1D5] transition-colors group-hover:bg-[#D2B87C]" />
                <Microscope size={17} strokeWidth={1.5} className="text-[#927B4D]" />
            </div>
            <h3 className="mt-5 font-serif text-xl font-normal leading-snug text-[#20235A]">{item.title}</h3>
            <p className="mt-3 text-sm leading-7 text-[#69666B]">{item.description}</p>
        </article>
    );
}

export default function EasubathamArmstrongAnandFacultyPage() {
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
                        <p className="text-xs font-medium uppercase tracking-[0.25em] text-[#D2B87C]">Faculty Profile</p>
                    </div>

                    <div className="mt-7 grid gap-10 lg:grid-cols-[1fr_300px] lg:items-end">
                        <div>
                            <p className="text-xs font-medium uppercase tracking-[0.22em] text-white/50">Nehru School of Management</p>
                            <h1 className="mt-4 max-w-4xl font-serif text-4xl font-normal leading-[1.12] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-[68px]">
                                Dr. J. Easubatham Armstrong Anand
                            </h1>
                            <p className="mt-4 font-serif text-xl italic text-[#D2B87C] sm:text-2xl">Professor of Management</p>
                            <p className="mt-3 max-w-3xl text-sm leading-7 text-white/65">
                                Academic leader, researcher and mentor with more than 26 years of experience in higher education, academic administration and international academic programmes.
                            </p>

                            <div className="mt-7 flex flex-wrap gap-3">
                                {["Ph.D. in Management", "26+ Years of Experience", "International Academic Experience"].map((item) => (
                                    <span key={item} className="border border-white/20 px-4 py-2 text-[10px] tracking-wide text-white/80">{item}</span>
                                ))}
                            </div>

                            <div className="mt-8 flex items-center gap-3">
                                <span className="h-px w-10 bg-[#D2B87C]" />
                                <span className="text-[10px] uppercase tracking-[0.18em] text-white/50">Management · Research · Academic Leadership</span>
                            </div>
                        </div>

                        {/* ACADEMIC PROFILE PANEL */}
                        <div className="border border-[#D2B87C]/35 bg-white/[0.04] p-6 backdrop-blur-sm">
                            <p className="text-[9px] font-medium uppercase tracking-[0.2em] text-[#D2B87C]">Academic Profile</p>
                            <div className="mt-5 space-y-5">
                                {academicHighlights.map((item) => {
                                    const Icon = item.icon;
                                    return (
                                        <div key={item.label} className="flex items-start gap-3">
                                            <Icon size={19} className="mt-0.5 shrink-0 text-[#D2B87C]" strokeWidth={1.5} />
                                            <div>
                                                <p className="text-[9px] uppercase tracking-[0.13em] text-white/45">{item.label}</p>
                                                <p className="mt-1 text-xs leading-5 text-white/90">{item.value}</p>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                            <a href="#about" className="mt-7 flex items-center justify-between border-t border-white/15 pt-4 text-[9px] font-medium uppercase tracking-[0.16em] text-[#D2B87C] transition-colors hover:text-white">
                                Explore Profile <ArrowDown size={15} />
                            </a>
                        </div>
                    </div>
                </div>
                <div className="absolute inset-x-0 bottom-0 h-[3px] bg-[#D2B87C]" />
            </section>

            <main className="bg-white [&_p]:text-justify">
                <DepartmentNavigation />

                {/* PROFILE NAVIGATION */}
                <div className="border-b border-[#EAE4D9] bg-white">
                    <div className="mx-auto flex max-w-7xl gap-6 overflow-x-auto px-5 py-4 sm:px-8 lg:px-12">
                        {profileSections.map((section) => (
                            <a key={section.id} href={`#${section.id}`} className="shrink-0 text-[9px] font-medium uppercase tracking-[0.13em] text-[#77747A] transition-colors hover:text-[#927B4D]">
                                {section.label}
                            </a>
                        ))}
                    </div>
                </div>

                {/* ABOUT */}
                <section id="about" className="scroll-mt-24 bg-[#FAF7F2] px-5 py-14 sm:px-8 sm:py-20 lg:px-12">
                    <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_310px] lg:gap-16">
                        <div>
                            <SectionHeading number="01" eyebrow="Introduction" title="About Dr. J. Easubatham Armstrong Anand" description="A multidisciplinary academic profile shaped by international experience, research and institutional leadership." />
                            <div className="space-y-5 text-sm leading-8 text-[#55535B]">
                                <p>
                                    Dr. J. Easubatham Armstrong Anand is an accomplished Professor of Management and academic leader with over 26 years of experience in higher education, academic administration, teaching, research and institutional development. His professional experience spans India, Papua New Guinea, the Republic of Maldives and international academic programmes affiliated with Australian universities.
                                </p>
                                <p>
                                    He holds a Ph.D. in Management along with five postgraduate degrees in Management, Human Resource Management, E-Business, English Literature and Economics. This multidisciplinary academic foundation informs his approach to management education, research and academic leadership.
                                </p>
                                <p>
                                    Across his career, he has served as Professor, Professor and Head of Department, and in international faculty roles. His work encompasses academic governance, curriculum development, Outcome-Based Education (OBE), institutional quality assurance, faculty development and international academic programme delivery.
                                </p>
                                <p>
                                    A strong advocate of innovative and technology-enabled education, he integrates contemporary business practices, research-based learning, digital pedagogy and industry-oriented approaches into management education.
                                </p>
                                <p>
                                    His academic philosophy emphasises excellence in teaching, interdisciplinary research, ethical leadership, innovation and the holistic development of students. He is committed to strengthening institutional excellence and nurturing future-ready business leaders and researchers.
                                </p>
                            </div>
                        </div>

                        <aside className="h-fit border border-[#E4DCCE] bg-white p-6">
                            <div className="mb-4 flex items-center gap-3">
                                <div className="flex h-10 w-10 items-center justify-center bg-[#F5F0E6] text-[#927B4D]"><BriefcaseBusiness size={19} strokeWidth={1.5} /></div>
                                <div>
                                    <p className="font-serif text-lg text-[#20235A]">Professional Details</p>
                                    <p className="text-[9px] uppercase tracking-[0.13em] text-[#927B4D]">Faculty Information</p>
                                </div>
                            </div>
                            <DetailItem label="Designation" value="Professor of Management" />
                            <DetailItem label="Experience" value="Over 26 years" />
                            <DetailItem label="Doctoral Qualification" value="Ph.D. in Management" />
                            <DetailItem label="Postgraduate Degrees" value="Five postgraduate degrees" />
                            <DetailItem label="International Experience" value="India, Papua New Guinea and the Republic of Maldives" />
                        </aside>
                    </div>
                </section>

                {/* QUALIFICATIONS */}
                <section id="qualifications" className="scroll-mt-24 bg-white px-5 py-14 sm:px-8 sm:py-20 lg:px-12">
                    <div className="mx-auto max-w-7xl">
                        <SectionHeading number="02" eyebrow="Academic Foundation" title="Qualifications" description="Doctoral and postgraduate qualifications spanning management, technology-enabled business and the humanities." />
                        <div className="grid gap-5 lg:grid-cols-[0.8fr_1.2fr]">
                            <div className="relative overflow-hidden bg-[#20235A] p-7 text-white sm:p-9">
                                <div className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full border border-[#D2B87C]/20" />
                                <div className="pointer-events-none absolute -right-4 -top-4 h-32 w-32 rounded-full border border-[#D2B87C]/20" />
                                <div className="relative">
                                    <div className="flex h-12 w-12 items-center justify-center border border-[#D2B87C]/40 text-[#D2B87C]"><GraduationCap size={23} strokeWidth={1.4} /></div>
                                    <p className="mt-8 text-[10px] uppercase tracking-[0.18em] text-[#D2B87C]">Doctoral Qualification</p>
                                    <h3 className="mt-3 font-serif text-3xl font-normal leading-tight sm:text-4xl">Ph.D. in Management</h3>
                                    <p className="mt-5 max-w-sm text-sm leading-7 text-white/65">Advanced academic research and scholarship in the discipline of management.</p>
                                </div>
                            </div>
                            <div className="border border-[#E6DFD3] bg-[#FAF7F2] p-6 sm:p-8">
                                <div className="mb-5 flex items-center gap-3">
                                    <BookOpen size={19} className="text-[#927B4D]" strokeWidth={1.5} />
                                    <p className="text-[10px] font-medium uppercase tracking-[0.15em] text-[#927B4D]">Five Postgraduate Degrees</p>
                                </div>
                                <div className="grid gap-x-8 sm:grid-cols-2">
                                    {qualifications.map((item, index) => (
                                        <div key={item} className="flex items-start gap-4 border-b border-[#E6DFD3] py-5 last:border-b-0 sm:[&:nth-last-child(-n+2)]:border-b-0">
                                            <span className="pt-0.5 text-[10px] tracking-wider text-[#927B4D]">0{index + 1}</span>
                                            <p className="text-sm leading-6 text-[#55535B]">{item}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                        <div className="mt-7 flex items-start gap-4 border-l-2 border-[#D2B87C] bg-[#FAF7F2] p-5 sm:p-6">
                            <Lightbulb size={20} className="mt-0.5 shrink-0 text-[#927B4D]" strokeWidth={1.5} />
                            <p className="text-sm leading-7 text-[#69666B]">
                                The combination of qualifications across management, human resource management, E-Business, English Literature and Economics provides a broad multidisciplinary perspective to teaching, research and academic leadership.
                            </p>
                        </div>
                    </div>
                </section>

                {/* EXPERIENCE */}
                <section id="experience" className="scroll-mt-24 bg-[#FAF7F2] px-5 py-14 sm:px-8 sm:py-20 lg:px-12">
                    <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
                        <div>
                            <SectionHeading number="03" eyebrow="Professional Journey" title="Academic Experience & Leadership" description="More than 26 years of engagement in higher education, institutional development and international academic programmes." />
                            <div className="border border-[#E6DFD3] bg-white p-6 sm:p-8">
                                <p className="font-serif text-5xl font-normal text-[#20235A]">26+</p>
                                <p className="mt-2 text-[10px] font-medium uppercase tracking-[0.17em] text-[#927B4D]">Years in Higher Education</p>
                                <div className="mt-6 h-px bg-[#EAE4D9]" />
                                <div className="mt-6 flex items-start gap-3">
                                    <Globe2 size={19} className="mt-0.5 shrink-0 text-[#927B4D]" strokeWidth={1.5} />
                                    <p className="text-sm leading-7 text-[#69666B]">
                                        Professional and academic exposure across India, Papua New Guinea and the Republic of Maldives, together with international programmes affiliated with Australian universities.
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div className="border border-[#E6DFD3] bg-white px-6 sm:px-8">
                            {experienceAreas.map((item, index) => <ExperienceCard key={item.title} item={item} index={index} />)}
                        </div>
                    </div>
                </section>

                {/* RESEARCH */}
                <section id="research" className="scroll-mt-24 bg-white px-5 py-14 sm:px-8 sm:py-20 lg:px-12">
                    <div className="mx-auto max-w-7xl">
                        <SectionHeading number="04" eyebrow="Academic Exploration" title="Research Interests" description="Interdisciplinary research interests connecting people, strategy, technology, sustainability and organisational governance." />
                        <div className="mb-9 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
                            <div className="border-l-2 border-[#D2B87C] pl-6">
                                <div className="flex items-center gap-3">
                                    <Microscope size={19} className="text-[#927B4D]" strokeWidth={1.5} />
                                    <p className="text-[10px] font-medium uppercase tracking-[0.15em] text-[#927B4D]">Research Orientation</p>
                                </div>
                                <h3 className="mt-4 font-serif text-2xl font-normal leading-snug text-[#20235A] sm:text-3xl">Management, Technology & Sustainable Organisations</h3>
                                <p className="mt-5 text-sm leading-8 text-[#55535B]">
                                    Dr. Anand’s research interests span Human Resource Management, Organisational Behaviour and Strategic Management, alongside emerging areas such as Business Analytics and Artificial Intelligence in Management. His interests also include Sustainable Human Resource Management, Digital Business and Corporate Governance.
                                </p>
                            </div>
                            <div className="border border-[#E8E1D5] bg-[#FAF7F2] p-6 sm:p-8">
                                <div className="flex items-center gap-3">
                                    <BrainCircuit size={20} className="text-[#927B4D]" strokeWidth={1.5} />
                                    <p className="text-[10px] font-medium uppercase tracking-[0.15em] text-[#927B4D]">Interdisciplinary Focus</p>
                                </div>
                                <p className="mt-6 font-serif text-2xl font-normal leading-snug text-[#20235A]">Connecting management thought with emerging business technologies.</p>
                                <p className="mt-4 text-sm leading-7 text-[#69666B]">
                                    His academic approach encourages the integration of contemporary business practices, digital pedagogy, research-based learning and industry-oriented perspectives.
                                </p>
                            </div>
                        </div>

                        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                            {researchAreas.map((item) => <ResearchCard key={item.number} item={item} />)}
                        </div>

                        <div className="mt-10 border-t border-[#EAE4D9] pt-7">
                            <div className="mb-4 flex items-center gap-3">
                                <Network size={17} className="text-[#927B4D]" strokeWidth={1.5} />
                                <p className="text-[10px] font-medium uppercase tracking-[0.15em] text-[#927B4D]">Research Keywords</p>
                            </div>
                            <div className="flex flex-wrap gap-x-7 gap-y-3">
                                {researchKeywords.map((item) => (
                                    <div key={item} className="flex items-center gap-2">
                                        <span className="h-1.5 w-1.5 bg-[#D2B87C]" />
                                        <span className="text-sm text-[#55535B]">{item}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* PUBLICATIONS AND PATENT */}
                <section id="publications" className="scroll-mt-24 bg-[#FAF7F2] px-5 py-14 sm:px-8 sm:py-20 lg:px-12">
                    <div className="mx-auto max-w-7xl">
                        <SectionHeading number="05" eyebrow="Research Contributions" title="Publications & Patent" description="Research contributions in indexed and peer-reviewed publications, conference proceedings and applied technology." />
                        <div className="mb-8 grid gap-4 sm:grid-cols-2">
                            <div className="border border-[#E6DFD3] bg-white p-6 sm:p-7">
                                <div className="flex h-11 w-11 items-center justify-center bg-[#F5F0E6] text-[#927B4D]"><FileText size={20} strokeWidth={1.5} /></div>
                                <h3 className="mt-6 font-serif text-xl font-normal text-[#20235A]">Indexed & Peer-Reviewed Research</h3>
                                <p className="mt-3 text-sm leading-7 text-[#69666B]">
                                    Research papers in reputed indexed and peer-reviewed publications, including Springer and IEEE proceedings.
                                </p>
                            </div>
                            <div className="border border-[#E6DFD3] bg-white p-6 sm:p-7">
                                <div className="flex h-11 w-11 items-center justify-center bg-[#F5F0E6] text-[#927B4D]"><Award size={20} strokeWidth={1.5} /></div>
                                <h3 className="mt-6 font-serif text-xl font-normal text-[#20235A]">Published Patent</h3>
                                <p className="mt-3 text-sm font-medium leading-7 text-[#393947]">
                                    Blockchain-based Fuzzy Inventory Management Control using Machine Learning Techniques.
                                </p>
                                <p className="mt-3 text-sm leading-7 text-[#69666B]">
                                    A patent contribution combining blockchain, fuzzy inventory management and machine learning techniques.
                                </p>
                            </div>
                        </div>
                        <div className="border border-[#E6DFD3] bg-white p-6 sm:p-8">
                            <div className="flex items-center gap-3">
                                <div className="flex h-10 w-10 items-center justify-center bg-[#F5F0E6] text-[#927B4D]"><BriefcaseBusiness size={19} strokeWidth={1.5} /></div>
                                <div>
                                    <p className="font-serif text-lg text-[#20235A]">Scholarly Publication Platforms</p>
                                    <p className="text-[9px] uppercase tracking-[0.13em] text-[#927B4D]">Publication Contributions</p>
                                </div>
                            </div>
                            <p className="mt-5 max-w-4xl text-sm leading-8 text-[#69666B]">
                                His research work includes contributions to reputed indexed and peer-reviewed publications, with proceedings and publications associated with Springer and IEEE. Specific paper titles, publication years, journal details and DOI links were not included in the supplied faculty information.
                            </p>
                        </div>
                    </div>
                </section>

                {/* BOOKS */}
                <section id="books" className="scroll-mt-24 bg-white px-5 py-14 sm:px-8 sm:py-20 lg:px-12">
                    <div className="mx-auto max-w-7xl">
                        <SectionHeading number="06" eyebrow="Scholarly Contributions" title="Books Authored" description="Five books covering communication, international business, digital marketing, analytics and professional ethics." />
                        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                            {authoredBooks.map((book, index) => (
                                <article key={book} className="group border border-[#E6DFD3] bg-[#FAF7F2] p-6 transition-colors duration-300 hover:border-[#D2B87C] sm:p-7">
                                    <div className="flex items-start justify-between gap-4">
                                        <div className="flex h-11 w-11 items-center justify-center bg-white text-[#927B4D]"><BookMarked size={20} strokeWidth={1.5} /></div>
                                        <span className="text-[10px] uppercase tracking-[0.16em] text-[#927B4D]">Book 0{index + 1}</span>
                                    </div>
                                    <p className="mt-7 text-[9px] font-medium uppercase tracking-[0.17em] text-[#927B4D]">Authored Work</p>
                                    <h3 className="mt-3 font-serif text-xl font-normal leading-snug text-[#20235A] sm:text-2xl">{book}</h3>
                                    <div className="mt-6 border-t border-[#EAE4D9] pt-4">
                                        <p className="text-xs leading-6 text-[#69666B]">One of five books authored by Dr. Anand across management and related academic disciplines.</p>
                                    </div>
                                </article>
                            ))}
                        </div>
                    </div>
                </section>

                {/* PHD MENTORING */}
                <section id="mentoring" className="scroll-mt-24 bg-[#FAF7F2] px-5 py-14 sm:px-8 sm:py-20 lg:px-12">
                    <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_0.9fr] lg:gap-16">
                        <div>
                            <SectionHeading number="07" eyebrow="Research Guidance" title="Doctoral Mentoring" description="Supporting international Ph.D. scholars through research development and academic guidance." />
                            <p className="text-sm leading-8 text-[#55535B]">
                                Dr. Anand is actively engaged in mentoring international Ph.D. scholars. His guidance supports scholars throughout key stages of the research process, from developing a sound research approach to preparing and refining their doctoral thesis.
                            </p>
                            <p className="mt-5 text-sm leading-8 text-[#55535B]">
                                His mentoring approach emphasises research rigour, clear academic communication, appropriate analytical methods and the development of independent research capabilities.
                            </p>
                        </div>
                        <div className="border border-[#E6DFD3] bg-white p-6 sm:p-8">
                            <div className="flex items-center gap-3">
                                <div className="flex h-11 w-11 items-center justify-center bg-[#F5F0E6] text-[#927B4D]"><Users size={20} strokeWidth={1.5} /></div>
                                <div>
                                    <p className="font-serif text-lg text-[#20235A]">Research Mentoring Areas</p>
                                    <p className="text-[9px] uppercase tracking-[0.13em] text-[#927B4D]">Ph.D. Scholar Support</p>
                                </div>
                            </div>
                            <div className="mt-5">
                                {mentoringAreas.map((item, index) => (
                                    <div key={item} className="flex items-start gap-4 border-b border-[#EAE4D9] py-4 last:border-b-0">
                                        <span className="pt-0.5 text-[10px] tracking-wider text-[#927B4D]">0{index + 1}</span>
                                        <p className="text-sm leading-6 text-[#55535B]">{item}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* ACADEMIC PHILOSOPHY */}
                <section className="relative isolate overflow-hidden bg-[#20235A] px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
                    <div className="pointer-events-none absolute -right-20 -top-28 h-80 w-80 rounded-full border border-[#D2B87C]/15" />
                    <div className="pointer-events-none absolute -right-2 -top-10 h-52 w-52 rounded-full border border-[#D2B87C]/15" />
                    <div className="relative mx-auto max-w-5xl text-center">
                        <div className="mx-auto flex h-12 w-12 items-center justify-center border border-[#D2B87C]/40 text-[#D2B87C]"><ShieldCheck size={22} strokeWidth={1.4} /></div>
                        <p className="mt-6 text-[10px] font-medium uppercase tracking-[0.22em] text-[#D2B87C]">Academic Philosophy</p>
                        <h2 className="mt-5 font-serif text-2xl font-normal leading-snug text-white sm:text-3xl md:text-4xl">
                            Excellence in teaching. Innovation in research. Leadership with integrity.
                        </h2>
                        <p className="mx-auto mt-6 max-w-3xl text-sm leading-8 text-white/65">
                            With extensive international academic exposure, multidisciplinary qualifications, research accomplishments and leadership experience, Dr. Anand is committed to advancing institutional excellence, strengthening global academic collaborations and nurturing future-ready business leaders and researchers.
                        </p>
                        <div className="mx-auto mt-8 h-[2px] w-14 bg-[#D2B87C]" />
                    </div>
                </section>
            </main>

            <FooterSection />
        </>
    );
}
