
import type { Metadata } from "next";
import { asset } from "@/lib/asset";
import { ArrowUpRight, ShieldCheck, FileText } from "lucide-react";

import SiteHeader from "@/components/header/SiteHeader";
import FooterSection from "@/components/home/FooterSection";

export const metadata: Metadata = {
    title: "Engineering College Thrissur| Top Engineering Colleges in Palakkad- NCERC",
    description:
        "NCERC is one of the Top Engineering Colleges in Thrissur, Palakkad. NCERC is a Best Self Financing College in Thrissur currently running the B.Tech courses with the branches of Mechatronics Engineering, Computer Science Engineering, Electronics & Communication Engineering, Electrical & Computer Engineering, Mechanical Engineering and the M.Tech courses with the branches of Computer Science Engineering, Cyber Security, Energy Systems and VLSI Design",
    keywords: [
        "engineering colleges thrissur",
        "engineering colleges in thrissur",
        "private engineering colleges in thrissur",
        "top engineering colleges in thrissur",
        "Nehru College of Engineering and Research Centre thrissur",
        "NCERC thrissur",
        "Nehru College  thrissur",
        "Nehru College of Engineering  thrissur",
    ],
    robots: "index, follow",
};

export default function ControllerOfExaminationPage() {
    const imageSrc = asset("/documents/academics/Dr-Rammohan-S.jpeg");

    return (
        <>
            {/* Google Tag Manager */}
            <script
                dangerouslySetInnerHTML={{
                    __html: `
                        (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
                        new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
                        j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
                        'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
                        })(window,document,'script','dataLayer','GTM-KHFNKNZ');
                    `,
                }}
            />

            {/* Google Tag Manager (noscript) */}
            <noscript>
                <iframe
                    src="https://www.googletagmanager.com/ns.html?id=GTM-KHFNKNZ"
                    height="0"
                    width="0"
                    style={{ display: "none", visibility: "hidden" }}
                />
            </noscript>

            <SiteHeader />

            <main>
                {/* HERO SECTION */}
                <section className="relative isolate overflow-hidden bg-[#20235A]">

                    {/* Background Gradient */}
                    <div className="absolute inset-0 -z-10 bg-gradient-to-br from-[#20235A]/95 via-[#20235A]/90 to-[#15183f]/95" />

                    {/* Decorative Circles */}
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
                        className="pointer-events-none absolute bottom-0 left-0 h-64 w-64 rounded-full border border-white/5"
                    />

                    {/* Decorative Dots */}
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute right-[12%] top-12 hidden h-32 w-32 opacity-30 lg:block"
                        style={{
                            backgroundImage:
                                "radial-gradient(#D2B87C 1.5px, transparent 1.5px)",
                            backgroundSize: "14px 14px",
                        }}
                    />

                    {/* Hero Content */}
                    <div className="mx-auto max-w-[1280px] px-6 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-20">

                        <div className="grid items-end gap-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-16">

                            {/* Main Heading */}
                            <div>

                                <div className="flex items-center gap-3">
                                    <span className="h-px w-10 shrink-0 bg-[#D2B87C]" />

                                    <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D2B87C]">
                                        Autonomous Academics
                                    </span>
                                </div>

                                <h1
                                    id="page-title"
                                    className="m-0 mt-5 max-w-4xl font-display text-[44px] font-semibold leading-[1.03] tracking-[-0.025em] text-white sm:text-[56px] lg:text-[66px]"
                                >
                                    Controller of
                                    <span className="block text-[#D2B87C]">
                                        Examination.
                                    </span>
                                </h1>

                                <div
                                    aria-hidden="true"
                                    className="mt-6 h-px w-20 bg-[#D2B87C]"
                                />

                                <p className="m-0 mt-6 max-w-2xl text-base leading-8 text-white/70 sm:text-lg">
                                    Ensuring transparency, accountability
                                    and academic integrity through
                                    effective examination administration
                                    and evaluation practices at NCERC.
                                </p>

                            </div>

                            {/* Hero Statement */}
                            <div className="max-w-sm border-l-2 border-[#D2B87C] py-2 pl-6">

                                <p className="m-0 text-xs font-semibold uppercase tracking-[0.16em] text-[#D2B87C]">
                                    Academic Administration
                                </p>

                                <h2 className="m-0 mt-4 font-serif text-[30px] font-normal leading-tight text-white">
                                    Fairness.
                                    <br />
                                    Responsibility.
                                    <span className="block italic text-[#D2B87C]">
                                        Integrity.
                                    </span>
                                </h2>

                                <p className="m-0 mt-4 max-w-[260px] text-sm leading-[1.9] text-white/70">
                                    Upholding academic standards through
                                    responsible examination management
                                    and transparent evaluation.
                                </p>

                            </div>

                        </div>

                    </div>

                </section>

                {/* CONTROLLER PROFILE SECTION */}
                <section className="relative overflow-hidden bg-[#FAF7F2] px-6 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">

                    <div className="mx-auto max-w-[1200px]">

                        {/* Section Heading */}
                        <div className="mb-12 max-w-2xl">

                            <div className="mb-5 flex items-center gap-3">
                                <span className="h-px w-9 bg-[#8F7746]" />

                                <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#8F7746]">
                                    Examination Leadership
                                </span>
                            </div>

                            <h2 className="font-display text-3xl font-semibold leading-tight tracking-[-0.025em] text-[#20235A] sm:text-4xl lg:text-5xl">
                                Meet the
                                <span className="text-[#8F7746]">
                                    {" "}Controller
                                </span>
                            </h2>

                            <p className="mt-5 max-w-xl text-sm leading-7 text-[#686868] sm:text-base sm:leading-8">
                                The Examination Cell is committed to
                                maintaining the standards and integrity
                                of academic assessment at NCERC.
                            </p>

                        </div>

                        {/* Profile Card */}
                        <div className="grid overflow-hidden border border-[#E6DFD2] bg-white md:grid-cols-[0.9fr_1.1fr]">

                            {/* Profile Image */}
                            <div className="relative flex items-center justify-center overflow-hidden bg-[#EDEAE2] p-6 sm:p-10 lg:p-12">

                                {/* Decorative Frame */}
                                <div
                                    aria-hidden="true"
                                    className="pointer-events-none absolute inset-5 border border-[#8F7746]/20 sm:inset-8"
                                />

                                <div className="relative z-10 w-full max-w-[360px] overflow-hidden border border-white/70 bg-white p-2 shadow-[0_15px_40px_rgba(32,35,90,0.10)]">

                                    <img
                                        src={imageSrc}
                                        alt="Dr. Rammohan S - Controller of Examination"
                                        className="block aspect-[4/5] w-full object-contain object-center"
                                        style={{ maxHeight: "480px" }}
                                    />

                                </div>

                                {/* Image Caption */}
                                <div className="absolute bottom-5 left-0 right-0 z-10 flex items-center justify-center gap-3 sm:bottom-7">
                                    <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#20235A]/45">
                                        NCERC
                                    </span>

                                    <span className="h-px w-8 bg-[#8F7746]/40" />

                                    <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#20235A]/45">
                                        Examination Cell
                                    </span>
                                </div>

                            </div>

                            {/* Profile Details */}
                            <div className="flex flex-col justify-center px-7 py-10 sm:px-10 sm:py-14 lg:px-16 lg:py-16">

                                <div className="mb-8 flex items-center gap-3">
                                    <span className="flex h-10 w-10 items-center justify-center bg-[#F5F0E3]">
                                        <ShieldCheck
                                            size={20}
                                            strokeWidth={1.5}
                                            className="text-[#8F7746]"
                                        />
                                    </span>

                                    <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8F7746]">
                                        Examination Cell
                                    </span>
                                </div>

                                <h3 className="font-display text-3xl font-semibold leading-tight tracking-[-0.025em] text-[#20235A] sm:text-4xl lg:text-[42px]">
                                    Dr. Rammohan S
                                </h3>

                                <div className="mt-6 h-px w-16 bg-[#D2B87C]" />

                                <p className="mt-6 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8F7746]">
                                    Designation
                                </p>

                                <h4 className="mt-2 text-lg font-semibold text-[#20235A] sm:text-xl">
                                    Controller of Examination
                                </h4>

                                <div className="mt-8 border-t border-[#EAE5DC] pt-6">

                                    <div className="flex items-start gap-3">

                                        <FileText
                                            size={18}
                                            strokeWidth={1.5}
                                            className="mt-1 shrink-0 text-[#8F7746]"
                                        />

                                        <div>
                                            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8F7746]">
                                                Department
                                            </p>

                                            <p className="mt-2 text-sm leading-7 text-[#555] sm:text-base">
                                                Professor, Department of
                                                Mechatronics
                                            </p>
                                        </div>

                                    </div>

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
