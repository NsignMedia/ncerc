
"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
    ArrowUpRight,
    ChevronRight,
    ChevronLeft,
    GraduationCap,
    X,
} from "lucide-react";

import SiteHeader from "@/components/header/SiteHeader";
import FooterSection from "@/components/home/FooterSection";
import { asset } from "@/lib/asset";

const PLACED_STUDENTS_BASE = asset("/images/placements/placed-students");

const placementBatches = [
    {
        id: "01",
        year: "2025",
        title: "2025 PLACED STUDENTS",
        category: "B.Tech",
        image: `${PLACED_STUDENTS_BASE}/NCERC-BTECH-2025.webp`,
    },
    {
        id: "02",
        year: "2025",
        title: "2025 MBA PLACED STUDENTS",
        category: "MBA",
        image: `${PLACED_STUDENTS_BASE}/ncerc-mba-batch-2025_1.webp`,
    },
    {
        id: "03",
        year: "2024",
        title: "2024 PLACED STUDENTS",
        category: "B.Tech",
        image: `${PLACED_STUDENTS_BASE}/2024-PASSING-OUT.webp`,
    },
    {
        id: "04",
        year: "2023",
        title: "2023 MBA PLACED STUDENTS",
        category: "MBA",
        image: `${PLACED_STUDENTS_BASE}/2023_mba.webp`,
    },
    {
        id: "05",
        year: "2023",
        title: "2023 PLACED STUDENTS",
        category: "B.Tech",
        image: `${PLACED_STUDENTS_BASE}/2023.webp`,
    },
    {
        id: "06",
        year: "2022",
        title: "2022 PLACED STUDENTS",
        category: "B.Tech",
        image: `${PLACED_STUDENTS_BASE}/2022.webp`,
    },
];

export default function PlacedStudentsPage() {
    // Active image lightbox state
    const [activeImageIndex, setActiveImageIndex] = useState<number | null>(null);

    // Open image
    const handleOpenImage = (index: number) => {
        setActiveImageIndex(index);
    };

    // Close image
    const handleCloseImage = () => {
        setActiveImageIndex(null);
    };

    // Navigate to previous image
    const handlePreviousImage = () => {
        setActiveImageIndex((current) =>
            current === null
                ? null
                : (current - 1 + placementBatches.length) % placementBatches.length
        );
    };

    // Navigate to next image
    const handleNextImage = () => {
        setActiveImageIndex((current) =>
            current === null
                ? null
                : (current + 1) % placementBatches.length
        );
    };

    // Keyboard navigation and background scroll locking
    useEffect(() => {
        if (activeImageIndex === null) return;

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                handleCloseImage();
            }

            if (event.key === "ArrowLeft") {
                handlePreviousImage();
            }

            if (event.key === "ArrowRight") {
                handleNextImage();
            }
        };

        window.addEventListener("keydown", handleKeyDown);

        return () => {
            document.body.style.overflow = previousOverflow;
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [activeImageIndex]);

    const activeBatch =
        activeImageIndex !== null
            ? placementBatches[activeImageIndex]
            : null;

    return (
        <>
            <SiteHeader />

            <main className="bg-[#faf7f2] text-[#20235A]">

                {/* =====================================================
                    HERO
                ===================================================== */}

                <section className="relative isolate overflow-hidden border-b border-white/10 bg-[#20235A]">

                    {/* Background gradient */}
                    <div className="absolute inset-0 -z-10 bg-gradient-to-br from-[#20235A]/95 via-[#20235A]/90 to-[#15183f]/95" />

                    {/* Decorative circles */}
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -right-32 -top-32 h-72 w-72 rounded-full border border-[#D2B87C]/15"
                    />

                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full border border-[#D2B87C]/10"
                    />

                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute bottom-0 left-0 h-64 w-64 rounded-full border border-[#D2B87C]/10"
                    />

                    {/* Decorative dots */}
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute right-[12%] top-12 hidden h-32 w-32 opacity-30 lg:block"
                        style={{
                            backgroundImage:
                                "radial-gradient(#D2B87C 1.5px, transparent 1.5px)",
                            backgroundSize: "14px 14px",
                        }}
                    />

                    {/* Hero content */}
                    <div className="relative mx-auto max-w-[1280px] px-6 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-20">

                        {/* Breadcrumb */}
                        <div className="mb-10 flex items-center gap-2 text-xs sm:mb-12">

                            <Link
                                href="/"
                                className="text-white/40 transition-colors hover:text-[#D2B87C]"
                            >
                                Home
                            </Link>

                            <ChevronRight
                                size={13}
                                className="text-white/20"
                            />

                            <span className="text-[#D2B87C]">
                                Placed Students
                            </span>

                        </div>

                        <div className="grid items-end gap-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-16">

                            {/* Main heading */}
                            <div>

                                <div className="flex items-center gap-3">

                                    <span className="h-px w-10 shrink-0 bg-[#D2B87C]" />

                                    <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D2B87C]">
                                        Student Achievements
                                    </span>

                                </div>

                                <h1
                                    id="page-title"
                                    className="m-0 mt-5 max-w-4xl font-display text-[44px] font-semibold leading-[1.03] tracking-[-0.025em] text-white sm:text-[56px] lg:text-[66px]"
                                >
                                    Our Students,
                                    <span className="block text-[#D2B87C]">
                                        Their Success.
                                    </span>
                                </h1>

                                <div
                                    aria-hidden="true"
                                    className="mt-6 h-px w-20 bg-[#D2B87C]"
                                />

                                <p className="m-0 mt-6 max-w-2xl text-base leading-8 text-white/70 sm:text-lg">
                                    Celebrating the achievements of NCERC students who have
                                    successfully progressed into professional careers through
                                    campus placements.
                                </p>

                            </div>

                            {/* Hero statement */}
                            <div className="max-w-sm border-l-2 border-[#D2B87C] py-2 pl-6">

                                <p className="m-0 text-xs font-semibold uppercase tracking-[0.16em] text-[#D2B87C]">
                                    Beyond Graduation
                                </p>

                                <h2 className="m-0 mt-4 font-serif text-[30px] font-normal leading-tight text-white">
                                    Dreams Realised.
                                    <br />

                                    <span className="italic text-[#D2B87C]">
                                        Careers Established.
                                    </span>
                                </h2>

                                <p className="m-0 mt-4 max-w-[260px] text-sm leading-[1.9] text-white/70">
                                    Recognising the talent, determination and accomplishments
                                    of our graduates as they take their next steps into the
                                    professional world.
                                </p>

                            </div>

                        </div>

                    </div>

                </section>

                {/* =====================================================
                    INTRO / STATS
                ===================================================== */}

                <section className="border-b border-[#20235A]/10 bg-white">

                    <div className="mx-auto max-w-[1400px] px-6 py-12 sm:px-10 lg:px-14">

                        <div className="grid gap-8 sm:grid-cols-3">

                            <div className="border-l-2 border-[#D2B87C] pl-5">
                                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#20235A]/40">
                                    Placement Archive
                                </span>

                                <p className="mt-2 font-serif text-3xl">
                                    2022 — 2025
                                </p>
                            </div>

                            <div className="border-l border-[#20235A]/10 pl-5">
                                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#20235A]/40">
                                    Student Batches
                                </span>

                                <p className="mt-2 font-serif text-3xl">
                                    06
                                </p>
                            </div>

                            <div className="border-l border-[#20235A]/10 pl-5">
                                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#20235A]/40">
                                    Academic Streams
                                </span>

                                <p className="mt-2 font-serif text-3xl">
                                    B.Tech & MBA
                                </p>
                            </div>

                        </div>

                    </div>

                </section>

                {/* =====================================================
                    PLACED STUDENTS
                ===================================================== */}

                <section className="mx-auto max-w-[1400px] px-6 py-16 sm:px-10 lg:px-14 lg:py-20">

                    {/* Section Heading */}
                    <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">

                        <div>

                            <div className="mb-3 flex items-center gap-2">

                                <GraduationCap
                                    size={16}
                                    strokeWidth={1.5}
                                    className="text-[#D2B87C]"
                                />

                                <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#20235A]/45">
                                    Placement Archive
                                </span>

                            </div>

                            <h2 className="font-serif text-3xl sm:text-4xl">
                                Placed Students
                            </h2>

                        </div>

                        <p className="max-w-sm text-xs leading-6 text-[#20235A]/45">
                            Explore placement achievements across recent
                            graduating batches at NCERC.
                        </p>

                    </div>

                    {/* Placement Cards */}
                    <div className="grid gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">

                        {placementBatches.map((batch, index) => (

                            <article
                                key={batch.id}
                                className="group"
                            >

                                {/* Clickable Image */}
                                <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-[#20235A]/5">

                                    <button
                                        type="button"
                                        onClick={() => handleOpenImage(index)}
                                        aria-label={`View ${batch.title} in full screen`}
                                        className="absolute inset-0 z-10 h-full w-full cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#D2B87C]"
                                    >
                                        <Image
                                            src={batch.image}
                                            alt={batch.title}
                                            fill
                                            className="object-cover transition-transform duration-700 group-hover:scale-[1.035]"
                                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                        />
                                    </button>

                                    {/* Subtle Overlay */}
                                    <div className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-t from-[#20235A]/35 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                                    {/* Number */}
                                    <span className="pointer-events-none absolute left-4 top-4 z-30 flex h-8 w-8 items-center justify-center rounded-full bg-white/95 font-serif text-xs text-[#20235A] shadow-sm">
                                        {batch.id}
                                    </span>

                                    {/* Year */}
                                    <span className="pointer-events-none absolute right-4 top-4 z-30 rounded-full bg-[#20235A]/85 px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.16em] text-white">
                                        {batch.year}
                                    </span>

                                    {/* Zoom Indicator */}
                                    <span className="pointer-events-none absolute bottom-4 right-4 z-30 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-[#20235A] opacity-0 shadow-md transition-all duration-300 group-hover:opacity-100">
                                        <ArrowUpRight size={16} />
                                    </span>

                                </div>

                                {/* Content */}
                                <div className="pt-4">

                                    <div className="mb-2 flex items-center justify-between">

                                        <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#D2B87C]">
                                            {batch.category}
                                        </span>

                                        <span className="text-[11px] text-[#20235A]/35">
                                            {batch.year}
                                        </span>

                                    </div>

                                    <h3 className="font-serif text-xl leading-snug text-[#20235A] transition-colors duration-300 group-hover:text-[#D2B87C]">
                                        {batch.title}
                                    </h3>

                                    <div className="mt-3 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#20235A]/40 transition-colors duration-300 group-hover:text-[#20235A]">

                                        View batch

                                        <ArrowUpRight
                                            size={12}
                                            className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                                        />

                                    </div>

                                    <div className="mt-4 h-px w-10 bg-[#20235A]/15 transition-all duration-300 group-hover:w-16 group-hover:bg-[#D2B87C]" />

                                </div>

                            </article>

                        ))}

                    </div>

                </section>





            </main>

            {/* =====================================================
                FULL-SCREEN IMAGE LIGHTBOX
            ===================================================== */}

            {activeBatch && activeImageIndex !== null && (

                <div
                    role="dialog"
                    aria-modal="true"
                    aria-label={`${activeBatch.title} full-screen image`}
                    className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/95 p-4 backdrop-blur-sm sm:p-8"
                    onClick={handleCloseImage}
                >

                    {/* Close Button */}
                    <button
                        type="button"
                        onClick={(event) => {
                            event.stopPropagation();
                            handleCloseImage();
                        }}
                        aria-label="Close image"
                        className="absolute right-4 top-4 z-[10010] flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-all duration-300 hover:rotate-90 hover:border-[#D2B87C] hover:bg-[#D2B87C] hover:text-[#20235A] sm:right-8 sm:top-8"
                    >
                        <X size={22} />
                    </button>

                    {/* Previous Button */}
                    <button
                        type="button"
                        onClick={(event) => {
                            event.stopPropagation();
                            handlePreviousImage();
                        }}
                        aria-label="Previous image"
                        className="absolute left-3 top-1/2 z-[10010] flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-all duration-300 hover:border-[#D2B87C] hover:bg-[#D2B87C] hover:text-[#20235A] sm:left-6 sm:h-12 sm:w-12"
                    >
                        <ChevronLeft size={25} />
                    </button>

                    {/* Image Container */}
                    <div
                        className="relative flex h-full max-h-[85vh] w-full max-w-[1400px] flex-col items-center justify-center"
                        onClick={(event) => event.stopPropagation()}
                    >

                        <div className="relative h-full max-h-[75vh] w-full">

                            <Image
                                src={activeBatch.image}
                                alt={activeBatch.title}
                                fill
                                priority
                                sizes="100vw"
                                className="object-contain"
                            />

                        </div>

                        {/* Image Information */}
                        <div className="mt-5 text-center">

                            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D2B87C]">
                                {activeBatch.category} · {activeBatch.year}
                            </p>

                            <h3 className="mt-2 font-serif text-lg text-white sm:text-xl">
                                {activeBatch.title}
                            </h3>

                            <p className="mt-2 text-[10px] tracking-[0.15em] text-white/40">
                                {String(activeImageIndex + 1).padStart(2, "0")} / {String(placementBatches.length).padStart(2, "0")}
                            </p>

                        </div>

                    </div>

                    {/* Next Button */}
                    <button
                        type="button"
                        onClick={(event) => {
                            event.stopPropagation();
                            handleNextImage();
                        }}
                        aria-label="Next image"
                        className="absolute right-3 top-1/2 z-[10010] flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-all duration-300 hover:border-[#D2B87C] hover:bg-[#D2B87C] hover:text-[#20235A] sm:right-6 sm:h-12 sm:w-12"
                    >
                        <ChevronRight size={25} />
                    </button>

                </div>

            )}

            <FooterSection />
        </>
    );
};


