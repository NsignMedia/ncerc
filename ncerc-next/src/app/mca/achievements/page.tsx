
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
    Award,
    X,
} from "lucide-react";
import McaFaq from "../McaFaq";

const ACHIEVEMENT_IMAGE_PATH = "/images/dpt/mca/acheivements/";

const achievements = [
    {
        image: "MCA-NeCTAR.webp",
        title: "NeCTAR Achievement",
        description:
            "A proud achievement highlighting the accomplishments of the MCA department.",
        alt: "MCA NeCTAR achievement",
    },
    {
        image: "ODK-COLLEGE-WEBSITE.webp",
        title: "ODK College Website",
        description:
            "An achievement showcasing the technical and creative capabilities of MCA students.",
        alt: "ODK College website achievement",
    },
];

export default function AchievementsPage() {
    const [activeImage, setActiveImage] = useState<number | null>(null);

    const closeImage = useCallback(() => {
        setActiveImage(null);
    }, []);

    const showPrevious = useCallback(() => {
        setActiveImage((current) =>
            current === null
                ? null
                : (current - 1 + achievements.length) % achievements.length
        );
    }, []);

    const showNext = useCallback(() => {
        setActiveImage((current) =>
            current === null
                ? null
                : (current + 1) % achievements.length
        );
    }, []);

    useEffect(() => {
        if (activeImage === null) return;

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") closeImage();
            if (event.key === "ArrowLeft") showPrevious();
            if (event.key === "ArrowRight") showNext();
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
                            Achievements
                            <span className="block italic text-[#D2B87C]">
                                & Recognition
                            </span>
                        </h1>

                        <p className="mt-8 max-w-2xl text-[16px] leading-8 text-white/70 sm:text-[17px]">
                            Celebrating the accomplishments, milestones and
                            recognitions that reflect the talent and
                            capabilities of the MCA department.
                        </p>

                        <div className="mt-10 flex flex-wrap items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/50">
                            <span>Excellence</span>
                            <span className="h-1 w-1 rounded-full bg-[#D2B87C]" />
                            <span>Innovation</span>
                            <span className="h-1 w-1 rounded-full bg-[#D2B87C]" />
                            <span>Recognition</span>
                        </div>
                    </div>
                </div>

                <div className="h-px bg-[#D2B87C]/30" />
            </section>

            {/* DEPARTMENT NAVIGATION */}
            <McaNavigation />

            {/* ACHIEVEMENTS GALLERY */}
            <section className="px-6 py-16 sm:px-10 md:py-20 lg:px-16">
                <div className="mx-auto max-w-[1440px]">
                    <div className="mb-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
                        <div>
                            <div className="mb-5 flex items-center gap-4">
                                <span className="h-px w-10 bg-[#8F7746]" />
                                <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#8F7746]">
                                    MCA Department
                                </span>
                            </div>

                            <h2 className="font-serif text-3xl leading-tight tracking-tight text-[#20235A] sm:text-4xl lg:text-5xl">
                                A Record of Achievement
                            </h2>

                            <p className="mt-5 max-w-2xl text-sm leading-7 text-[#625E59] sm:text-[15px]">
                                Recognising the milestones and accomplishments
                                that represent the department&apos;s commitment
                                to learning, innovation and excellence.
                            </p>
                        </div>

                        <div className="flex items-center gap-3 text-[#8F7746]">
                            <Award size={21} strokeWidth={1.5} />
                            <span className="text-xs font-semibold uppercase tracking-[0.15em]">
                                Achievements
                            </span>
                        </div>
                    </div>

                    {/* IMAGE GRID */}
                    <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                        {achievements.map((achievement, index) => (
                            <button
                                key={achievement.image}
                                type="button"
                                onClick={() => setActiveImage(index)}
                                aria-label={`View ${achievement.title}`}
                                className="group block w-full text-left outline-none focus-visible:ring-2 focus-visible:ring-[#8F7746] focus-visible:ring-offset-4"
                            >
                                <div className="relative aspect-[16/11] overflow-hidden bg-[#EAE4D9]">
                                    <Image
                                        src={asset(
                                            `${ACHIEVEMENT_IMAGE_PATH}${achievement.image}`
                                        )}
                                        alt={achievement.alt}
                                        fill
                                        sizes="(max-width: 768px) 100vw, 50vw"
                                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                                    />

                                    <div className="absolute inset-0 bg-gradient-to-t from-[#101629]/70 via-transparent to-transparent opacity-70 transition-opacity duration-300 group-hover:opacity-100" />

                                    <div className="absolute left-5 top-5 flex h-10 w-10 items-center justify-center border border-white/60 bg-[#20235A]/70 text-xs font-semibold text-white backdrop-blur-sm">
                                        {String(index + 1).padStart(2, "0")}
                                    </div>

                                    <div className="absolute bottom-5 right-5 flex h-11 w-11 items-center justify-center rounded-full border border-white/70 text-white transition-all duration-300 group-hover:border-[#D2B87C] group-hover:bg-[#D2B87C] group-hover:text-[#20235A]">
                                        <ArrowUpRight size={20} />
                                    </div>
                                </div>

                                <div className="flex items-start justify-between gap-5 border-b border-[#DED6C8] py-6">
                                    <div>
                                        <h3 className="font-serif text-2xl font-medium text-[#20235A] transition-colors group-hover:text-[#8F7746]">
                                            {achievement.title}
                                        </h3>

                                        <p className="mt-3 max-w-lg text-sm leading-7 text-[#716B63]">
                                            {achievement.description}
                                        </p>
                                    </div>
                                </div>
                            </button>
                        ))}
                    </div>

                    {/* BACK LINK */}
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

            {/* FULL SCREEN IMAGE VIEWER */}
            {activeImage !== null && (
                <div
                    className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#080B18]/95 px-4 py-16 backdrop-blur-sm"
                    role="dialog"
                    aria-modal="true"
                    aria-label="Achievement image viewer"
                    onMouseDown={(event) => {
                        if (event.target === event.currentTarget) {
                            closeImage();
                        }
                    }}
                >
                    {/* CLOSE BUTTON */}
                    <button
                        type="button"
                        onClick={closeImage}
                        aria-label="Close image viewer"
                        className="absolute right-4 top-4 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white transition-all hover:border-[#D2B87C] hover:bg-[#D2B87C] hover:text-[#20235A] sm:right-7 sm:top-7"
                    >
                        <X size={23} />
                    </button>

                    {/* PREVIOUS BUTTON */}
                    <button
                        type="button"
                        onClick={showPrevious}
                        aria-label="Previous image"
                        className="absolute left-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white transition-all hover:border-[#D2B87C] hover:bg-[#D2B87C] hover:text-[#20235A] sm:left-6 sm:h-14 sm:w-14"
                    >
                        <ArrowLeft size={23} />
                    </button>

                    {/* ACTIVE IMAGE */}
                    <div className="relative flex h-full max-h-[85vh] w-full max-w-6xl flex-col items-center justify-center px-9 sm:px-16">
                        <div className="relative min-h-0 w-full flex-1">
                            <Image
                                key={achievements[activeImage].image}
                                src={asset(
                                    `${ACHIEVEMENT_IMAGE_PATH}${achievements[activeImage].image}`
                                )}
                                alt={achievements[activeImage].alt}
                                fill
                                priority
                                sizes="100vw"
                                className="object-contain"
                            />
                        </div>

                        <div className="flex w-full flex-col items-center justify-center gap-2 pt-5 text-center sm:flex-row sm:justify-between">
                            <h3 className="font-serif text-lg font-medium text-white sm:text-xl">
                                {achievements[activeImage].title}
                            </h3>

                            <p className="text-xs font-medium tracking-widest text-white/60">
                                {String(activeImage + 1).padStart(2, "0")} /{" "}
                                {String(achievements.length).padStart(2, "0")}
                            </p>
                        </div>
                    </div>

                    {/* NEXT BUTTON */}
                    <button
                        type="button"
                        onClick={showNext}
                        aria-label="Next image"
                        className="absolute right-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white transition-all hover:border-[#D2B87C] hover:bg-[#D2B87C] hover:text-[#20235A] sm:right-6 sm:h-14 sm:w-14"
                    >
                        <ArrowRight size={23} />
                    </button>

                    <div className="absolute bottom-3 left-0 right-0 hidden text-center text-[10px] tracking-wider text-white/40 sm:block">
                        USE ← → TO NAVIGATE &nbsp;·&nbsp; ESC TO CLOSE
                    </div>
                </div>
            )}
        </main>
    );
}
