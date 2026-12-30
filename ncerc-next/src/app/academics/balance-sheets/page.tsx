
import type { Metadata } from "next";
import Link from "next/link";
import {
    ArrowDownToLine,
    ArrowRight,
    ArrowUpRight,
    FileText,
    ShieldCheck,
} from "lucide-react";

import { asset } from "@/lib/asset";
import SiteHeader from "@/components/header/SiteHeader";
import FooterSection from "@/components/home/FooterSection";

export const metadata: Metadata = {
    title: "Balance Sheets | NCERC",
    description:
        "Access and download the official annual balance sheets of Nehru College of Engineering and Research Centre from 2020-21 to 2024-25.",
    keywords: [
        "NCERC balance sheets",
        "NCERC annual financial statements",
        "NCERC balance sheet 2024-25",
        "NCERC balance sheet 2023-24",
        "Nehru College of Engineering and Research Centre",
    ],
    alternates: {
        canonical: "/academics/balance-sheets",
    },
    openGraph: {
        title: "Balance Sheets | NCERC",
        description:
            "View and download the annual financial balance sheets of NCERC.",
        url: "/academics/balance-sheets",
        type: "website",
    },
    robots: {
        index: true,
        follow: true,
    },
};

// =====================================================
// BALANCE SHEET DOCUMENTS
// =====================================================

const balanceSheets = [
    {
        id: "01",
        year: "2024–2025",
        title: "Balance Sheet 2024 - 2025",
        filename: "NCERC Balancesheet 2024-25.pdf",
        href: asset(
            "/documents/downloads/balance-sheet/NCERC Balancesheet 2024-25.pdf"
        ),
        latest: true,
    },
    {
        id: "02",
        year: "2023–2024",
        title: "Balance Sheet 2023 - 2024",
        filename: "NCERC Balance Sheet - 2023-24.pdf",
        href: asset(
            "/documents/downloads/balance-sheet/NCERC Balance Sheet - 2023-24.pdf"
        ),
        latest: false,
    },
    {
        id: "03",
        year: "2022–2023",
        title: "Balance Sheet 2022 - 2023",
        filename: "NCERC Balance Sheet - 2022-23.pdf",
        href: asset(
            "/documents/downloads/balance-sheet/NCERC Balance Sheet - 2022-23.pdf"
        ),
        latest: false,
    },
    {
        id: "04",
        year: "2021–2022",
        title: "Balance Sheet 2021 - 2022",
        filename: "NCERC Balance Sheet - 2021-22.pdf",
        href: asset(
            "/documents/downloads/balance-sheet/NCERC Balance Sheet - 2021-22.pdf"
        ),
        latest: false,
    },
    {
        id: "05",
        year: "2020–2021",
        title: "Balance Sheet 2020 - 2021",
        filename: "NCERC - Balancesheet 2020-21.pdf",
        href: asset(
            "/documents/downloads/balance-sheet/NCERC - Balancesheet 2020-21.pdf"
        ),
        latest: false,
    },
];

export default function BalanceSheetsPage() {
    return (
        <>
            <SiteHeader />

            <main className="min-h-screen bg-[#FAF7F2]">

                {/* HERO */}
                <section className="relative isolate overflow-hidden bg-[#20235A]">

                    <div className="absolute inset-0 -z-10 overflow-hidden">

                        <div className="absolute inset-0 bg-gradient-to-br from-[#20235A]/95 via-[#20235A]/90 to-[#15183f]/95" />

                        <div className="absolute -right-32 -top-40 h-[500px] w-[500px] rounded-full border border-[#D2B87C]/15" />

                        <div className="absolute -right-20 -top-28 h-[350px] w-[350px] rounded-full border border-[#D2B87C]/10" />

                        <div className="absolute -bottom-48 -left-32 h-[450px] w-[450px] rounded-full bg-white/[0.03] blur-3xl" />

                        <div
                            className="absolute bottom-0 right-0 hidden h-72 w-72 opacity-[0.12] lg:block"
                            style={{
                                backgroundImage:
                                    "radial-gradient(#D2B87C 1px, transparent 1px)",
                                backgroundSize: "18px 18px",
                            }}
                        />
                    </div>

                    <div className="relative mx-auto max-w-[1280px] px-6 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-20">

                        <div className="grid items-end gap-12 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-16">

                            {/* LEFT CONTENT */}
                            <div>

                                <div className="mb-7 flex items-center gap-4">
                                    <span className="h-px w-12 bg-[#D2B87C]" />

                                    <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#D2B87C] sm:text-xs">
                                        Financial Information
                                    </span>
                                </div>

                                <h1 className="max-w-4xl font-display text-[44px] leading-[1.05] tracking-tight text-white sm:text-[56px] lg:text-[66px]">
                                    Balance

                                    <span className="block text-[#D2B87C]">
                                        Sheets.
                                    </span>
                                </h1>

                                <p className="mt-7 max-w-2xl text-sm leading-7 text-white/65 sm:text-base sm:leading-8">
                                    Access the annual balance sheet documents
                                    of Nehru College of Engineering and
                                    Research Centre. Select the relevant
                                    financial year to view the official
                                    document.
                                </p>

                                <div className="mt-9 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:gap-4">

                                    <Link
                                        href="#balance-sheets"
                                        className="group inline-flex w-full items-center justify-center gap-3 rounded-full bg-[#D2B87C] px-6 py-3.5 text-sm font-semibold text-[#20235A] transition hover:bg-[#C4A96F] sm:w-fit"
                                    >
                                        View Balance Sheets

                                        <ArrowDownToLine
                                            size={17}
                                            className="transition-transform group-hover:translate-y-0.5"
                                        />
                                    </Link>

                                </div>

                            </div>

                            {/* RIGHT EDITORIAL STATEMENT */}
                            <div className="max-w-sm border-l-2 border-[#D2B87C] py-2 pl-6 lg:mb-2">

                                <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#D2B87C] sm:text-xs">
                                    Official Financial Records
                                </p>

                                <h2 className="mt-5 font-display text-[28px] leading-tight text-white sm:text-[32px]">
                                    Financial records,
                                    <span className="block italic text-[#D2B87C]">
                                        year by year.
                                    </span>
                                </h2>

                                <p className="mt-5 text-sm leading-7 text-white/50">
                                    Access the available annual balance
                                    sheet documents through the NCERC
                                    financial records centre.
                                </p>

                                <div className="mt-7 grid grid-cols-2 gap-6 border-t border-white/10 pt-6">

                                    <div>
                                        <p className="font-display text-3xl text-white">
                                            {balanceSheets.length}
                                        </p>

                                        <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/40">
                                            Available Documents
                                        </p>
                                    </div>

                                    <div>
                                        <p className="font-display text-3xl text-white">
                                            2020–25
                                        </p>

                                        <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/40">
                                            Financial Years
                                        </p>
                                    </div>

                                </div>

                                <p className="mt-6 text-[10px] font-semibold uppercase tracking-[0.22em] text-white/40">
                                    Transparency • Records • Accountability
                                </p>

                            </div>

                        </div>

                    </div>
                </section>


                {/* INTRODUCTION */}
                <section className="bg-[#FAF7F2] px-6 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">

                    <div className="mx-auto grid max-w-[1280px] gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-end lg:gap-16">

                        <div>

                            <div className="mb-5 flex items-center gap-3">
                                <span className="h-px w-10 bg-[#A88A4E]" />

                                <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#A88A4E]">
                                    Financial Documents
                                </p>
                            </div>

                            <h2 className="font-display text-3xl leading-tight tracking-tight text-[#20235A] sm:text-4xl lg:text-[42px]">
                                Institutional
                                <span className="block text-[#A88A4E]">
                                    Financial Records.
                                </span>
                            </h2>

                        </div>

                        <div className="max-w-2xl lg:ml-auto">

                            <p className="text-base leading-8 text-[#33313A] sm:text-lg">
                                Explore the annual balance sheets of NCERC
                                across different financial years.
                            </p>

                            <p className="mt-4 text-sm leading-7 text-[#77747A] sm:text-base">
                                Each document is provided as a PDF for easy
                                access. Select a financial year below to open
                                its corresponding balance sheet in a new tab.
                            </p>

                        </div>

                    </div>

                </section>


                {/* BALANCE SHEET DOCUMENTS */}
                <section
                    id="balance-sheets"
                    className="bg-white py-16 sm:py-20 lg:py-24"
                >

                    <div className="mx-auto max-w-[1280px] px-6 sm:px-8 lg:px-12">

                        {/* SECTION HEADING */}
                        <div className="mb-12 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">

                            <div>

                                <div className="mb-4 flex items-center gap-3">
                                    <span className="h-px w-9 bg-[#A88A4E]" />

                                    <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#A88A4E]">
                                        Annual Financial Statements
                                    </p>
                                </div>

                                <h2 className="font-display text-3xl leading-tight tracking-tight text-[#20235A] sm:text-4xl lg:text-[42px]">
                                    Balance Sheet
                                    <span className="text-[#A88A4E]">
                                        {" "}Documents.
                                    </span>
                                </h2>

                                <p className="mt-4 max-w-2xl text-sm leading-7 text-[#77747A] sm:text-base">
                                    Select a financial year to access the
                                    corresponding official balance sheet.
                                </p>

                            </div>

                            <div className="flex items-center gap-3 border-l-2 border-[#D2B87C] py-1 pl-4">

                                <FileText
                                    size={22}
                                    className="text-[#A88A4E]"
                                />

                                <div>
                                    <p className="text-sm font-semibold text-[#20235A]">
                                        {balanceSheets.length} Documents
                                    </p>

                                    <p className="mt-1 text-[10px] uppercase tracking-[0.16em] text-[#99939A]">
                                        Available Records
                                    </p>
                                </div>

                            </div>

                        </div>


                        {/* DOCUMENT CARDS */}
                        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">

                            {balanceSheets.map((sheet) => (

                                <article
                                    key={sheet.id}
                                    className="group relative flex flex-col overflow-hidden border border-[#E9E2D7] bg-[#FAF7F2] transition-all duration-300 hover:-translate-y-1 hover:border-[#D2B87C] hover:shadow-[0_18px_45px_rgba(32,35,90,0.08)]"
                                >

                                    {/* Top accent */}
                                    <div className="h-[3px] w-full bg-[#D2B87C] transition-all duration-300 group-hover:h-1" />

                                    <div className="flex flex-1 flex-col p-6 sm:p-7">

                                        {/* Card header */}
                                        <div className="flex items-center justify-between">

                                            <div className="flex h-12 w-12 items-center justify-center bg-[#20235A] text-[#D2B87C] transition-colors duration-300 group-hover:bg-[#D2B87C] group-hover:text-[#20235A]">
                                                <FileText size={22} />
                                            </div>

                                            {sheet.latest ? (

                                                <span className="border border-[#D2B87C]/50 bg-[#D2B87C]/15 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.18em] text-[#8F7746]">
                                                    Latest
                                                </span>

                                            ) : (

                                                <span className="font-display text-3xl text-[#D2B87C]/60">
                                                    {sheet.id}
                                                </span>

                                            )}

                                        </div>

                                        {/* Card content */}
                                        <div className="mt-8 flex-1">

                                            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#A88A4E]">
                                                Financial Year
                                            </p>

                                            <h3 className="mt-3 font-display text-3xl leading-tight text-[#20235A]">
                                                {sheet.year}
                                            </h3>

                                            <p className="mt-3 text-sm leading-7 text-[#77747A]">
                                                {sheet.title}
                                            </p>

                                        </div>

                                        {/* Document link */}
                                        <div className="mt-8 border-t border-[#E9E2D7] pt-5">

                                            <Link
                                                href={sheet.href}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="group/link inline-flex w-full items-center justify-between gap-3 bg-[#20235A] px-5 py-3.5 text-sm font-semibold text-white transition-colors duration-300 hover:bg-[#303477] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D2B87C] focus-visible:ring-offset-2"
                                            >

                                                <span className="inline-flex items-center gap-2">
                                                    <ArrowDownToLine
                                                        size={16}
                                                        className="text-[#D2B87C]"
                                                    />

                                                    View Balance Sheet
                                                </span>

                                                <ArrowUpRight
                                                    size={17}
                                                    className="text-[#D2B87C] transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                                                />

                                            </Link>

                                        </div>

                                    </div>

                                </article>

                            ))}

                        </div>

                    </div>

                </section>


                {/* INFORMATION PANEL */}
                <section className="bg-[#FAF7F2] px-6 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">

                    <div className="mx-auto max-w-[1280px]">

                        <div className="relative overflow-hidden bg-[#20235A] px-7 py-9 sm:px-10 sm:py-11 lg:px-12 lg:py-12">

                            {/* Decorative background */}
                            <div className="absolute -right-32 -top-40 h-[420px] w-[420px] rounded-full border border-[#D2B87C]/15" />

                            <div className="absolute -right-20 -top-28 h-[300px] w-[300px] rounded-full border border-[#D2B87C]/10" />

                            <div className="absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-white/[0.03] blur-3xl" />

                            <div className="relative flex flex-col gap-7 sm:flex-row sm:items-center">

                                <div className="flex h-14 w-14 shrink-0 items-center justify-center bg-[#D2B87C]/10 text-[#D2B87C]">
                                    <ShieldCheck size={26} />
                                </div>

                                <div className="max-w-3xl">

                                    <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#D2B87C]">
                                        Official Institutional Records
                                    </p>

                                    <h3 className="mt-3 font-display text-2xl leading-tight text-white sm:text-3xl">
                                        Access the available financial
                                        statements of NCERC.
                                    </h3>

                                    <p className="mt-3 text-sm leading-7 text-white/55">
                                        The documents listed on this page
                                        provide access to the annual balance
                                        sheets published for the respective
                                        financial years.
                                    </p>

                                </div>

                            </div>

                        </div>

                    </div>

                </section>

            </main>

            <FooterSection />
        </>
    );
}
