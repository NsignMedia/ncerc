
"use client";

import Link from "next/link";
import {
    ArrowUpRight,
    ChevronRight,
    FileCheck2,
    FileText,
    Leaf,
    ShieldCheck, ClipboardCheck
} from "lucide-react";
import { asset } from "@/lib/asset";
import SiteHeader from "@/components/header/SiteHeader";
import FooterSection from "@/components/home/FooterSection";

const auditDocuments = [
    {
        id: "01",
        title: "Report of Green, Energy and Environment Audit",
        description:
            "A comprehensive report documenting the institution's green initiatives, energy conservation measures and environmental management practices.",
        category: "Audit Report",
        format: "PDF DOCUMENT",
        href: asset("/documents/iqac/audit/Report_Green_Energy_Environment_Audit_.pdf"),
        icon: Leaf,
    },
    {
        id: "02",
        title: "Certificate of Audit",
        description:
            "The official certificate recognising the completion of the Green, Energy and Environment Audit at NCERC.",
        category: "Audit Certificate",
        format: "PDF DOCUMENT",
        href: asset("/documents/iqac/audit/Certificate_of_Audit.pdf"),
        icon: FileCheck2,
    },
    {
        id: "03",
        title: " IQAC External Audit 2026-2027",
        description:
            "Official documentation of the IQAC External Audit for the academic year 2026-2027, supporting institutional quality assurance and continuous improvement.",
        category: "Audit Certificate",
        format: "PDF DOCUMENT",
        href: asset("/documents/iqac/audit/IQAC_External_Audit_2026_REPORT.pdf"),
        icon: ClipboardCheck,
    },
];

const Page = () => {
    return (
        <>
            <SiteHeader />

            <main className="overflow-hidden bg-[#FAF7F2] text-[#20235A]">

                {/* HERO */}
                <section className="relative border-b border-[#20235A]/10">

                    {/* Decorative elements */}
                    <div className="pointer-events-none absolute right-0 top-0 h-full w-[42%] overflow-hidden">
                        <div className="absolute -right-28 -top-36 h-[420px] w-[420px] rounded-full border border-[#D2B87C]/20" />
                        <div className="absolute -right-12 -top-20 h-[300px] w-[300px] rounded-full border border-[#D2B87C]/20" />
                        <div className="absolute bottom-0 right-20 h-40 w-40 rounded-full bg-[#D2B87C]/10 blur-3xl" />
                    </div>

                    <div className="relative mx-auto max-w-[1400px] px-6 pb-16 pt-10 sm:px-10 sm:pb-20 lg:px-14 lg:pb-24">

                        {/* Breadcrumb */}
                        <nav
                            aria-label="Breadcrumb"
                            className="mb-16 flex items-center gap-2 font-sans text-[11px] font-medium tracking-wide text-[#20235A]/45"
                        >
                            <Link
                                href="/"
                                className="transition-colors hover:text-[#D2B87C]"
                            >
                                Home
                            </Link>

                            <ChevronRight size={13} />

                            <span className="text-[#20235A]/75">
                                Audits
                            </span>
                        </nav>

                        <div className="grid gap-10 lg:grid-cols-[1fr_0.48fr] lg:items-end">

                            {/* Main heading */}
                            <div className="relative z-10">

                                <div className="mb-6 flex items-center gap-3">
                                    <span className="h-px w-9 bg-[#D2B87C]" />

                                    <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.25em] text-[#20235A]/55">
                                        Institutional Transparency
                                    </span>
                                </div>

                                <h1 className="max-w-3xl font-display text-[42px] font-normal leading-[1.08] tracking-tight text-[#20235A] sm:text-5xl lg:text-[68px]">
                                    Audits &
                                    <span className="block text-[#B99B5D]">
                                        Certifications
                                    </span>
                                </h1>

                                <p className="mt-7 max-w-2xl font-sans text-sm leading-7 text-[#20235A]/60 sm:text-[15px] sm:leading-8">
                                    A commitment to responsible institutional
                                    practices, environmental sustainability
                                    and continuous improvement. Explore the
                                    official audit documents of NCERC.
                                </p>

                            </div>

                            {/* Side information */}
                            <div className="relative z-10 border-t border-[#20235A]/10 pt-6 lg:border-l lg:border-t-0 lg:pb-2 lg:pl-9 lg:pt-0">

                                <div className="flex items-center gap-3">
                                    <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D2B87C]/60 text-[#B99B5D]">
                                        <ShieldCheck size={20} strokeWidth={1.4} />
                                    </div>

                                    <div>
                                        <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-[#20235A]/45">
                                            Document Collection
                                        </p>

                                        <p className="mt-1 font-display text-xl text-[#20235A]">
                                            Official Records
                                        </p>
                                    </div>
                                </div>

                                <p className="mt-5 max-w-sm font-sans text-xs leading-6 text-[#20235A]/50">
                                    Access institutional reports and
                                    certificates made available for
                                    reference and public information.
                                </p>

                            </div>

                        </div>

                        {/* Bottom metadata */}
                        <div className="mt-14 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-[#20235A]/10 pt-5">

                            <div className="flex items-center gap-2">
                                <span className="h-1.5 w-1.5 rounded-full bg-[#D2B87C]" />
                                <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.17em] text-[#20235A]/50">
                                    Green Audit
                                </span>
                            </div>

                            <div className="flex items-center gap-2">
                                <span className="h-1.5 w-1.5 rounded-full bg-[#D2B87C]" />
                                <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.17em] text-[#20235A]/50">
                                    Energy Audit
                                </span>
                            </div>

                            <div className="flex items-center gap-2">
                                <span className="h-1.5 w-1.5 rounded-full bg-[#D2B87C]" />
                                <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.17em] text-[#20235A]/50">
                                    Environment Audit
                                </span>
                            </div>

                        </div>

                    </div>
                </section>


                {/* DOCUMENTS */}
                <section className="bg-white">

                    <div className="mx-auto max-w-[1400px] px-6 py-16 sm:px-10 sm:py-20 lg:px-14 lg:py-24">

                        {/* Section heading */}
                        <div className="mb-12 grid gap-5 md:grid-cols-[1fr_0.55fr] md:items-end">

                            <div>
                                <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.24em] text-[#B99B5D]">
                                    Document Library
                                </span>

                                <h2 className="mt-4 font-display text-3xl font-normal tracking-tight text-[#20235A] sm:text-4xl">
                                    Audit Reports
                                    <span className="text-[#B99B5D]">.</span>
                                </h2>
                            </div>

                            <p className="max-w-md font-sans text-sm leading-7 text-[#20235A]/55 md:justify-self-end">
                                Browse and access the available institutional
                                audit documents. Select a document to view
                                the corresponding PDF.
                            </p>

                        </div>


                        {/* Document list */}
                        <div className="border-t border-[#20235A]/15">

                            {auditDocuments.map((document) => {
                                const Icon = document.icon;

                                return (
                                    <a
                                        key={document.id}
                                        href={document.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={`Open ${document.title} PDF`}
                                        className="group block border-b border-[#20235A]/15 py-8 transition-colors duration-300 hover:bg-[#FAF7F2] sm:py-10"
                                    >
                                        <div className="grid gap-6 px-2 sm:grid-cols-[70px_1fr_auto] sm:items-center sm:gap-8 sm:px-5">

                                            {/* Number */}
                                            <div className="flex items-center gap-3 sm:block">
                                                <span className="font-display text-2xl text-[#B99B5D]/80 sm:text-3xl">
                                                    {document.id}
                                                </span>

                                                <span className="h-px w-8 bg-[#D2B87C]/60 sm:hidden" />
                                            </div>


                                            {/* Document content */}
                                            <div className="min-w-0">

                                                <div className="mb-3 flex flex-wrap items-center gap-3">
                                                    <span className="inline-flex items-center gap-1.5 font-sans text-[9px] font-semibold uppercase tracking-[0.18em] text-[#B99B5D]">
                                                        <Icon size={13} strokeWidth={1.7} />
                                                        {document.category}
                                                    </span>

                                                    <span className="h-1 w-1 rounded-full bg-[#20235A]/20" />

                                                    <span className="font-sans text-[9px] font-medium tracking-[0.15em] text-[#20235A]/35">
                                                        {document.format}
                                                    </span>
                                                </div>

                                                <h3 className="max-w-2xl font-display text-xl font-normal leading-snug text-[#20235A] transition-colors duration-300 group-hover:text-[#A88A4D] sm:text-2xl lg:text-[27px]">
                                                    {document.title}
                                                </h3>

                                                <p className="mt-3 max-w-2xl font-sans text-xs leading-6 text-[#20235A]/55 sm:text-sm sm:leading-7">
                                                    {document.description}
                                                </p>

                                            </div>


                                            {/* Action */}
                                            <div className="flex items-center justify-between border-t border-[#20235A]/10 pt-5 sm:justify-end sm:border-0 sm:pt-0">

                                                <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.18em] text-[#20235A]/50 transition-colors group-hover:text-[#B99B5D]">
                                                    View Document
                                                </span>

                                                <span className="ml-5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#20235A]/15 text-[#20235A]/55 transition-all duration-300 group-hover:border-[#D2B87C] group-hover:bg-[#D2B87C] group-hover:text-[#20235A]">
                                                    <ArrowUpRight
                                                        size={17}
                                                        className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                                                    />
                                                </span>

                                            </div>

                                        </div>
                                    </a>
                                );
                            })}

                        </div>


                        {/* Document note */}
                        <div className="mt-8 flex flex-col gap-3 border border-[#20235A]/10 bg-[#FAF7F2] p-5 sm:flex-row sm:items-center sm:gap-4 sm:p-6">

                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-[#B99B5D]">
                                <FileText size={18} strokeWidth={1.5} />
                            </div>

                            <div>
                                <p className="font-sans text-xs font-semibold text-[#20235A]">
                                    Viewing the documents
                                </p>

                                <p className="mt-1 font-sans text-xs leading-6 text-[#20235A]/50">
                                    Documents open in a new browser tab.
                                    You can view or download the PDF files
                                    directly from the document viewer.
                                </p>
                            </div>

                        </div>

                    </div>

                </section>


                {/* CLOSING SECTION */}


            </main>

            <FooterSection />
        </>
    );
};

export default Page;