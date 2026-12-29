
"use client";

import {
    ArrowDownToLine,
    ArrowUpRight,
    FileText,
    ExternalLink,
} from "lucide-react";

import SiteHeader from "@/components/header/SiteHeader";
import FooterSection from "@/components/home/FooterSection";
import McaNavigation from "../mcanavigation/mcanavigation";
import McaFaq from "../McaFaq";
import { asset } from "@/lib/asset";

const placementPdf = asset(
    "/images/dpt/mca/PLACEMENT+LIST+2025.pdf"
);

export default function PlacementDataPage() {
    return (
        <>
            <SiteHeader />

            <main>
                {/* HERO */}
                <section className="relative overflow-hidden bg-[#20235A]">
                    <div className="mx-auto max-w-[1440px] px-6 py-20 sm:px-10 sm:py-24 lg:px-16 lg:py-28">
                        <div className="max-w-4xl">
                            <div className="mb-8 flex items-center gap-4">
                                <span className="h-px w-12 bg-[#D2B87C]" />

                                <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#D2B87C] sm:text-[11px]">
                                    Department of Computer Applications
                                </span>
                            </div>

                            <h1 className="font-serif text-[46px] leading-[0.97] tracking-[-0.035em] text-white sm:text-[60px] lg:text-[70px] xl:text-[78px]">
                                Placement
                                <span className="block italic text-[#D2B87C]">
                                    Data
                                </span>
                            </h1>

                            <p className="mt-8 max-w-2xl text-[16px] leading-8 text-white/70 sm:text-[17px]">
                                Explore the placement information and
                                placement records of the Department of
                                Computer Applications.
                            </p>

                            <div className="mt-10 flex flex-wrap items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/50">
                                <span>Department of MCA</span>
                                <span className="h-1 w-1 rounded-full bg-[#D2B87C]" />
                                <span>Placement Records</span>
                            </div>
                        </div>
                    </div>

                    <div className="h-px bg-[#D2B87C]/30" />
                </section>

                {/* DEPARTMENT NAVIGATION */}
                <McaNavigation />

                {/* PLACEMENT DATA */}
                <section className="bg-[#FAF7F2] px-6 py-16 sm:px-10 sm:py-20 lg:px-16 lg:py-24">
                    <div className="mx-auto max-w-[1200px]">
                        {/* SECTION HEADING */}
                        <div className="mb-12 max-w-2xl">
                            <div className="mb-5 flex items-center gap-3">
                                <span className="h-px w-9 bg-[#8F7746]" />

                                <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#8F7746]">
                                    Career Opportunities
                                </p>
                            </div>

                            <h2 className="font-serif text-[36px] leading-tight tracking-[-0.025em] text-[#20235A] sm:text-[44px]">
                                Placement{" "}
                                <span className="italic text-[#8F7746]">
                                    Data
                                </span>
                            </h2>

                            <p className="mt-5 text-[14px] leading-7 text-[#656565] sm:text-[15px]">
                                View the placement list for the Department
                                of Computer Applications.
                            </p>
                        </div>

                        {/* PLACEMENT DOCUMENT */}
                        <div className="max-w-3xl border border-[#E6DFD2] bg-white p-6 sm:p-8">
                            <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
                                <div className="flex h-16 w-16 shrink-0 items-center justify-center bg-[#20235A]">
                                    <FileText
                                        size={28}
                                        strokeWidth={1.4}
                                        className="text-[#D2B87C]"
                                    />
                                </div>

                                <div className="min-w-0 flex-1">
                                    <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#8F7746]">
                                        Placement Records
                                    </p>

                                    <h3 className="font-serif text-[23px] leading-snug text-[#20235A] sm:text-[27px]">
                                        Placement List 2025
                                    </h3>

                                    <p className="mt-2 text-[12px] text-[#777]">
                                        PDF Document
                                    </p>
                                </div>

                                <div className="flex flex-wrap items-center gap-3 sm:shrink-0">
                                    <a
                                        href={placementPdf}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center justify-center gap-2 border border-[#20235A] px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#20235A] transition-colors hover:bg-[#20235A] hover:text-white"
                                    >
                                        View PDF
                                        <ExternalLink size={14} />
                                    </a>

                                    <a
                                        href={placementPdf}
                                        download="PLACEMENT LIST 2025.pdf"
                                        className="inline-flex items-center justify-center gap-2 bg-[#20235A] px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#8F7746]"
                                    >
                                        Download
                                        <ArrowDownToLine size={14} />
                                    </a>
                                </div>
                            </div>

                            <div className="mt-6 border-t border-[#EAE5DC] pt-5">
                                <a
                                    href={placementPdf}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.15em] text-[#8F7746] transition-colors hover:text-[#20235A]"
                                >
                                    Open placement document
                                    <ArrowUpRight
                                        size={14}
                                        className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                                    />
                                </a>
                            </div>
                        </div>
                    </div>
                </section>

                {/* FAQ */}
                <McaFaq />
            </main>

            <FooterSection />
        </>
    );
}
