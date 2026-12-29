
"use client";

import { useEffect, useState } from "react";
import {
    X,
    FileText,
    ExternalLink,
    Download,
    ChevronRight,
} from "lucide-react";

import SiteHeader from "@/components/header/SiteHeader";
import FooterSection from "@/components/home/FooterSection";
import McaNavigation from "../mcanavigation/mcanavigation";
import McaFaq from "../McaFaq";
import { asset } from "@/lib/asset";

const SYLLABUS_PATH =
    "/images/dpt/mca/syllabus/syllabus-handbook/";

const syllabusDocuments = [
    {
        title: "APJAKTU MCA Regulations 2016",
        file: "APJAKTUMCARegulations+2016.pdf",
    },
    {
        title: "Batch Lists 2024–2026",
        file: "BATCH-LISTS-2024-2026.pdf",
    },
    {
        title: "MCA Curriculum 2020",
        file: "MCA Curriculum 2020.pdf",
    },
    {
        title: "MCA Ordinance 2020",
        file: "MCA Ordinance 2020.pdf",
    },
    {
        title: "MCA Regulations 2020",
        file: "MCA Regulations 2020.pdf",
    },
    {
        title: "MCA Syllabus 2020",
        file: "MCA Syllabus2020.pdf",
    },
    {
        title: "MCA Syllabus 2016",
        file: "MCASyllabus 2016.pdf",
    },
    {
        title: "APJAKTU MCA Curriculum 2016",
        file: "APJAKTUMCACurriculum 2016.pdf",
    },
    {
        title: "APJAKTU MCA Ordinance",
        file: "APJAKTUMCAOrdinance.pdf",
    },
];

export default function SyllabusPage() {
    const [showHandbook, setShowHandbook] = useState(false);
    const [activePdf, setActivePdf] = useState<number | null>(null);

    const selectedDocument =
        activePdf !== null ? syllabusDocuments[activePdf] : null;

    const selectedPdfUrl = selectedDocument
        ? asset(`${SYLLABUS_PATH}${selectedDocument.file}`)
        : "";

    useEffect(() => {
        if (!showHandbook) {
            setActivePdf(null);
            return;
        }

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                setShowHandbook(false);
            }
        };

        const previousOverflow = document.body.style.overflow;

        document.addEventListener("keydown", handleKeyDown);
        document.body.style.overflow = "hidden";

        return () => {
            document.removeEventListener("keydown", handleKeyDown);
            document.body.style.overflow = previousOverflow;
        };
    }, [showHandbook]);

    // MOBILE: DOWNLOAD PDF
    // DESKTOP/TABLET: SHOW PDF PREVIEW
    const handleDocumentSelect = (index: number) => {
        const document = syllabusDocuments[index];

        const isMobile = window.matchMedia(
            "(max-width: 767px)"
        ).matches;

        const pdfUrl = asset(
            `${SYLLABUS_PATH}${document.file}`
        );

        if (isMobile) {
            const link = window.document.createElement("a");

            link.href = pdfUrl;
            link.download = document.file;
            link.rel = "noopener noreferrer";

            window.document.body.appendChild(link);
            link.click();
            window.document.body.removeChild(link);

            return;
        }

        setActivePdf(index);
    };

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
                                Academic
                                <span className="block italic text-[#D2B87C]">
                                    Syllabus
                                </span>
                            </h1>

                            <p className="mt-8 max-w-2xl text-[16px] leading-8 text-white/70 sm:text-[17px]">
                                Explore the academic calendar and syllabus
                                handbooks of the Master of Computer
                                Applications programme at NCERC.
                            </p>

                            <div className="mt-10 flex flex-wrap items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/50">
                                <span>Academic Planning</span>
                                <span className="h-1 w-1 rounded-full bg-[#D2B87C]" />
                                <span>Curriculum</span>
                                <span className="h-1 w-1 rounded-full bg-[#D2B87C]" />
                                <span>Learning Resources</span>
                            </div>
                        </div>
                    </div>

                    <div className="h-px bg-[#D2B87C]/30" />
                </section>

                {/* MCA NAVIGATION */}
                <McaNavigation />

                {/* SYLLABUS CONTENT */}
                <section className="px-6 py-16 sm:px-10 md:py-20 lg:px-16">
                    <div className="mx-auto max-w-[1440px]">

                        <div className="mb-10">
                            <div className="mb-4 flex items-center gap-3">
                                <span className="h-px w-9 bg-[#8F7746]" />

                                <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#8F7746]">
                                    Academic Information
                                </p>
                            </div>

                            <h2 className="font-serif text-3xl tracking-tight text-[#20235A] sm:text-4xl">
                                Syllabus & Academic Resources
                            </h2>

                            <p className="mt-4 max-w-2xl text-sm leading-7 text-[#625D56] sm:text-base">
                                Access important academic information,
                                curriculum documents and syllabus handbooks
                                for MCA students.
                            </p>
                        </div>

                        <div className="grid max-w-5xl grid-cols-1 gap-5 md:grid-cols-2">

                            {/* ACADEMIC CALENDAR - NON CLICKABLE */}
                            <div className="flex min-h-[190px] flex-col justify-between border border-[#E4DCCF] bg-white p-7 sm:p-8">
                                <div>
                                    <div className="mb-6 flex h-12 w-12 items-center justify-center bg-[#F5F1E9] text-[#8F7746]">
                                        <FileText
                                            size={23}
                                            strokeWidth={1.5}
                                        />
                                    </div>

                                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8F7746]">
                                        Academic Planning
                                    </p>

                                    <h3 className="mt-2 font-serif text-2xl text-[#20235A]">
                                        Academic Calendar
                                    </h3>
                                </div>

                                <div className="mt-6 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.15em] text-[#A49B8D]">
                                    <span className="h-px w-7 bg-[#D2B87C]" />
                                    Information
                                </div>
                            </div>

                            {/* SYLLABUS HANDBOOK */}
                            <button
                                type="button"
                                onClick={() => setShowHandbook(true)}
                                className="group flex min-h-[190px] flex-col justify-between border border-[#E4DCCF] bg-white p-7 text-left transition-all duration-300 hover:border-[#20235A] hover:shadow-[0_12px_35px_rgba(32,35,90,0.08)] sm:p-8"
                            >
                                <div>
                                    <div className="mb-6 flex h-12 w-12 items-center justify-center bg-[#20235A] text-[#D2B87C] transition-colors group-hover:bg-[#8F7746] group-hover:text-white">
                                        <FileText
                                            size={23}
                                            strokeWidth={1.5}
                                        />
                                    </div>

                                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8F7746]">
                                        Curriculum & Regulations
                                    </p>

                                    <h3 className="mt-2 font-serif text-2xl text-[#20235A]">
                                        Syllabus Hand Book
                                    </h3>
                                </div>

                                <div className="mt-6 flex items-center justify-between gap-3">
                                    <span className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.15em] text-[#20235A]">
                                        Explore Documents
                                        <ChevronRight
                                            size={15}
                                            className="transition-transform group-hover:translate-x-1"
                                        />
                                    </span>

                                    <span className="shrink-0 text-[10px] font-semibold uppercase tracking-[0.15em] text-[#8F7746]">
                                        09 PDFs
                                    </span>
                                </div>
                            </button>
                        </div>
                    </div>
                </section>

                {/* SYLLABUS HANDBOOK MODAL */}
                {showHandbook && (
                    <div
                        className="fixed inset-0 z-[100] flex items-center justify-center bg-[#101629]/80 p-0 backdrop-blur-sm sm:p-4"
                        onClick={() => setShowHandbook(false)}
                    >
                        <div
                            className="relative flex h-[100dvh] w-full max-w-6xl flex-col overflow-hidden bg-[#FAF7F2] shadow-2xl sm:h-[92dvh] sm:max-h-[900px] sm:rounded-sm"
                            onClick={(event) => event.stopPropagation()}
                        >
                            {/* MODAL HEADER */}
                            <div className="flex shrink-0 items-center justify-between gap-3 border-b border-[#E4DCCF] bg-white px-4 py-3 sm:px-7 sm:py-4">
                                <div className="min-w-0">
                                    <p className="text-[8px] font-semibold uppercase tracking-[0.18em] text-[#8F7746] sm:text-[9px] sm:tracking-[0.22em]">
                                        Department of Computer Applications
                                    </p>

                                    <h2 className="mt-1 font-serif text-lg text-[#20235A] sm:text-2xl">
                                        Syllabus Hand Book
                                    </h2>
                                </div>

                                <button
                                    type="button"
                                    onClick={() => setShowHandbook(false)}
                                    aria-label="Close syllabus handbook"
                                    className="flex h-9 w-9 shrink-0 items-center justify-center border border-[#E4DCCF] text-[#20235A] transition-colors hover:bg-[#20235A] hover:text-white sm:h-10 sm:w-10"
                                >
                                    <X size={19} />
                                </button>
                            </div>

                            {/* MODAL BODY */}
                            <div className="flex min-h-0 flex-1 flex-col md:flex-row">

                                {/* DOCUMENT LIST */}
                                <aside className="flex min-h-0 w-full flex-1 flex-col overflow-hidden border-b border-[#E4DCCF] bg-white md:w-[310px] md:flex-none md:border-b-0 md:border-r lg:w-[340px]">

                                    <div className="shrink-0 border-b border-[#E4DCCF] px-4 py-3 sm:px-5 sm:py-4">
                                        <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-[#8F7746]">
                                            Available Documents
                                        </p>

                                        <p className="mt-1 text-[11px] text-[#77716A] md:hidden">
                                            Tap a document to download
                                        </p>

                                        <p className="mt-1 hidden text-[11px] text-[#77716A] md:block">
                                            Select a document to preview
                                        </p>
                                    </div>

                                    <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-2 sm:p-3">
                                        <div className="grid grid-cols-1 gap-1 sm:grid-cols-2 md:grid-cols-1">
                                            {syllabusDocuments.map(
                                                (document, index) => (
                                                    <button
                                                        key={document.file}
                                                        type="button"
                                                        onClick={() =>
                                                            handleDocumentSelect(index)
                                                        }
                                                        className={`flex min-w-0 items-center gap-3 p-3 text-left transition-colors ${activePdf === index
                                                                ? "bg-[#20235A] text-white"
                                                                : "text-[#20235A] hover:bg-[#F5F1E9]"
                                                            }`}
                                                    >
                                                        <FileText
                                                            size={19}
                                                            className={`shrink-0 ${activePdf === index
                                                                    ? "text-[#D2B87C]"
                                                                    : "text-[#8F7746]"
                                                                }`}
                                                        />

                                                        <span className="min-w-0 flex-1">
                                                            <span className="block break-words text-[11px] font-semibold leading-5 sm:text-xs">
                                                                {document.title}
                                                            </span>

                                                            <span
                                                                className={`mt-1 block text-[8px] uppercase tracking-[0.12em] ${activePdf === index
                                                                        ? "text-white/55"
                                                                        : "text-[#A49B8D]"
                                                                    }`}
                                                            >
                                                                PDF Document
                                                            </span>
                                                        </span>

                                                        {/* MOBILE DOWNLOAD ICON */}
                                                        <Download
                                                            size={15}
                                                            className="shrink-0 text-[#8F7746] md:hidden"
                                                        />
                                                    </button>
                                                )
                                            )}
                                        </div>
                                    </div>
                                </aside>

                                {/* PDF PREVIEW - DESKTOP AND TABLET ONLY */}
                                <div className="hidden min-h-0 min-w-0 flex-1 flex-col bg-[#EAE7E0] md:flex">
                                    {selectedDocument ? (
                                        <>
                                            <div className="flex shrink-0 items-center justify-between gap-3 border-b border-[#D8D1C5] bg-white px-3 py-3 sm:px-6">
                                                <div className="min-w-0 flex-1">
                                                    <h3 className="truncate text-xs font-semibold text-[#20235A] sm:text-sm">
                                                        {selectedDocument.title}
                                                    </h3>

                                                    <p className="mt-1 text-[9px] text-[#8F887F]">
                                                        PDF Document
                                                    </p>
                                                </div>

                                                <div className="flex shrink-0 gap-2">
                                                    <a
                                                        href={selectedPdfUrl}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        aria-label="Open PDF in new tab"
                                                        className="flex h-9 w-9 items-center justify-center border border-[#E4DCCF] text-[#20235A] transition-colors hover:bg-[#20235A] hover:text-white"
                                                    >
                                                        <ExternalLink size={15} />
                                                    </a>

                                                    <a
                                                        href={selectedPdfUrl}
                                                        download={selectedDocument.file}
                                                        aria-label="Download PDF"
                                                        className="flex h-9 w-9 items-center justify-center bg-[#20235A] text-white transition-colors hover:bg-[#8F7746]"
                                                    >
                                                        <Download size={15} />
                                                    </a>
                                                </div>
                                            </div>

                                            <div className="min-h-0 flex-1 p-1.5 sm:p-3 md:p-4">
                                                <iframe
                                                    key={selectedPdfUrl}
                                                    src={selectedPdfUrl}
                                                    title={selectedDocument.title}
                                                    className="block h-full w-full border border-[#D8D1C5] bg-white"
                                                />
                                            </div>
                                        </>
                                    ) : (
                                        <div className="flex min-h-0 flex-1 flex-col items-center justify-center px-5 py-8 text-center">
                                            <div className="mb-4 flex h-14 w-14 items-center justify-center bg-white text-[#8F7746] sm:h-16 sm:w-16">
                                                <FileText
                                                    size={28}
                                                    strokeWidth={1.3}
                                                />
                                            </div>

                                            <h3 className="font-serif text-xl text-[#20235A] sm:text-2xl">
                                                Select a Document
                                            </h3>

                                            <p className="mt-3 max-w-sm text-xs leading-6 text-[#77716A] sm:text-sm">
                                                Choose a syllabus or academic
                                                regulation document from the
                                                list to preview it here.
                                            </p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* FAQ */}
                <McaFaq />

            </main>

            <FooterSection />
        </>
    );
}
