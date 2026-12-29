import Link from "next/link";
import { Download, ExternalLink, FileText } from "lucide-react";

import SiteHeader from "@/components/header/SiteHeader";
import FooterSection from "@/components/home/FooterSection";
import McaNavigation from "../mcanavigation/mcanavigation";

import { asset } from "@/lib/asset";
import McaFaq from "../McaFaq";

const BATCH_LIST_PDF = asset(
    "/images/dpt/mca/e-resources/BATCH-LISTS-2024-2026.pdf"
);

export default function EResourcesPage() {
    return (
        <>
            <SiteHeader />

            <main className="min-h-screen bg-[#FAF7F2]">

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
                                E-
                                <span className="block italic text-[#D2B87C]">
                                    Resources
                                </span>
                            </h1>

                            <p className="mt-8 max-w-2xl text-[16px] leading-8 text-white/70 sm:text-[17px]">
                                Access academic resources and essential
                                department documents for MCA students.
                            </p>

                            <div className="mt-10 flex flex-wrap items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/50">
                                <span>Academic Resources</span>
                                <span className="h-1 w-1 rounded-full bg-[#D2B87C]" />
                                <span>Student Information</span>
                                <span className="h-1 w-1 rounded-full bg-[#D2B87C]" />
                                <span>Batch Details</span>
                            </div>
                        </div>
                    </div>

                    <div className="h-px bg-[#D2B87C]/30" />
                </section>

                {/* DEPARTMENT NAVIGATION */}
                <McaNavigation />

                {/* E-RESOURCES CONTENT */}
                <section className="px-6 py-16 sm:px-10 md:py-20 lg:px-16">
                    <div className="mx-auto max-w-[1440px]">

                        <div className="mb-10">
                            <div className="mb-4 flex items-center gap-3">
                                <span className="h-px w-9 bg-[#8F7746]" />
                                <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#8F7746]">
                                    Student Resources
                                </p>
                            </div>

                            <h2 className="font-serif text-3xl tracking-tight text-[#20235A] sm:text-4xl">
                                E-Resources
                            </h2>

                            <p className="mt-4 max-w-2xl text-sm leading-7 text-[#625D56] sm:text-base">
                                Find and access important academic documents
                                and resources provided by the Department of
                                Computer Applications.
                            </p>
                        </div>

                        {/* RESOURCE CARD */}
                        <div className="max-w-3xl border border-[#E4DCCF] bg-white">
                            <div className="flex flex-col gap-6 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">

                                <div className="flex items-start gap-5">
                                    <div className="flex h-14 w-14 shrink-0 items-center justify-center bg-[#20235A] text-[#D2B87C]">
                                        <FileText size={25} strokeWidth={1.5} />
                                    </div>

                                    <div>
                                        <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8F7746]">
                                            Academic Document
                                        </p>

                                        <h3 className="font-serif text-2xl text-[#20235A]">
                                            Batch List
                                        </h3>

                                        <p className="mt-2 text-sm leading-6 text-[#77716A]">
                                            MCA Batch List · 2024–2026
                                        </p>

                                        <span className="mt-3 inline-block border border-[#E4DCCF] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.15em] text-[#8F7746]">
                                            PDF Document
                                        </span>
                                    </div>
                                </div>

                                <div className="flex shrink-0 flex-wrap gap-3">
                                    <a
                                        href={BATCH_LIST_PDF}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center justify-center gap-2 border border-[#20235A] px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.15em] text-[#20235A] transition-colors hover:bg-[#20235A] hover:text-white"
                                    >
                                        View PDF
                                        <ExternalLink size={14} />
                                    </a>

                                    <a
                                        href={BATCH_LIST_PDF}
                                        download="BATCH-LISTS-2024-2026.pdf"
                                        className="inline-flex items-center justify-center gap-2 bg-[#20235A] px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.15em] text-white transition-colors hover:bg-[#8F7746]"
                                    >
                                        Download
                                        <Download size={14} />
                                    </a>
                                </div>
                            </div>

                            <div className="h-px bg-[#D2B87C]/60" />
                        </div>
                    </div>
                </section>

                {/* FAQ */}
                <McaFaq  />

            </main>

            <FooterSection />
        </>
    );
}