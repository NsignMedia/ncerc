
"use client";

import React, { useState } from "react";
import Image from "next/image";
import SiteHeader from "@/components/header/SiteHeader";
import FooterSection from "@/components/home/FooterSection";
import McaNavigation from "../mcanavigation/mcanavigation";
import { asset } from "@/lib/asset";
import {
    ArrowLeft,
    ArrowRight,
    Award,
    GraduationCap,
    Trophy,
} from "lucide-react";
import McaFaq from "../McaFaq";

const toppers = [
    {
        regNo: "NCE16MCA15",
        name: "RESHMA M",
        batch: "2016–2019",
        cgpa: "8.64",
        image: "RESHMA-M.webp",
    },
    {
        regNo: "LNCE17MCA007",
        name: "AMITHA S",
        batch: "2017–2020",
        cgpa: "9.31",
        image: "AMITHA-S.webp",
    },
];

const TOPPER_IMAGE_PATH =
    "/images/dpt/mca/academic-excellence/department-toppers/";

export default function AcademicExcellencePage() {
    const [showToppers, setShowToppers] = useState(false);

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
                            Academic
                            <span className="block italic text-[#D2B87C]">
                                Excellence
                            </span>
                        </h1>

                        <p className="mt-8 max-w-2xl text-[16px] leading-8 text-white/70 sm:text-[17px]">
                            Celebrating academic accomplishments, outstanding
                            performances and the achievements of MCA students.
                        </p>

                        <div className="mt-10 flex flex-wrap items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/50">
                            <span>Academic Success</span>
                            <span className="h-1 w-1 rounded-full bg-[#D2B87C]" />
                            <span>Student Excellence</span>
                            <span className="h-1 w-1 rounded-full bg-[#D2B87C]" />
                            <span>Recognition</span>
                        </div>
                    </div>
                </div>

                <div className="h-px bg-[#D2B87C]/30" />
            </section>

            {/* MCA NAVIGATION */}
            <McaNavigation />

            {/* ACADEMIC EXCELLENCE CONTENT */}
            <section className="px-6 py-16 sm:px-10 md:py-20 lg:px-16">
                <div className="mx-auto max-w-[1440px]">

                    {/* SECTION INTRODUCTION */}
                    <div className="mb-10">
                        <div className="mb-5 flex items-center gap-4">
                            <span className="h-px w-10 bg-[#8F7746]" />
                            <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#8F7746]">
                                Recognising Excellence
                            </span>
                        </div>

                        <h2 className="font-serif text-3xl leading-tight tracking-tight text-[#20235A] sm:text-4xl lg:text-5xl">
                            Celebrating Achievement
                        </h2>

                        <p className="mt-5 max-w-2xl text-sm leading-7 text-[#625E59] sm:text-[15px]">
                            Academic excellence reflects dedication,
                            perseverance and a commitment to continuous
                            learning. Explore the academic achievements
                            recognised by the MCA department.
                        </p>
                    </div>

                    {/* ACHIEVEMENT NAVIGATION */}
                    <div className="grid grid-cols-1 gap-4 border-y border-[#DED6C8] py-6 sm:grid-cols-3">
                        {/* UNIVERSITY RANK HOLDERS - NOT CLICKABLE */}
                        <div
                            aria-disabled="true"
                            className="flex items-center justify-between gap-4 px-4 py-4 opacity-55 sm:px-5"
                        >
                            <div className="flex items-center gap-4">
                                <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-[#D8CFBF] text-[#8F7746]">
                                    <Trophy size={19} strokeWidth={1.5} />
                                </div>

                                <div>
                                    <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-[#8F7746]">
                                        Recognition
                                    </p>
                                    <h3 className="mt-1 font-serif text-lg text-[#20235A]">
                                        University Rank Holders
                                    </h3>
                                </div>
                            </div>
                        </div>

                        {/* DEPARTMENT TOPPERS - CLICKABLE */}
                        <button
                            type="button"
                            onClick={() => setShowToppers(true)}
                            aria-expanded={showToppers}
                            aria-controls="department-toppers"
                            className={`group flex w-full items-center justify-between gap-4 border px-4 py-4 text-left transition-all duration-300 sm:px-5 ${showToppers
                                ? "border-[#20235A] bg-[#20235A] text-white"
                                : "border-[#D8CFBF] bg-white/50 hover:border-[#20235A] hover:bg-white"
                                }`}
                        >
                            <div className="flex items-center gap-4">
                                <div
                                    className={`flex h-11 w-11 shrink-0 items-center justify-center border transition-colors ${showToppers
                                        ? "border-[#D2B87C]/50 text-[#D2B87C]"
                                        : "border-[#D8CFBF] text-[#8F7746] group-hover:border-[#8F7746]"
                                        }`}
                                >
                                    <GraduationCap
                                        size={20}
                                        strokeWidth={1.5}
                                    />
                                </div>

                                <div>
                                    <p
                                        className={`text-[9px] font-semibold uppercase tracking-[0.16em] ${showToppers
                                            ? "text-[#D2B87C]"
                                            : "text-[#8F7746]"
                                            }`}
                                    >
                                        Student Recognition
                                    </p>

                                    <h3
                                        className={`mt-1 font-serif text-lg ${showToppers
                                            ? "text-white"
                                            : "text-[#20235A]"
                                            }`}
                                    >
                                        Department Toppers
                                    </h3>
                                </div>
                            </div>

                            <ArrowRight
                                size={19}
                                className={`shrink-0 transition-transform ${showToppers
                                    ? "translate-x-1 text-[#D2B87C]"
                                    : "text-[#8F7746] group-hover:translate-x-1"
                                    }`}
                            />
                        </button>

                        {/* OTHER ACHIEVEMENT - NOT CLICKABLE */}
                        <div
                            aria-disabled="true"
                            className="flex items-center justify-between gap-4 px-4 py-4 opacity-55 sm:px-5"
                        >
                            <div className="flex items-center gap-4">
                                <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-[#D8CFBF] text-[#8F7746]">
                                    <Award size={19} strokeWidth={1.5} />
                                </div>

                                <div>
                                    <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-[#8F7746]">
                                        Accomplishments
                                    </p>
                                    <h3 className="mt-1 font-serif text-lg text-[#20235A]">
                                        Other Achievement
                                    </h3>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* DEPARTMENT TOPPERS */}
                    {showToppers && (
                        <div
                            id="department-toppers"
                            className="scroll-mt-24 pt-14"
                        >
                            <div className="mb-9 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
                                <div>
                                    <div className="mb-4 flex items-center gap-3">
                                        <span className="h-px w-9 bg-[#8F7746]" />
                                        <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#8F7746]">
                                            Student Achievements
                                        </span>
                                    </div>

                                    <h2 className="font-serif text-3xl font-medium text-[#20235A] sm:text-4xl">
                                        Department Toppers
                                    </h2>

                                    <p className="mt-4 max-w-2xl text-sm leading-7 text-[#716B63]">
                                        Recognising the outstanding academic
                                        performance of MCA students across
                                        different batches.
                                    </p>
                                </div>

                                <div className="flex items-center gap-3 text-[#8F7746]">
                                    <GraduationCap size={21} />
                                    <span className="text-xs font-semibold uppercase tracking-[0.15em]">
                                        {toppers.length} Rank Holders
                                    </span>
                                </div>
                            </div>

                            {/* DESKTOP TABLE */}
                            <div className="hidden overflow-hidden border border-[#DED6C8] bg-white md:block">
                                <div className="overflow-x-auto">
                                    <table className="w-full border-collapse text-left">
                                        <thead>
                                            <tr className="bg-[#20235A] text-white">
                                                <th className="px-6 py-5 text-[10px] font-semibold uppercase tracking-[0.15em]">
                                                    Sl. No.
                                                </th>
                                                <th className="px-6 py-5 text-[10px] font-semibold uppercase tracking-[0.15em]">
                                                    Registration No.
                                                </th>
                                                <th className="px-6 py-5 text-[10px] font-semibold uppercase tracking-[0.15em]">
                                                    Name
                                                </th>
                                                <th className="px-6 py-5 text-[10px] font-semibold uppercase tracking-[0.15em]">
                                                    Batch
                                                </th>
                                                <th className="px-6 py-5 text-[10px] font-semibold uppercase tracking-[0.15em]">
                                                    CGPA / 10
                                                </th>
                                                <th className="px-6 py-5 text-[10px] font-semibold uppercase tracking-[0.15em]">
                                                    Photograph
                                                </th>
                                            </tr>
                                        </thead>

                                        <tbody>
                                            {toppers.map((topper, index) => (
                                                <tr
                                                    key={topper.regNo}
                                                    className="border-b border-[#EAE4D9] last:border-0 transition-colors hover:bg-[#FAF7F2]"
                                                >
                                                    <td className="px-6 py-6 text-sm text-[#8F7746]">
                                                        {String(index + 1).padStart(2, "0")}
                                                    </td>

                                                    <td className="px-6 py-6 text-sm font-medium text-[#625E59]">
                                                        {topper.regNo}
                                                    </td>

                                                    <td className="px-6 py-6 font-serif text-lg font-medium text-[#20235A]">
                                                        {topper.name}
                                                    </td>

                                                    <td className="px-6 py-6 text-sm text-[#625E59]">
                                                        {topper.batch}
                                                    </td>

                                                    <td className="px-6 py-6">
                                                        <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#8F7746]">
                                                            {topper.cgpa}
                                                            <Award size={15} />
                                                        </span>
                                                    </td>

                                                    <td className="px-6 py-5">
                                                        <div className="relative h-20 w-20 overflow-hidden border border-[#DED6C8] bg-[#FAF7F2]">
                                                            <Image
                                                                src={asset(
                                                                    `${TOPPER_IMAGE_PATH}${topper.image}`
                                                                )}
                                                                alt={`${topper.name} - MCA Department Topper`}
                                                                fill
                                                                sizes="80px"
                                                                className="object-cover"
                                                            />
                                                        </div>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>

                            {/* MOBILE TOPPER CARDS */}
                            <div className="grid grid-cols-1 gap-5 md:hidden">
                                {toppers.map((topper, index) => (
                                    <article
                                        key={topper.regNo}
                                        className="border border-[#DED6C8] bg-white p-5"
                                    >
                                        <div className="flex items-start gap-5">
                                            <div className="relative h-28 w-24 shrink-0 overflow-hidden border border-[#DED6C8] bg-[#FAF7F2]">
                                                <Image
                                                    src={asset(
                                                        `${TOPPER_IMAGE_PATH}${topper.image}`
                                                    )}
                                                    alt={`${topper.name} - MCA Department Topper`}
                                                    fill
                                                    sizes="96px"
                                                    className="object-cover"
                                                />
                                            </div>

                                            <div className="min-w-0">
                                                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8F7746]">
                                                    Topper {String(index + 1).padStart(2, "0")}
                                                </p>

                                                <h3 className="mt-2 font-serif text-xl font-medium text-[#20235A]">
                                                    {topper.name}
                                                </h3>

                                                <p className="mt-1 break-all text-xs text-[#716B63]">
                                                    {topper.regNo}
                                                </p>

                                                <p className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-[#8F7746]">
                                                    <Award size={15} />
                                                    CGPA: {topper.cgpa}
                                                </p>
                                            </div>
                                        </div>

                                        <div className="mt-5 border-t border-[#EAE4D9] pt-4">
                                            <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-[#8F7746]">
                                                Batch
                                            </p>
                                            <p className="mt-1 text-sm font-medium text-[#20235A]">
                                                {topper.batch}
                                            </p>
                                        </div>
                                    </article>
                                ))}
                            </div>
                        </div>
                    )}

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
        </main>
    );
}
