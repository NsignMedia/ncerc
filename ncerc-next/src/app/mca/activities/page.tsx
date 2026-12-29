
"use client";

import React, { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import SiteHeader from "@/components/header/SiteHeader";
import FooterSection from "@/components/home/FooterSection";
import McaNavigation from "../mcanavigation/mcanavigation";
import { asset } from "@/lib/asset";
import {
    ArrowLeft,
    ArrowRight,
    ArrowUpRight,
    Images,
    X,
} from "lucide-react";
import McaFaq from "../McaFaq";

const ACTIVITY_IMAGE_PATH = "/images/dpt/mca/activity/";

const activities = [
    {
        image: "1 (6).webp",
        title: "Department Activity",
        alt: "MCA department activity at NCERC",
    },
    {
        image: "MCA-environmentday.webp",
        title: "Environment Day",
        alt: "MCA Environment Day celebration",
    },
    {
        image: "MCA-farewell20200.webp",
        title: "Farewell Celebration",
        alt: "MCA farewell celebration",
    },
    {
        image: "MCA-freshers-day.webp",
        title: "Freshers' Day",
        alt: "MCA Freshers Day celebration",
    },
    {
        image: "MCA-INDUCTION.webp",
        title: "Induction Programme",
        alt: "MCA induction programme",
    },
    {
        image: "MCA-Navaratri.webp",
        title: "Navaratri Celebration",
        alt: "MCA Navaratri celebration",
    },
    {
        image: "MCA-Prayaana-2021.webp",
        title: "Prayaana 2021",
        alt: "MCA Prayaana 2021 event",
    },
    {
        image: "mca-Vishu.webp",
        title: "Vishu Celebration",
        alt: "MCA Vishu celebration",
    },
    {
        image: "Nectar Symposium 2026.webp",
        title: "Nectar Symposium 2026",
        alt: "Nectar Symposium 2026",
    },
    {
        image: "PRAYAANA 2026 copy MCA Activities Tab.webp",
        title: "Prayaana 2026",
        alt: "MCA Prayaana 2026 event",
    },
];

export default function ActivitiesPage() {
    const [activeImage, setActiveImage] = useState<number | null>(null);

    const closeImage = useCallback(() => {
        setActiveImage(null);
    }, []);

    const showPrevious = useCallback(() => {
        setActiveImage((current) => {
            if (current === null) return null;

            return (current - 1 + activities.length) % activities.length;
        });
    }, []);

    const showNext = useCallback(() => {
        setActiveImage((current) => {
            if (current === null) return null;

            return (current + 1) % activities.length;
        });
    }, []);

    // Keyboard navigation and scroll locking
    useEffect(() => {
        if (activeImage === null) return;

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                closeImage();
            }

            if (event.key === "ArrowLeft") {
                showPrevious();
            }

            if (event.key === "ArrowRight") {
                showNext();
            }
        };

        document.addEventListener("keydown", handleKeyDown);
        document.body.style.overflow = "hidden";

        return () => {
            document.removeEventListener("keydown", handleKeyDown);
            document.body.style.overflow = "";
        };
    }, [activeImage, closeImage, showPrevious, showNext]);

    return (
        <main className="min-h-screen overflow-x-hidden bg-[#FAF7F2] text-[#1E1917]">
            <SiteHeader />

            {/* Hero Section */}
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
                            Activities &
                            <span className="block italic text-[#D2B87C]">
                                Celebrations
                            </span>
                        </h1>

                        <p className="mt-8 max-w-2xl text-[16px] leading-8 text-white/70 sm:text-[17px]">
                            A glimpse into the activities, celebrations and memorable
                            moments of the MCA department at NCERC.
                        </p>

                        <div className="mt-10 flex flex-wrap items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/50">
                            <span>Campus Life</span>
                            <span className="h-1 w-1 rounded-full bg-[#D2B87C]" />
                            <span>Events</span>
                            <span className="h-1 w-1 rounded-full bg-[#D2B87C]" />
                            <span>Celebrations</span>
                        </div>
                    </div>
                </div>

                <div className="h-px bg-[#D2B87C]/30" />
            </section>

            {/* Department Navigation */}
            <McaNavigation />

            {/* Activities Gallery */}
            <section className="px-5 py-16 sm:px-8 md:py-20 lg:px-12">
                <div className="mx-auto max-w-7xl">
                    <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
                        <div>
                            <div className="mb-4 flex items-center gap-3">
                                <span className="h-px w-9 bg-[#8F7746]" />
                                <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#8F7746]">
                                    Life at NCERC
                                </p>
                            </div>

                            <h2 className="font-serif text-3xl font-medium leading-tight text-[#20235A] sm:text-4xl">
                                Moments That Bring Us Together
                            </h2>

                            <p className="mt-4 max-w-2xl text-sm leading-7 text-[#625E59]">
                                Explore the events and experiences that make
                                student life in the MCA department memorable.
                            </p>
                        </div>

                        <div className="flex items-center gap-3 text-sm text-[#8F7746]">
                            <Images size={19} strokeWidth={1.5} />
                            <span className="font-medium">
                                {activities.length} Moments
                            </span>
                        </div>
                    </div>

                    {/* Image Grid */}
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {activities.map((activity, index) => (
                            <button
                                key={activity.image}
                                type="button"
                                onClick={() => setActiveImage(index)}
                                aria-label={`Open ${activity.title} image`}
                                className="group relative block w-full overflow-hidden rounded-sm bg-[#20235A] text-left outline-none focus-visible:ring-2 focus-visible:ring-[#8F7746] focus-visible:ring-offset-4"
                            >
                                <div className="relative aspect-[4/3] overflow-hidden">
                                    <Image
                                        src={asset(
                                            `${ACTIVITY_IMAGE_PATH}${activity.image}`
                                        )}
                                        alt={activity.alt}
                                        fill
                                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                                    />

                                    <div className="absolute inset-0 bg-gradient-to-t from-[#101629]/90 via-[#101629]/10 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-100" />

                                    <div className="absolute left-5 top-5 flex h-9 w-9 items-center justify-center border border-white/50 bg-[#20235A]/70 text-xs font-semibold text-white backdrop-blur-sm">
                                        {String(index + 1).padStart(2, "0")}
                                    </div>

                                    <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5">
                                        <h3 className="font-serif text-xl font-medium text-white sm:text-2xl">
                                            {activity.title}
                                        </h3>

                                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/60 text-white transition-all duration-300 group-hover:border-[#D2B87C] group-hover:bg-[#D2B87C] group-hover:text-[#20235A]">
                                            <ArrowUpRight size={19} />
                                        </span>
                                    </div>
                                </div>
                            </button>
                        ))}
                    </div>

                    <div className="mt-14 border-t border-[#DED6C8] pt-8">
                        <a
                            href="/mca"
                            className="inline-flex items-center gap-3 text-sm font-semibold text-[#20235A] transition-colors hover:text-[#8F7746]"
                        >
                            <ArrowLeft size={17} />
                            Back to MCA Department
                        </a>
                    </div>
                </div>
            </section>
            <McaFaq />

            <FooterSection />

            {/* Full Screen Image Viewer */}
            {activeImage !== null && (
                <div
                    className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#080B18]/95 px-4 py-16 backdrop-blur-sm"
                    role="dialog"
                    aria-modal="true"
                    aria-label="Activity image viewer"
                    onMouseDown={(event) => {
                        if (event.target === event.currentTarget) {
                            closeImage();
                        }
                    }}
                >
                    {/* Close Button */}
                    <button
                        type="button"
                        onClick={closeImage}
                        aria-label="Close image viewer"
                        className="absolute right-4 top-4 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white transition-all hover:border-[#D2B87C] hover:bg-[#D2B87C] hover:text-[#20235A] sm:right-7 sm:top-7"
                    >
                        <X size={23} />
                    </button>

                    {/* Previous Button */}
                    <button
                        type="button"
                        onClick={showPrevious}
                        aria-label="Previous image"
                        className="absolute left-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white transition-all hover:border-[#D2B87C] hover:bg-[#D2B87C] hover:text-[#20235A] sm:left-6 sm:h-14 sm:w-14"
                    >
                        <ArrowLeft size={23} />
                    </button>

                    {/* Image and Caption */}
                    <div className="relative flex h-full max-h-[85vh] w-full max-w-6xl flex-col items-center justify-center px-9 sm:px-16">
                        <div className="relative min-h-0 w-full flex-1">
                            <Image
                                key={activities[activeImage].image}
                                src={asset(
                                    `${ACTIVITY_IMAGE_PATH}${activities[activeImage].image}`
                                )}
                                alt={activities[activeImage].alt}
                                fill
                                priority
                                sizes="100vw"
                                className="object-contain"
                            />
                        </div>

                        <div className="flex w-full flex-col items-center justify-center gap-2 pt-5 text-center sm:flex-row sm:justify-between">
                            <h3 className="font-serif text-lg font-medium text-white sm:text-xl">
                                {activities[activeImage].title}
                            </h3>

                            <p className="text-xs font-medium tracking-widest text-white/60">
                                {String(activeImage + 1).padStart(2, "0")} /{" "}
                                {String(activities.length).padStart(2, "0")}
                            </p>
                        </div>
                    </div>

                    {/* Next Button */}
                    <button
                        type="button"
                        onClick={showNext}
                        aria-label="Next image"
                        className="absolute right-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white transition-all hover:border-[#D2B87C] hover:bg-[#D2B87C] hover:text-[#20235A] sm:right-6 sm:h-14 sm:w-14"
                    >
                        <ArrowRight size={23} />
                    </button>

                    {/* Keyboard Navigation Hint */}
                    <div className="absolute bottom-3 left-0 right-0 hidden text-center text-[10px] tracking-wider text-white/40 sm:block">
                        USE ← → TO NAVIGATE &nbsp;·&nbsp; ESC TO CLOSE
                    </div>
                </div>
            )}
        </main>
    );
}
