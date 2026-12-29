
import type { Metadata } from "next";
import React from "react";
import SiteHeader from "@/components/header/SiteHeader";
import FooterSection from "@/components/home/FooterSection";
import McaNavigation from "../mcanavigation/mcanavigation";
import { ArrowUpRight, BriefcaseBusiness, Laptop, GraduationCap } from "lucide-react";
import McaFaq from "../McaFaq";

export const metadata: Metadata = {
    title: "Career Scope After MCA | MCA at NCERC",
    description:
        "Explore the career scope of MCA at NCERC, including opportunities in computer science, software applications, IT and professional development.",
    alternates: {
        canonical: "https://ncerc.ac.in/mca/career-scope",
    },
};

export default function CareerScopePage() {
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
                            Career
                            <span className="block italic text-[#D2B87C]">
                                Scope
                            </span>
                        </h1>

                        <p className="mt-8 max-w-2xl text-[16px] leading-8 text-white/70 sm:text-[17px]">
                            Discover the professional opportunities, technical
                            capabilities and career development pathways offered
                            through the Master of Computer Applications programme.
                        </p>

                        <div className="mt-10 flex flex-wrap items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/50">
                            <span>Computing</span>
                            <span className="h-1 w-1 rounded-full bg-[#D2B87C]" />
                            <span>Technology</span>
                            <span className="h-1 w-1 rounded-full bg-[#D2B87C]" />
                            <span>Professional Growth</span>
                        </div>
                    </div>
                </div>

                <div className="h-px bg-[#D2B87C]/30" />
            </section>

            <McaNavigation />

            {/* CAREER SCOPE CONTENT */}
            <section className="bg-[#FAF7F2]">
                <div className="mx-auto max-w-[1440px] px-6 py-20 sm:px-10 lg:px-16 lg:py-28">

                    {/* INTRODUCTION */}
                    <div className="grid gap-10 lg:grid-cols-[0.65fr_1.35fr] lg:gap-20">
                        <div>
                            <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#8F7746]">
                                Professional Opportunities
                            </span>

                            <h2 className="mt-4 font-serif text-[38px] font-normal leading-[1.08] tracking-[-0.035em] text-[#20235A] sm:text-[48px] lg:text-[54px]">
                                Building a
                                <span className="block italic text-[#B99A5B]">
                                    Future in Computing
                                </span>
                            </h2>

                            <div className="mt-7 h-[2px] w-16 bg-[#D2B87C]" />

                            <div className="mt-8 flex items-center gap-4">
                                <div className="flex h-12 w-12 items-center justify-center border border-[#D2B87C]/50 bg-white">
                                    <BriefcaseBusiness className="h-5 w-5 text-[#20235A]" />
                                </div>
                                <div>
                                    <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8F7746]">
                                        MCA Programme
                                    </p>
                                    <p className="mt-1 font-serif text-lg text-[#20235A]">
                                        Career Development
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-6 text-[15px] leading-[2] text-[#625E5A] sm:text-base">
                            <p>
                                The course offers an opportunity to the students of
                                related technical fields to switch over to the vast
                                field of Computer science and Applications. Meanwhile,
                                the integrated multidisciplinary approach with innovative
                                teaching methods enhances the analytical and problem
                                solving skills which are inevitable for a computer
                                professional. Personality development module facilitates
                                to tap the full potential of students by improving time
                                and self management, communication skills, team spirit,
                                confidence and career building attitude.
                            </p>
                        </div>
                    </div>

                    <div className="my-20 h-px bg-[#D2B87C]/30 lg:my-24" />

                    {/* INDUSTRY AND PROFESSIONAL SCOPE */}
                    <div className="grid gap-10 lg:grid-cols-[0.65fr_1.35fr] lg:gap-20">
                        <div>
                            <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#8F7746]">
                                Industry Perspective
                            </span>

                            <h2 className="mt-4 font-serif text-[38px] font-normal leading-[1.08] tracking-[-0.035em] text-[#20235A] sm:text-[48px] lg:text-[54px]">
                                An Evolving
                                <span className="block italic text-[#B99A5B]">
                                    IT Landscape
                                </span>
                            </h2>

                            <div className="mt-7 h-[2px] w-16 bg-[#D2B87C]" />
                        </div>

                        <div className="space-y-6 text-[15px] leading-[2] text-[#625E5A] sm:text-base">
                            <p>
                                The All India Council for Technical Education recently
                                announced that the duration of Master of Computer
                                Applications (MCA) degree program has been reduced from
                                the current three years to two years. The new course
                                duration will come into effect from the academic session
                                2020-21, and is sure to attract more aspirants to this
                                wonderful PG program which holds a Professional status.
                            </p>

                            <p>
                                Recently during the Covid19 period, we have been
                                witnessing the prominent role that the IT is providing
                                to almost all domains, be it business, education or
                                governance.. This has undoubtfully boosted the very
                                demand of Computer Application Professionals; and
                                NCERC-MCA is all set to deliver that breed of specialists.
                            </p>
                        </div>
                    </div>

                    {/* HIGHLIGHT PANEL */}
                    <div className="mt-20 grid overflow-hidden bg-[#20235A] lg:grid-cols-[0.8fr_1.2fr]">
                        <div className="relative flex min-h-[260px] flex-col justify-between overflow-hidden p-8 sm:p-12">
                            <div className="relative z-10">
                                <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#D2B87C]">
                                    Master of Computer Applications
                                </span>

                                <h2 className="mt-6 max-w-sm font-serif text-[36px] leading-[1.08] tracking-[-0.03em] text-white sm:text-[44px]">
                                    Preparing for the
                                    <span className="block italic text-[#D2B87C]">
                                        Digital Future
                                    </span>
                                </h2>
                            </div>

                            <GraduationCap className="relative z-10 mt-10 h-8 w-8 text-[#D2B87C]" />

                            <span className="pointer-events-none absolute -bottom-14 -right-2 font-serif text-[190px] leading-none text-white/[0.04]">
                                MCA
                            </span>
                        </div>

                        <div className="flex flex-col justify-center border-t border-white/10 bg-white/[0.04] p-8 sm:p-12 lg:border-l lg:border-t-0">
                            <div className="mb-6 flex h-12 w-12 items-center justify-center border border-[#D2B87C]/40">
                                <Laptop className="h-5 w-5 text-[#D2B87C]" />
                            </div>

                            <p className="max-w-2xl text-[15px] leading-[2] text-white/75 sm:text-base">
                                The MCA programme brings together multidisciplinary
                                learning, analytical thinking and professional
                                development to prepare students for the evolving
                                requirements of the computer applications field.
                            </p>

                            <div className="mt-8 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D2B87C]">
                                <span className="h-px w-8 bg-[#D2B87C]" />
                                Department of Computer Applications
                            </div>
                        </div>
                    </div>

                    {/* BOTTOM NAVIGATION CUE */}
                    <div className="mt-12 flex flex-wrap items-center justify-between gap-5 border-t border-[#D2B87C]/30 pt-8">
                        <div>
                            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8F7746]">
                                Explore the Department
                            </p>
                            <p className="mt-2 font-serif text-xl text-[#20235A]">
                                Discover more about MCA at NCERC.
                            </p>
                        </div>

                        <a
                            href="/mca"
                            className="group inline-flex items-center gap-3 border border-[#20235A]/20 px-5 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#20235A] transition hover:border-[#20235A] hover:bg-[#20235A] hover:text-white"
                        >
                            Back to MCA
                            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
                        </a>
                    </div>
                </div>
            </section>
            <McaFaq />
            <FooterSection />
        </main>
    );
}
