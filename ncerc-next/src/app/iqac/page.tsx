
"use client";

import React from "react";
import Link from "next/link";
import {
    ArrowUpRight,
    ChevronRight,
    FileText,
    ExternalLink,
    ClipboardList,
    ShieldCheck,
    BookOpen,
    Files,
    FileCheck2,
    CalendarDays,
    ArrowRight,
} from "lucide-react";

import SiteHeader from "@/components/header/SiteHeader";
import FooterSection from "@/components/home/FooterSection";
import { asset } from "@/lib/asset";

const IQAC_FULLDOCS = asset("/documents/iqac/iqac");

/* =========================================================
   IQAC DOCUMENT DATA
========================================================= */

const iqacDocuments = [
    {
        title: "C-8241",
        url: `${IQAC_FULLDOCS}/C-8241.pdf`,
        type: "IQAC Document",
    },
    {
        title: "EOA Report 2018-19 NCERC",
        url: `${IQAC_FULLDOCS}/EOA%20Report_2018-19%20NCERC.pdf`,
        type: "Report",
    },
    {
        title: "IIQA Undertaking",
        url: `${IQAC_FULLDOCS}/IIQA_Undertaking.pdf`,
        type: "IQAC Document",
    },
    {
        title: "IQAC Member Formation and Meeting Minutes",
        url: `${IQAC_FULLDOCS}/IQAC%20(Member%20formation%20and%20Meeting%20minutes).pdf`,
        type: "IQAC Document",
    },
    {
        title: "NCERC RTI",
        url: `${IQAC_FULLDOCS}/NCERC%20RTI.pdf`,
        type: "Institutional Document",
    },
    {
        title: "Provisional Order 81 NCERC 2018-19",
        url: `${IQAC_FULLDOCS}/Provisionalorder_81%20NCERC%202018-19.pdf`,
        type: "Order",
    },
    {
        title: "IIQA",
        url: `${IQAC_FULLDOCS}/IIQA.pdf`,
        type: "IQAC Document",
    },
];

const meetingDocuments = [
    {
        title: "ATR of 30th IQAC Meeting",
        url: `${IQAC_FULLDOCS}/ATR%20of%2030%20th%20IQAC%20meeting.pdf`,
        type: "ATR",
    },
    {
        title: "ATR of 32nd IQAC Meeting",
        url: `${IQAC_FULLDOCS}/EOA%20Report_2018-19%20NCERC.pdf`,
        type: "ATR",
    },
    {
        title: "ATR of 33rd IQAC Meeting",
        url: `${IQAC_FULLDOCS}/ATR%20of%2033rd%20IQAC%20meeting.pdf`,
        type: "ATR",
    },
    {
        title: "IQAC 30th Meeting Minutes",
        url: `${IQAC_FULLDOCS}/IQAC%2030th%20Meeting%20Minutes.pdf`,
        type: "Minutes",
    },
    {
        title: "IQAC 31st Meeting Minutes",
        url: `${IQAC_FULLDOCS}/IQAC%2031st%20Meeting%20Minutes.pdf`,
        type: "Minutes",
    },
    {
        title: "IQAC 31st Meeting ATR",
        url: `${IQAC_FULLDOCS}/IQAC%2031st%20meeting%20ATR.pdf`,
        type: "ATR",
    },
    {
        title: "IQAC 32nd Meeting Minutes",
        url: `${IQAC_FULLDOCS}/IQAC%2032nd%20meeting%20minutes.pdf`,
        type: "Minutes",
    },
    {
        title: "IQAC 33rd Meeting Minutes",
        url: `${IQAC_FULLDOCS}/33rd%20meeting%20minutes%20of%20IQAC.pdf`,
        type: "Minutes",
    },
    {
        title: "IQAC 34th Meeting Minutes",
        url: `${IQAC_FULLDOCS}/34th%20meeting%20minutes%20of%20IQAC.pdf`,
        type: "Minutes",
    },
    {
        title: "IQAC 34th Meeting ATR",
        url: `${IQAC_FULLDOCS}/34th%20IQAC%20meeting%20ATR.pdf`,
        type: "ATR",
    },
    {
        title: "IQAC 35th Meeting Minutes",
        url: `${IQAC_FULLDOCS}/35th%20IQAC%20meeting%20minutes.pdf`,
        type: "Minutes",
    },
    {
        title: "IQAC 35th Meeting ATR",
        url: `${IQAC_FULLDOCS}/IQAC%2035th%20MEETING%20ATR.pdf`,
        type: "ATR",
    },
    {
        title: "IQAC 36th Meeting Minutes",
        url: `${IQAC_FULLDOCS}/IQAC%2036th%20MEETING%20MINUTES.pdf`,
        type: "Minutes",
    },
    {
        title: "IQAC 36th Meeting ATR",
        url: `${IQAC_FULLDOCS}/IQAC%2036th%20Meeting%20ATR.pdf`,
        type: "ATR",
    },
    {
        title: "IQAC 37th Meeting Minutes",
        url: `${IQAC_FULLDOCS}/IQAC%2037th%20Meeting%20Minutes.pdf`,
        type: "Minutes",
    },
    {
        title: "IQAC 37th Meeting ATR",
        url: `${IQAC_FULLDOCS}/IQAC%2037th%20MEETING%20ATR.pdf`,
        type: "ATR",
    },
    {
        title: "IQAC 38th Meeting Minutes",
        url: `${IQAC_FULLDOCS}/IQAC%2038th%20MEETING%20MINUTES.pdf`,
        type: "Minutes",
    },
    {
        title: "IQAC 38th Meeting ATR",
        url: `${IQAC_FULLDOCS}/IQAC%2038th%20MEETING%20ATR.pdf`,
        type: "ATR",
    },
    {
        title: "IQAC 39th Meeting Minutes",
        url: `${IQAC_FULLDOCS}/IQAC%2039th%20MEETING%20MINUTES.pdf`,
        type: "Minutes",
    },
    {
        title: "IQAC 39th Meeting ATR",
        url: `${IQAC_FULLDOCS}/39th%20ATR.pdf`,
        type: "ATR",
    },
    {
        title: "IQAC 40th Meeting Minutes",
        url: `${IQAC_FULLDOCS}/40th%20MOM.pdf`,
        type: "Minutes",
    },
    {
        title: "IQAC 40th Meeting ATR",
        url: `${IQAC_FULLDOCS}/40th%20ATR.pdf`,
        type: "ATR",
    },
    {
        title: "IQAC 41st Meeting Minutes",
        url: `${IQAC_FULLDOCS}/41st%20mom.pdf`,
        type: "Minutes",
    },
    {
        title: "IQAC 41st Meeting ATR",
        url: `${IQAC_FULLDOCS}/41%20atr.pdf`,
        type: "ATR",
    },
    {
        title: "IQAC 42nd Meeting Minutes",
        url: `${IQAC_FULLDOCS}/42%20MOM.pdf`,
        type: "Minutes",
    },
    {
        title: "IQAC 42nd Meeting ATR",
        url: `${IQAC_FULLDOCS}/42%20atr.pdf`,
        type: "ATR",
    },
    {
        title: "IQAC 43rd Meeting Minutes",
        url: `${IQAC_FULLDOCS}/43%20mom.pdf`,
        type: "Minutes",
    },
    {
        title: "IQAC 43rd Meeting ATR",
        url: `${IQAC_FULLDOCS}/43-atr.pdf`,
        type: "ATR",
    },
    {
        title: "IQAC 44th Meeting Minutes",
        url: `${IQAC_FULLDOCS}/44th%20MEETING%20MINUTES.pdf`,
        type: "Minutes",
    },
    {
        title: "IQAC 44th Meeting Atr",
        url: `${IQAC_FULLDOCS}/44th%20ATR.pdf`,
        type: "ATR",
    },
    {
        title: "IQAC 45th Meeting Minutes",
        url: `${IQAC_FULLDOCS}/45th%20MOm%20signed.pdf`,
        type: "Meeting",
    },
    {
        title: "IQAC 46th Meeting Minutes",
        url: `${IQAC_FULLDOCS}/46th%20mom.pdf`,
        type: "Meeting",
    },
    {
        title: "IQAC Action Taken Report",
        url: `${IQAC_FULLDOCS}/Action%20Taken%20Report%2045.pdf`,
        type: "Report",
    },
];

/* =========================================================
   DOCUMENT CARD
========================================================= */

const DocumentCard = ({
    title,
    url,
    type,
    number,
}: {
    title: string;
    url: string;
    type: string;
    number: string;
}) => {
    return (
        <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${title}`}
            className="group relative flex min-h-[190px] flex-col justify-between overflow-hidden border border-[#20235A]/10 bg-white p-6 transition-all duration-500 hover:-translate-y-1 hover:border-[#D2B87C]/70 hover:shadow-[0_18px_45px_rgba(32,35,90,0.09)]"
        >
            {/* Hover accent */}
            <div className="absolute left-0 top-0 h-[2px] w-0 bg-[#D2B87C] transition-all duration-500 group-hover:w-full" />

            <div>
                <div className="flex items-start justify-between gap-4">
                    <span className="font-serif text-2xl text-[#D2B87C]/70 transition-colors group-hover:text-[#D2B87C]">
                        {number}
                    </span>

                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#faf7f2] text-[#20235A]/55 transition-all duration-300 group-hover:bg-[#20235A] group-hover:text-[#D2B87C]">
                        <ExternalLink size={15} strokeWidth={1.6} />
                    </span>
                </div>

                <h3 className="mt-6 font-serif text-lg leading-snug text-[#20235A] transition-colors duration-300 group-hover:text-[#8D713A]">
                    {title}
                </h3>
            </div>

            <div className="mt-7 flex items-center justify-between border-t border-[#20235A]/10 pt-4">
                <div className="flex items-center gap-2">
                    <FileText
                        size={14}
                        strokeWidth={1.6}
                        className="text-[#B99A5A]"
                    />

                    <span className="text-[9px] font-semibold uppercase tracking-[0.16em] text-[#20235A]/45">
                        {type}
                    </span>
                </div>

                <span className="flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#20235A]/35 transition-all duration-300 group-hover:gap-2 group-hover:text-[#20235A]">
                    View
                    <ArrowUpRight size={13} />
                </span>
            </div>
        </a>
    );
};

/* =========================================================
   SECTION HEADING
========================================================= */

const SectionHeading = ({
    eyebrow,
    title,
    description,
    icon,
}: {
    eyebrow: string;
    title: string;
    description?: string;
    icon: React.ReactNode;
}) => {
    return (
        <div className="mb-10 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
                <div className="mb-4 flex items-center gap-3">
                    <span className="text-[#B99A5A]">{icon}</span>

                    <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#20235A]/50">
                        {eyebrow}
                    </span>
                </div>

                <h2 className="font-serif text-3xl leading-tight text-[#20235A] sm:text-4xl">
                    {title}
                </h2>
            </div>

            {description && (
                <p className="max-w-sm text-sm leading-7 text-[#20235A]/50">
                    {description}
                </p>
            )}
        </div>
    );
};

/* =========================================================
   PAGE
========================================================= */

export default function IqacPage() {
    const totalDocuments =
        iqacDocuments.length + meetingDocuments.length;

    return (
        <>
            <SiteHeader />

            <main className="overflow-hidden bg-[#faf7f2] text-[#20235A]">

                {/* =====================================================
                    HERO - PRESERVED DESIGN
                ===================================================== */}

                <section className="relative isolate overflow-hidden border-b border-white/10 bg-[#20235A]">
                    {/* Background */}
                    <div className="absolute inset-0 -z-10 bg-gradient-to-br from-[#20235A]/95 via-[#20235A]/90 to-[#15183f]/95" />

                    {/* Decorative circles */}
                    <div className="pointer-events-none absolute -right-28 -top-36 -z-10 h-[420px] w-[420px] rounded-full border border-[#D2B87C]/10" />
                    <div className="pointer-events-none absolute -right-12 -top-20 -z-10 h-[280px] w-[280px] rounded-full border border-[#D2B87C]/10" />
                    <div className="pointer-events-none absolute -bottom-40 -left-32 -z-10 h-[360px] w-[360px] rounded-full border border-[#D2B87C]/10" />

                    {/* Gold dotted pattern */}
                    <div
                        className="pointer-events-none absolute right-10 top-10 -z-10 h-36 w-36 opacity-20"
                        style={{
                            backgroundImage:
                                "radial-gradient(#D2B87C 1.5px, transparent 1.5px)",
                            backgroundSize: "14px 14px",
                        }}
                    />

                    <div className="mx-auto max-w-[1400px] px-6 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-20">

                        {/* Breadcrumb */}
                        <div className="mb-12 flex flex-wrap items-center gap-2 text-xs">
                            <Link
                                href="/"
                                className="text-white/40 transition-colors hover:text-[#D2B87C]"
                            >
                                Home
                            </Link>

                            <ChevronRight size={13} className="text-white/25" />

                            <Link
                                href="#"
                                className="text-white/40 transition-colors hover:text-[#D2B87C]"
                            >
                                NAAC & IQAC
                            </Link>

                            <ChevronRight size={13} className="text-white/25" />

                            <span className="text-[#D2B87C]">
                                IQAC
                            </span>
                        </div>

                        {/* Hero Content */}
                        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-16">

                            {/* Left Content */}
                            <div>
                                <div className="mb-5 flex items-center gap-3">
                                    <span className="h-px w-9 bg-[#D2B87C]" />

                                    <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D2B87C]">
                                        Quality Assurance
                                    </span>
                                </div>

                                <h1 className="max-w-4xl font-display text-[44px] font-semibold leading-[1.03] tracking-[-0.025em] text-white sm:text-[56px] lg:text-[66px]">
                                    Internal Quality
                                    <span className="block text-[#D2B87C]">
                                        Assurance Cell.
                                    </span>
                                </h1>

                                <div className="mt-6 h-px w-20 bg-[#D2B87C]" />

                                <p className="mt-6 max-w-2xl text-base leading-8 text-white/70 sm:text-lg">
                                    Access institutional documents, reports, meeting minutes
                                    and action-taken reports maintained by the Internal
                                    Quality Assurance Cell of NCERC.
                                </p>
                            </div>

                            {/* Right Content */}
                            <div className="max-w-sm border-l-2 border-[#D2B87C] py-2 pl-6">
                                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D2B87C]">
                                    IQAC Archive
                                </span>

                                <div className="mt-6 flex items-center gap-7">

                                    <div>
                                        <span className="block font-serif text-4xl font-normal text-white">
                                            {totalDocuments}
                                        </span>

                                        <span className="mt-2 block text-[10px] font-semibold uppercase tracking-[0.16em] text-white/50">
                                            Documents
                                        </span>
                                    </div>

                                    <div className="h-12 w-px bg-white/15" />

                                    <div>
                                        <span className="block font-serif text-4xl font-normal text-white">
                                            44
                                        </span>

                                        <span className="mt-2 block text-[10px] font-semibold uppercase tracking-[0.16em] text-white/50">
                                            Meetings
                                        </span>
                                    </div>

                                </div>

                                <p className="mt-5 text-sm leading-[1.9] text-white/60">
                                    Institutional records and quality assurance activities
                                    supporting continuous academic improvement.
                                </p>
                            </div>

                        </div>
                    </div>
                </section>

                {/* =====================================================
                    ARCHIVE OVERVIEW STRIP
                ===================================================== */}

                <section className="border-b border-[#20235A]/10 bg-white">
                    <div className="mx-auto grid max-w-[1400px] grid-cols-2 divide-x divide-[#20235A]/10 px-6 sm:px-10 lg:grid-cols-4 lg:px-14">

                        <div className="flex items-center gap-3 py-6 pr-4 sm:gap-4">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-[#faf7f2] text-[#B99A5A]">
                                <Files size={18} strokeWidth={1.5} />
                            </div>

                            <div>
                                <span className="block font-serif text-2xl text-[#20235A]">
                                    {totalDocuments}
                                </span>
                                <span className="text-[9px] font-semibold uppercase tracking-[0.14em] text-[#20235A]/45">
                                    Total Records
                                </span>
                            </div>
                        </div>

                        <div className="flex items-center gap-3 py-6 pl-4 sm:gap-4 lg:pl-8">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-[#faf7f2] text-[#B99A5A]">
                                <FileCheck2 size={18} strokeWidth={1.5} />
                            </div>

                            <div>
                                <span className="block font-serif text-2xl text-[#20235A]">
                                    {iqacDocuments.length}
                                </span>
                                <span className="text-[9px] font-semibold uppercase tracking-[0.14em] text-[#20235A]/45">
                                    Key Documents
                                </span>
                            </div>
                        </div>

                        <div className="flex items-center gap-3 border-t border-[#20235A]/10 py-6 pr-4 sm:gap-4 lg:border-l lg:border-t-0 lg:pl-8">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-[#faf7f2] text-[#B99A5A]">
                                <CalendarDays size={18} strokeWidth={1.5} />
                            </div>

                            <div>
                                <span className="block font-serif text-2xl text-[#20235A]">
                                    44
                                </span>
                                <span className="text-[9px] font-semibold uppercase tracking-[0.14em] text-[#20235A]/45">
                                    IQAC Meetings
                                </span>
                            </div>
                        </div>

                        <div className="flex items-center gap-3 border-t border-[#20235A]/10 py-6 pl-4 sm:gap-4 lg:pl-8">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-[#faf7f2] text-[#B99A5A]">
                                <ClipboardList size={18} strokeWidth={1.5} />
                            </div>

                            <div>
                                <span className="block font-serif text-2xl text-[#20235A]">
                                    {meetingDocuments.length}
                                </span>
                                <span className="text-[9px] font-semibold uppercase tracking-[0.14em] text-[#20235A]/45">
                                    Meeting Records
                                </span>
                            </div>
                        </div>

                    </div>
                </section>

                {/* =====================================================
                    ABOUT IQAC
                ===================================================== */}

                <section className="relative bg-[#faf7f2]">
                    <div className="mx-auto max-w-[1400px] px-6 py-16 sm:px-10 lg:px-14 lg:py-24">

                        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">

                            {/* Left introduction */}
                            <div>
                                <span className="inline-flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#A78B50]">
                                    <span className="h-px w-8 bg-[#B99A5A]" />
                                    About the Cell
                                </span>

                                <h2 className="mt-6 max-w-md font-serif text-4xl leading-[1.12] text-[#20235A] sm:text-5xl">
                                    A commitment to
                                    <span className="block text-[#B99A5A]">
                                        quality and progress.
                                    </span>
                                </h2>

                                <p className="mt-6 max-w-md text-sm leading-8 text-[#20235A]/55">
                                    A structured approach to institutional
                                    development through continuous review,
                                    documentation and quality enhancement.
                                </p>

                                <div className="mt-8 flex items-center gap-3">
                                    <span className="h-px w-12 bg-[#B99A5A]" />
                                    <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#20235A]/40">
                                        NCERC · IQAC
                                    </span>
                                </div>
                            </div>

                            {/* Right content */}
                            <div className="grid gap-5 sm:grid-cols-2">

                                <div className="border border-[#20235A]/10 bg-white p-7 transition-all duration-300 hover:border-[#D2B87C]/60 hover:shadow-[0_12px_35px_rgba(32,35,90,0.05)]">
                                    <div className="flex h-11 w-11 items-center justify-center bg-[#faf7f2] text-[#B99A5A]">
                                        <ShieldCheck size={21} strokeWidth={1.5} />
                                    </div>

                                    <h3 className="mt-6 font-serif text-xl text-[#20235A]">
                                        Quality Assurance
                                    </h3>

                                    <p className="mt-3 text-sm leading-7 text-[#20235A]/50">
                                        Supporting institutional quality through
                                        systematic review and continuous
                                        improvement initiatives.
                                    </p>
                                </div>

                                <div className="border border-[#20235A]/10 bg-white p-7 transition-all duration-300 hover:border-[#D2B87C]/60 hover:shadow-[0_12px_35px_rgba(32,35,90,0.05)]">
                                    <div className="flex h-11 w-11 items-center justify-center bg-[#faf7f2] text-[#B99A5A]">
                                        <BookOpen size={21} strokeWidth={1.5} />
                                    </div>

                                    <h3 className="mt-6 font-serif text-xl text-[#20235A]">
                                        Documentation
                                    </h3>

                                    <p className="mt-3 text-sm leading-7 text-[#20235A]/50">
                                        Maintaining institutional records,
                                        reports, meeting minutes and
                                        action-taken reports.
                                    </p>
                                </div>

                                <div className="border border-[#20235A]/10 bg-white p-7 transition-all duration-300 hover:border-[#D2B87C]/60 hover:shadow-[0_12px_35px_rgba(32,35,90,0.05)] sm:col-span-2">
                                    <div className="flex items-center gap-4">
                                        <div className="flex h-11 w-11 shrink-0 items-center justify-center bg-[#faf7f2] text-[#B99A5A]">
                                            <ClipboardList size={21} strokeWidth={1.5} />
                                        </div>

                                        <div>
                                            <h3 className="font-serif text-xl text-[#20235A]">
                                                Review, Evaluation & Action
                                            </h3>
                                            <p className="mt-1 text-xs leading-6 text-[#20235A]/50">
                                                A continuous process of monitoring and institutional development.
                                            </p>
                                        </div>
                                    </div>
                                </div>

                            </div>
                        </div>
                    </div>
                </section>

                {/* =====================================================
                    IQAC KEY DOCUMENTS
                ===================================================== */}

                <section className="border-y border-[#20235A]/10 bg-white">
                    <div className="mx-auto max-w-[1400px] px-6 py-16 sm:px-10 lg:px-14 lg:py-24">

                        <SectionHeading
                            eyebrow="Institutional Records"
                            title="IQAC Documents"
                            description="Access important institutional records, reports, undertakings and other quality assurance documents."
                            icon={<ShieldCheck size={17} strokeWidth={1.5} />}
                        />

                        <div className="mb-8 flex items-center justify-between border-y border-[#20235A]/10 py-4">
                            <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#20235A]/45">
                                Document Repository
                            </span>

                            <span className="text-xs text-[#20235A]/45">
                                {iqacDocuments.length} Records Available
                            </span>
                        </div>

                        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                            {iqacDocuments.map((document, index) => (
                                <DocumentCard
                                    key={document.title}
                                    title={document.title}
                                    url={document.url}
                                    type={document.type}
                                    number={String(index + 1).padStart(2, "0")}
                                />
                            ))}
                        </div>

                    </div>
                </section>

                {/* =====================================================
                    MEETING RECORDS
                ===================================================== */}

                <section className="bg-[#faf7f2]">
                    <div className="mx-auto max-w-[1400px] px-6 py-16 sm:px-10 lg:px-14 lg:py-24">

                        <SectionHeading
                            eyebrow="Meetings & Actions"
                            title="IQAC Meeting Records"
                            description="Explore meeting minutes and action-taken reports documenting the activities of successive IQAC meetings."
                            icon={<ClipboardList size={17} strokeWidth={1.5} />}
                        />

                        {/* Meeting archive heading */}
                        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-y border-[#20235A]/10 py-4">
                            <div className="flex items-center gap-3">
                                <span className="flex h-8 w-8 items-center justify-center bg-[#20235A] text-[#D2B87C]">
                                    <CalendarDays size={15} />
                                </span>

                                <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#20235A]/60">
                                    Meeting Archive
                                </span>
                            </div>

                            <span className="text-xs text-[#20235A]/45">
                                {meetingDocuments.length} Records Available
                            </span>
                        </div>

                        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                            {meetingDocuments.map((document, index) => (
                                <DocumentCard
                                    key={document.title}
                                    title={document.title}
                                    url={document.url}
                                    type={document.type}
                                    number={String(index + 1).padStart(2, "0")}
                                />
                            ))}
                        </div>

                    </div>
                </section>





            </main>

            <FooterSection />
        </>
    );
};


