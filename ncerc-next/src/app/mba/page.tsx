import type { Metadata } from "next";
import Image from "next/image";
import {
    ArrowRight,
    Award,
    ArrowUpRight
} from "lucide-react";

import SiteHeader from "@/components/header/SiteHeader";
import FooterSection from "@/components/home/FooterSection";
import InnerHeader from "./DepartmentNav/DepartmentNav";
import { asset } from "@/lib/asset";
export const metadata: Metadata = {
    title: "Best MBA Colleges in Kerala | Top MBA College in Kerala, Thrissur",

    description:
        "NCERC is renowned as the best MBA colleges in Kerala with NBA-accredited for industry-focused learning, management practices, live projects, corporate exposure.",

    keywords: [
        "MBA Colleges in Kerala",
        "Top MBA Colleges in Kerala",
        "MBA College in Thrissur",
        "Best MBA Colleges in Kerala",
        "MBA Colleges in South India",
        "Best MBA College in Thrissur",
    ],

    alternates: {
        canonical: "https://ncerc.ac.in/mba",
    },

    openGraph: {
        title: "Best MBA Colleges in Kerala | Top MBA College in Kerala, Thrissur",
        description:
            "NCERC is renowned as the best MBA colleges in Kerala with NBA-accredited for industry-focused learning, management practices, live projects, corporate exposure,",
        url: "https://ncerc.ac.in/mba",
        siteName: "NCERC",
        locale: "en_IN",
        type: "website",
    },

    twitter: {
        card: "summary_large_image",
        title: "Best MBA Colleges in Kerala | Top MBA College in Kerala, Thrissur",
        description:
            "NCERC is renowned as the best MBA colleges in Kerala with NBA-accredited for industry-focused learning, management practices, live projects, corporate exposure,",
    },

    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
        },
    },
};
const DEPARTMENT_PATH = "/mba";

export default function MBAAboutPage() {
    return (
        <>
            <SiteHeader />

            <main className="overflow-hidden bg-[#FAF7F2] text-[#1E1917]">
                {/* HERO */}

                <section className="relative overflow-hidden bg-[#20235A]">
                    <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16">
                        <div className="grid min-h-[720px] items-stretch lg:grid-cols-[1fr_0.82fr]">

                            {/* Hero Content */}
                            <div className="flex flex-col justify-center py-20 lg:py-28 lg:pr-16">

                                <div className="mb-8 flex flex-wrap items-center gap-4">
                                    <span className="h-px w-12 bg-[#D2B87C]" />

                                    <span className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#D2B87C]">
                                        Nehru School of Management
                                    </span>
                                </div>

                                <h1 className="max-w-4xl font-serif text-[46px] leading-[0.97] tracking-[-0.035em] text-white sm:text-[60px] lg:text-[70px] xl:text-[78px]">
                                    MBA
                                    <span className="block italic text-[#D2B87C]">
                                        with a global outlook.
                                    </span>
                                </h1>

                                <p className="mt-5 max-w-xl text-[14px] font-semibold uppercase tracking-[0.14em] text-white/50">
                                    Leadership • Strategy • Career Growth
                                </p>

                                <p className="mt-8 max-w-2xl text-[16px] leading-8 text-white/70 sm:text-[17px] hyphens-auto">
                                    Build your future in management with Nehru School of Management, NCERC. Recognised among the leading MBA Colleges in Kerala, NSM combines academic excellence, practical management training and industry exposure to prepare students for diverse career opportunities. With experienced faculty, corporate interactions and a focus on holistic development, NSM offers an enriching MBA experience right here in Kerala.

                                </p>

                                {/* <div className="mt-10 flex flex-wrap items-center gap-5">
                                    <a
                                        href="#about-nsm"
                                        className="group inline-flex items-center gap-3 bg-[#D2B87C] px-6 py-4 text-sm font-semibold text-[#20235A] transition hover:bg-white"
                                    >
                                        Discover NSM
                                        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                                    </a>

                                    <a
                                        href="#learning"
                                        className="inline-flex items-center gap-3 border border-white/25 px-6 py-4 text-sm font-semibold text-white transition hover:border-[#D2B87C] hover:text-[#D2B87C]"
                                    >
                                        How We Learn
                                        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
                                    </a>
                                </div> */}

                                {/* Programme Information */}
                                <div className="mt-12 flex items-center gap-4 border-t border-white/10 pt-7">
                                    <div className="flex h-12 w-12 items-center justify-center border border-[#D2B87C]/40">
                                        <Award className="h-5 w-5 text-[#D2B87C]" />
                                    </div>

                                    <div>
                                        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D2B87C]">
                                            MBA Programme
                                        </p>

                                        <p className="mt-1 text-sm text-white/55">
                                            Total student intake: 120
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Hero Image */}
                            <div className="relative min-h-[450px] overflow-hidden lg:min-h-full">
                                <Image
                                    src={asset("/images/dpt/mba/mba_hero_img.webp")}
                                    alt="Advanced computer science and technology"
                                    fill
                                    priority
                                    sizes="(max-width: 1024px) 100vw, 45vw"
                                    className="object-cover"
                                />

                                <div className="absolute inset-0 bg-gradient-to-r from-[#20235A] via-[#20235A]/20 to-transparent" />

                                <div className="absolute bottom-8 left-8 right-8 hidden border border-white/20 bg-[#20235A]/75 p-6 backdrop-blur-md sm:left-10 sm:right-10 sm:p-7 lg:block">
                                    <div className="flex items-start justify-between gap-5">
                                        <div>
                                            <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#D2B87C]">
                                                Management Education
                                            </span>

                                            <p className="mt-3 max-w-sm font-serif text-[23px] leading-tight text-white text-left hyphens-auto">
                                                Preparing tomorrow's leaders through knowledge, vision and action.
                                            </p>
                                        </div>

                                        <Award className="mt-1 h-6 w-6 shrink-0 text-[#D2B87C]" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="h-px bg-[#D2B87C]/20" />
                </section>


                <InnerHeader activeTab="About" />

                <section className="bg-[#F2EFE8]">
                    <div className="mx-auto max-w-[1440px] px-6 py-20 sm:px-10 lg:px-16 lg:py-28">

                        {/* Section Label */}
                        <div className="mb-10 flex items-center gap-3">
                            <span className="h-px w-10 bg-[#8F7746]" />

                            <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#8F7746]">
                                About the Department
                            </span>
                        </div>

                        {/* Main Heading */}
                        <div className="grid gap-10 lg:grid-cols-[1fr_0.75fr] lg:items-end lg:gap-20">
                            <div>
                                <h2 className="max-w-3xl font-serif text-[42px] font-normal leading-[1.08] tracking-[-0.035em] text-[#20235A] sm:text-[54px] lg:text-[68px]">
                                    Beyond Business.
                                    <span className="block text-[#8F7746]">
                                        Building Leaders.
                                    </span>
                                </h2>
                            </div>

                            <div className="border-l-2 border-[#D2B87C] pl-6 lg:mb-2">
                                <p className="text-base leading-8 text-[#1E1917]/65">
                                    Developing confident, capable and socially responsible
                                    business professionals through academic excellence,
                                    practical learning and industry exposure.
                                </p>
                            </div>
                        </div>

                        {/* Department Description */}
                        <div className="mt-14 grid gap-10 border-t border-[#20235A]/15 pt-10 lg:grid-cols-2 lg:gap-20 lg:pt-14">

                            <div className="space-y-7">
                                <p className="text-[15px] leading-8 text-[#1E1917]/70 sm:text-base">
                                    Nehru School of Management (NSM) at NCERC offers an MBA programme designed to develop confident, capable and socially responsible business professionals. Among the MBA Colleges in Kerala, NSM focuses on combining academic knowledge, practical learning and industry exposure to prepare students for the evolving business world.

                                </p>

                                <p className="text-[15px] leading-8 text-[#1E1917]/70 sm:text-base">
                                    The two-year programme goes beyond classroom teaching through case studies, presentations, group discussions, live industrial projects, management games and corporate visits. These learning experiences make NSM a promising choice for students exploring Top MBA Colleges in Kerala and seeking meaningful professional development.

                                </p>
                            </div>

                            <div className="space-y-7">
                                <p className="text-[15px] leading-8 text-[#1E1917]/70 sm:text-base">
                                    With experienced faculty and collaborations with government and corporate institutions, students gain valuable industry insights and practical skills. For those considering the Best MBA Colleges in Kerala or MBA Colleges in South India, NSM offers opportunities to strengthen leadership, communication and decision-making abilities.

                                </p>

                                <p className="text-[15px] leading-8 text-[#1E1917]/70 sm:text-base">
                                    Located at NCERC, NSM provides a rewarding management education experience for students seeking an MBA College in Thrissur. With an emphasis on career development, entrepreneurship and responsible citizenship, it aims to prepare graduates for diverse professional opportunities.

                                </p>
                            </div>
                        </div>

                        {/* Bottom Accent */}
                        <div className="mt-12 flex items-center gap-3 border-t border-[#20235A]/15 pt-7">
                            <span className="h-2 w-2 rounded-full bg-[#D2B87C]" />
                            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8F7746]">
                                Management Education · Leadership · Innovation
                            </p>
                        </div>

                    </div>
                </section>











            </main>

            <FooterSection />
        </>
    );
}
