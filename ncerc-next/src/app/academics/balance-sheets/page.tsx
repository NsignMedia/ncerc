
import type { Metadata } from "next";
import Link from "next/link";
import {
    ArrowDownToLine,
    ArrowUpRight,
    BarChart3,
    FileText,
    Landmark,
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

            <main className="min-h-screen overflow-hidden bg-[#FAF7F2] text-[#1E1917]">
                {/* =================================================
                    HERO
                ================================================= */}

                <section className="relative overflow-hidden bg-[#20235A] text-white">
                    <div className="absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full border border-[#D2B87C]/10" />
                    <div className="absolute -right-20 -top-20 h-[360px] w-[360px] rounded-full border border-[#D2B87C]/10" />
                    <div className="absolute bottom-0 left-0 h-96 w-96 rounded-full bg-[#D2B87C]/5 blur-3xl" />
                    <div className="absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#D2B87C]/5 blur-3xl" />

                    <div className="relative mx-auto max-w-7xl px-6 pb-20 pt-24 sm:px-8 lg:px-12 lg:pb-24 lg:pt-32">
                        <div className="grid gap-14 lg:grid-cols-[1fr_0.75fr] lg:items-end">
                            <div>
                                <div className="flex items-center gap-3">
                                    <span className="h-px w-12 bg-[#D2B87C]" />

                                    <span className="text-xs font-semibold uppercase tracking-[0.28em] text-[#D2B87C]">
                                        Financial Information
                                    </span>
                                </div>

                                <h1 className="mt-7 max-w-4xl font-serif text-5xl leading-[1] tracking-tight sm:text-6xl lg:text-8xl">
                                    Balance
                                    <span className="block text-[#D2B87C]">
                                        Sheets.
                                    </span>
                                </h1>

                                <p className="mt-8 max-w-2xl text-base leading-8 text-white/70 sm:text-lg">
                                    Access the annual balance sheet documents
                                    of Nehru College of Engineering and
                                    Research Centre. Select the relevant
                                    financial year to view the official
                                    document.
                                </p>

                                <div className="mt-10 flex flex-wrap gap-3">
                                    <Link
                                        href="#balance-sheets"
                                        className="inline-flex items-center gap-3 rounded-full bg-[#D2B87C] px-6 py-3.5 text-sm font-semibold text-[#20235A] transition hover:bg-[#C4A96F]"
                                    >
                                        View Balance Sheets
                                        <ArrowDownToLine size={17} />
                                    </Link>
                                </div>
                            </div>

                            {/* Hero Information Panel */}

                            <div>
                                <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04] p-7 backdrop-blur-sm sm:p-9">
                                    <div className="absolute -right-20 -top-20 h-48 w-48 rounded-full bg-[#D2B87C]/5 blur-3xl" />

                                    <div className="relative">
                                        <div className="flex items-center justify-between">
                                            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#D2B87C] text-[#20235A]">
                                                <BarChart3 size={25} />
                                            </div>

                                            <span className="rounded-full border border-[#D2B87C]/20 bg-[#D2B87C]/10 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D2B87C]">
                                                Official Records
                                            </span>
                                        </div>

                                        <p className="mt-10 text-xs font-semibold uppercase tracking-[0.2em] text-white/50">
                                            Institutional Financial Records
                                        </p>

                                        <h2 className="mt-3 font-serif text-4xl leading-tight text-white">
                                            Financial records,
                                            <span className="block text-[#D2B87C]">
                                                year by year.
                                            </span>
                                        </h2>

                                        <p className="mt-5 text-sm leading-7 text-white/60">
                                            Access the available annual
                                            balance sheet documents through
                                            the NCERC financial records centre.
                                        </p>

                                        <div className="mt-8 grid grid-cols-2 gap-3">
                                            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                                                <p className="font-serif text-3xl text-white">
                                                    {balanceSheets.length}
                                                </p>

                                                <p className="mt-1 text-xs text-white/50">
                                                    Available Documents
                                                </p>
                                            </div>

                                            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                                                <p className="font-serif text-3xl text-white">
                                                    2020–25
                                                </p>

                                                <p className="mt-1 text-xs text-white/50">
                                                    Financial Years
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* =================================================
                    INTRODUCTION
                ================================================= */}

                <section className="px-6 py-20 sm:px-8 lg:px-12 lg:py-28">
                    <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:items-end">
                        <div>
                            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#8F7746]">
                                Financial Documents
                            </p>

                            <h2 className="mt-4 font-serif text-4xl leading-tight text-[#20235A] sm:text-5xl">
                                Institutional
                                <span className="block text-[#6B6257]">
                                    financial records.
                                </span>
                            </h2>
                        </div>

                        <div className="max-w-2xl lg:ml-auto">
                            <p className="text-xl leading-9 text-[#1E1917]">
                                Explore the annual balance sheets of NCERC
                                across different financial years.
                            </p>

                            <p className="mt-5 text-base leading-8 text-[#6B6257]">
                                Each document is provided as a PDF for easy
                                access. Select a financial year below to open
                                its corresponding balance sheet in a new tab.
                            </p>
                        </div>
                    </div>
                </section>

                {/* =================================================
                    BALANCE SHEET DOCUMENTS
                ================================================= */}

                <section
                    id="balance-sheets"
                    className="bg-white"
                >
                    <div className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-12 lg:py-24">
                        <div className="mb-12 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
                            <div>
                                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#8F7746]">
                                    Annual Financial Statements
                                </p>

                                <h2 className="mt-3 font-serif text-4xl text-[#20235A] sm:text-5xl">
                                    Balance Sheet Documents
                                </h2>

                                <p className="mt-4 max-w-2xl text-sm leading-7 text-[#6B6257] sm:text-base">
                                    Select a financial year to view the
                                    corresponding official balance sheet.
                                </p>
                            </div>

                            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-[#D2B87C]/40 bg-[#FAF7F2] px-4 py-2 text-sm font-medium text-[#20235A]">
                                <FileText className="h-4 w-4 text-[#A88A4E]" />
                                {balanceSheets.length} Documents
                            </div>
                        </div>

                        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                            {balanceSheets.map((sheet) => (
                                <article
                                    key={sheet.id}
                                    className="group relative flex flex-col overflow-hidden rounded-3xl border border-[#E3DED4] bg-[#FAF7F2] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#D2B87C] hover:shadow-xl"
                                >
                                    {sheet.latest && (
                                        <div className="absolute right-0 top-0 rounded-bl-2xl bg-[#D2B87C] px-4 py-2 text-[10px] font-bold uppercase tracking-[0.16em] text-[#20235A]">
                                            Latest
                                        </div>
                                    )}

                                    <div className="flex items-start justify-between">
                                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#20235A] text-[#D2B87C] transition-transform duration-300 group-hover:scale-105">
                                            <FileText className="h-6 w-6" />
                                        </div>

                                        <span className="font-serif text-2xl font-semibold text-[#C8C0B3]">
                                            {sheet.id}
                                        </span>
                                    </div>

                                    <div className="mt-8">
                                        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#A88A4E]">
                                            Financial Year
                                        </p>

                                        <h3 className="mt-2 font-serif text-3xl font-semibold text-[#20235A]">
                                            {sheet.year}
                                        </h3>

                                        <p className="mt-3 text-sm leading-6 text-[#6B6257]">
                                            {sheet.title}
                                        </p>
                                    </div>

                                    <div className="mt-auto pt-8">
                                        <Link
                                            href={sheet.href}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#20235A] px-5 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#303477] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D2B87C] focus-visible:ring-offset-2"
                                        >
                                            <ArrowDownToLine className="h-4 w-4 text-[#D2B87C]" />
                                            View Balance Sheet
                                            <ArrowUpRight className="ml-auto h-4 w-4 text-[#D2B87C]" />
                                        </Link>
                                    </div>
                                </article>
                            ))}
                        </div>
                    </div>
                </section>

                {/* =================================================
                    INFORMATION PANEL
                ================================================= */}

                <section className="bg-[#FAF7F2] px-6 py-20 sm:px-8 lg:px-12 lg:py-24">
                    <div className="mx-auto max-w-7xl">
                        <div className="relative overflow-hidden rounded-[2rem] bg-[#20235A] p-8 text-white sm:p-10 lg:p-12">
                            <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full border border-[#D2B87C]/10" />
                            <div className="absolute bottom-0 left-0 h-48 w-48 rounded-full bg-[#D2B87C]/5 blur-3xl" />

                            <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center">
                                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#D2B87C] text-[#20235A]">
                                    <ShieldCheck className="h-7 w-7" />
                                </div>

                                <div>
                                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D2B87C]">
                                        Official Institutional Records
                                    </p>

                                    <h3 className="mt-3 font-serif text-2xl leading-tight sm:text-3xl">
                                        Access the available financial
                                        statements of NCERC.
                                    </h3>

                                    <p className="mt-3 max-w-3xl text-sm leading-7 text-white/60">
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
