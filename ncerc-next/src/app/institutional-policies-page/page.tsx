
import React from "react";
import Link from "next/link";
import {
    ChevronRight,
    ArrowUpRight,
    FileText,
    ShieldCheck,
    CreditCard,
    CheckCircle2,
    Clock3,
    ReceiptText,
} from "lucide-react";

import SiteHeader from "@/components/header/SiteHeader";
import FooterSection from "@/components/home/FooterSection";

/* =========================================================
   POLICY DATA
========================================================= */

const policies = [
    {
        id: "terms-and-conditions",
        number: "01",
        title: "Terms and Conditions",
        subtitle: "Online Payment Guidelines",
        description:
            "Please read the following terms and guidelines carefully before proceeding with any online fee payment.",
        icon: FileText,
        points: [
            {
                title: "Successful Payment",
                description:
                    "If the payment is successful, you will receive a payment confirmation email. The student must keep this email safely for future reference.",
            },
            {
                title: "Failed Transactions",
                description:
                    "If a transaction fails for any reason, you are requested to wait for three working days before attempting the payment again. For any discrepancies related to online fee payments, please contact the college Accounts Department with the relevant transaction details.",
            },
            {
                title: "Transaction Reference",
                description:
                    "Please make a note of the Reference / Transaction Details in case of Net Banking or Card payments for future reference and verification.",
            },
        ],
    },
    {
        id: "privacy-policy",
        number: "02",
        title: "Privacy Policy",
        subtitle: "Data Security and Privacy",
        description:
            "We value the privacy and security of the information provided by students and parents during online transactions.",
        icon: ShieldCheck,
        points: [
            {
                title: "Data Protection",
                description:
                    "All data shall be kept secure and shall not be revealed to anyone or utilized for any other purpose. The data provided shall be used exclusively in connection with online payments.",
            },
        ],
    },
    {
        id: "cancellation-refund",
        number: "03",
        title: "Cancellation / Refund Policy",
        subtitle: "Payment Cancellation and Refund Guidelines",
        description:
            "Please review the following guidelines regarding payment cancellation, duplicate transactions, and refund requests.",
        icon: CreditCard,
        points: [
            {
                title: "Cancellation",
                description:
                    "There is no cancellation option for students / parents.",
            },
            {
                title: "Duplicate Payments and Refunds",
                description:
                    "In case of a duplicate payment, the end user can approach the college Accounts Department for clarification or a refund by providing proof of the transaction. Upon submission of the transaction proof, the payment shall be verified and the refund shall be processed accordingly.",
            },
        ],
    },
];

/* =========================================================
   PAGE COMPONENT
========================================================= */

export default function InstitutionalPoliciesPage() {
    return (
        <>
            <SiteHeader />

            <main className="bg-[#faf7f2] text-[#20235A]">

                {/* =====================================================
                    HERO SECTION
                ===================================================== */}


                {/* =====================================================
    COLOURFUL HERO SECTION
===================================================== */}

                <section className="relative isolate overflow-hidden bg-gradient-to-br from-[#171A4A] via-[#20235A] to-[#343B80] text-white">

                    {/* Decorative Background Elements */}

                    <div className="pointer-events-none absolute inset-0 overflow-hidden">

                        <div className="absolute -right-32 -top-40 h-[500px] w-[500px] rounded-full border border-white/[0.08]" />

                        <div className="absolute -right-16 -top-24 h-[360px] w-[360px] rounded-full border border-[#D2B87C]/20" />

                        <div className="absolute right-[15%] top-[20%] h-64 w-64 rounded-full bg-[#D2B87C]/10 blur-[100px]" />

                        <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-[#777DE0]/20 blur-[100px]" />

                        <div className="absolute right-[8%] bottom-10 h-32 w-32 rounded-full bg-[#F39A65]/10 blur-[70px]" />

                        {/* Decorative Grid */}

                        <div
                            className="absolute inset-0 opacity-[0.06]"
                            style={{
                                backgroundImage:
                                    "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
                                backgroundSize: "55px 55px",
                            }}
                        />

                    </div>


                    <div className="relative mx-auto max-w-[1400px] px-6 py-16 sm:px-10 lg:px-14 lg:py-24">

                        {/* Breadcrumb */}

                        <div className="mb-14 flex items-center gap-2 text-xs text-white/50">

                            <Link
                                href="/"
                                className="transition-colors hover:text-[#D2B87C]"
                            >
                                Home
                            </Link>

                            <ChevronRight size={13} />

                            <span className="text-white/80">
                                Institutional Policies
                            </span>

                        </div>


                        {/* Hero Content */}

                        <div className="grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr]">

                            {/* Left Content */}

                            <div>

                                <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-[#D2B87C]/30 bg-[#D2B87C]/10 px-4 py-2">

                                    <span className="h-2 w-2 rounded-full bg-[#D2B87C]" />

                                    <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#E8D3A6]">
                                        Institutional Information
                                    </span>

                                </div>


                                <h1 className="max-w-3xl font-serif text-4xl leading-[1.15] tracking-tight sm:text-5xl lg:text-[68px]">

                                    Our Policies.

                                    <span className="block text-[#D2B87C]">
                                        Your Trust.
                                    </span>

                                </h1>


                                <p className="mt-7 max-w-xl text-sm leading-8 text-white/65 sm:text-base">
                                    Explore the institutional policies of Nehru College
                                    of Engineering and Research Centre, including terms
                                    and conditions, privacy practices, and cancellation
                                    and refund guidelines for online payments.
                                </p>


                                {/* Trust Indicators */}

                                <div className="mt-9 flex flex-wrap gap-x-7 gap-y-4">

                                    <div className="flex items-center gap-2">

                                        <ShieldCheck
                                            size={17}
                                            className="text-[#D2B87C]"
                                        />

                                        <span className="text-xs text-white/75">
                                            Data Privacy
                                        </span>

                                    </div>

                                    <div className="flex items-center gap-2">

                                        <CreditCard
                                            size={17}
                                            className="text-[#69D0C5]"
                                        />

                                        <span className="text-xs text-white/75">
                                            Payment Guidelines
                                        </span>

                                    </div>

                                    <div className="flex items-center gap-2">

                                        <CheckCircle2
                                            size={17}
                                            className="text-[#F4A477]"
                                        />

                                        <span className="text-xs text-white/75">
                                            Transparent Policies
                                        </span>

                                    </div>

                                </div>

                            </div>


                            {/* Right Visual Panel */}

                            <div className="relative mx-auto w-full max-w-[480px]">

                                {/* Decorative Circle */}

                                <div className="absolute -right-5 -top-5 h-32 w-32 rounded-full border border-[#D2B87C]/30" />

                                <div className="absolute -bottom-6 -left-5 h-28 w-28 rounded-full border border-[#69D0C5]/30" />


                                <div className="relative rounded-2xl border border-white/15 bg-white/[0.08] p-5 shadow-2xl backdrop-blur-md sm:p-7">

                                    <div className="mb-7 flex items-center justify-between">

                                        <div>

                                            <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D2B87C]">
                                                Policy Overview
                                            </span>

                                            <h2 className="mt-2 font-serif text-2xl text-white">
                                                Your Guide to Our Policies
                                            </h2>

                                        </div>

                                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#D2B87C]/15 text-[#D2B87C]">

                                            <FileText size={23} />

                                        </div>

                                    </div>


                                    <div className="space-y-3">

                                        {/* Terms Card */}

                                        <a
                                            href="#terms-and-conditions"
                                            className="group flex items-center gap-4 rounded-xl border border-white/10 bg-white/[0.07] p-4 transition-all duration-300 hover:border-[#D2B87C]/60 hover:bg-white/[0.13]"
                                        >

                                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#D2B87C]/20 text-[#E8D3A6]">

                                                <FileText size={20} />

                                            </div>

                                            <div className="min-w-0 flex-1">

                                                <span className="text-[9px] font-semibold uppercase tracking-[0.18em] text-[#D2B87C]">
                                                    01 / Guidelines
                                                </span>

                                                <h3 className="mt-1 text-sm font-semibold text-white">
                                                    Terms and Conditions
                                                </h3>

                                            </div>

                                            <ArrowUpRight
                                                size={17}
                                                className="text-white/40 transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#D2B87C]"
                                            />

                                        </a>


                                        {/* Privacy Card */}

                                        <a
                                            href="#privacy-policy"
                                            className="group flex items-center gap-4 rounded-xl border border-white/10 bg-white/[0.07] p-4 transition-all duration-300 hover:border-[#69D0C5]/60 hover:bg-white/[0.13]"
                                        >

                                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#69D0C5]/20 text-[#69D0C5]">

                                                <ShieldCheck size={20} />

                                            </div>

                                            <div className="min-w-0 flex-1">

                                                <span className="text-[9px] font-semibold uppercase tracking-[0.18em] text-[#69D0C5]">
                                                    02 / Protection
                                                </span>

                                                <h3 className="mt-1 text-sm font-semibold text-white">
                                                    Privacy Policy
                                                </h3>

                                            </div>

                                            <ArrowUpRight
                                                size={17}
                                                className="text-white/40 transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#69D0C5]"
                                            />

                                        </a>


                                        {/* Refund Card */}

                                        <a
                                            href="#cancellation-refund"
                                            className="group flex items-center gap-4 rounded-xl border border-white/10 bg-white/[0.07] p-4 transition-all duration-300 hover:border-[#F4A477]/60 hover:bg-white/[0.13]"
                                        >

                                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#F4A477]/20 text-[#F4A477]">

                                                <CreditCard size={20} />

                                            </div>

                                            <div className="min-w-0 flex-1">

                                                <span className="text-[9px] font-semibold uppercase tracking-[0.18em] text-[#F4A477]">
                                                    03 / Payments
                                                </span>

                                                <h3 className="mt-1 text-sm font-semibold text-white">
                                                    Cancellation / Refund
                                                </h3>

                                            </div>

                                            <ArrowUpRight
                                                size={17}
                                                className="text-white/40 transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#F4A477]"
                                            />

                                        </a>

                                    </div>


                                    {/* Bottom Note */}

                                    <div className="mt-6 flex items-center gap-3 border-t border-white/10 pt-5">

                                        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#D2B87C]/15 text-[#D2B87C]">

                                            <ShieldCheck size={17} />

                                        </div>

                                        <p className="text-[11px] leading-5 text-white/55">
                                            Transparency and trust in every
                                            transaction.
                                        </p>

                                    </div>

                                </div>

                            </div>

                        </div>


                        {/* Bottom Decorative Line */}

                        <div className="mt-16 flex items-center gap-2">

                            <span className="h-1 w-16 rounded-full bg-[#D2B87C]" />
                            <span className="h-1 w-8 rounded-full bg-[#69D0C5]" />
                            <span className="h-1 w-4 rounded-full bg-[#F4A477]" />

                        </div>

                    </div>

                </section>



                {/* =====================================================
                    POLICY CONTENT SECTION
                ===================================================== */}

                <section className="bg-white">

                    <div className="mx-auto max-w-[1400px] px-6 py-16 sm:px-10 lg:px-14 lg:py-24">

                        <div className="grid gap-12 lg:grid-cols-[280px_1fr] lg:gap-20">

                            {/* =================================================
                                LEFT SIDEBAR
                            ================================================= */}

                            <aside className="h-fit lg:sticky lg:top-28">

                                <div className="mb-6">

                                    <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#D2B87C]">
                                        Quick Navigation
                                    </span>

                                    <h2 className="mt-3 font-serif text-2xl text-[#20235A]">
                                        Policy Directory
                                    </h2>

                                    <p className="mt-2 text-xs leading-6 text-[#20235A]/50">
                                        Navigate through our institutional
                                        policies and guidelines.
                                    </p>

                                </div>

                                <nav className="grid gap-2 sm:grid-cols-3 lg:grid-cols-1">

                                    {policies.map((policy) => {
                                        const Icon = policy.icon;

                                        return (
                                            <a
                                                key={policy.id}
                                                href={`#${policy.id}`}
                                                className="group flex items-center gap-3 border border-[#20235A]/10 px-4 py-4 transition-all duration-300 hover:border-[#D2B87C] hover:bg-[#faf7f2]"
                                            >

                                                <span className="font-serif text-sm text-[#D2B87C]">
                                                    {policy.number}
                                                </span>

                                                <span className="flex-1 text-xs font-semibold leading-5 text-[#20235A]/70 transition-colors group-hover:text-[#20235A]">
                                                    {policy.title}
                                                </span>

                                                <ChevronRight
                                                    size={14}
                                                    className="shrink-0 text-[#20235A]/30 transition-all group-hover:translate-x-1 group-hover:text-[#D2B87C]"
                                                />

                                            </a>
                                        );
                                    })}

                                </nav>

                                {/* Information Card */}

                                <div className="mt-8 hidden border border-[#D2B87C]/30 bg-[#faf7f2] p-5 lg:block">

                                    <div className="mb-3 flex h-9 w-9 items-center justify-center bg-[#D2B87C]/15 text-[#B39353]">
                                        <ReceiptText size={18} />
                                    </div>

                                    <h3 className="text-sm font-semibold text-[#20235A]">
                                        Need Assistance?
                                    </h3>

                                    <p className="mt-2 text-xs text-left leading-6 text-[#20235A]/55">
                                        For payment-related queries or
                                        clarification, please contact the
                                        college Accounts Department.
                                    </p>

                                </div>

                            </aside>


                            {/* =================================================
                                RIGHT POLICY CONTENT
                            ================================================= */}

                            <div className="min-w-0 space-y-16 lg:space-y-24">

                                {policies.map((policy) => {
                                    const Icon = policy.icon;

                                    return (
                                        <article
                                            key={policy.id}
                                            id={policy.id}
                                            className="scroll-mt-28"
                                        >

                                            {/* Section Heading */}

                                            <div className="mb-8 border-b border-[#20235A]/10 pb-7">

                                                <div className="mb-5 flex items-center justify-between">

                                                    <div className="flex items-center gap-3">

                                                        <span className="h-px w-7 bg-[#D2B87C]" />

                                                        <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#20235A]/45">
                                                            Policy {policy.number}
                                                        </span>

                                                    </div>

                                                    <span className="font-serif text-4xl text-[#D2B87C]/35">
                                                        {policy.number}
                                                    </span>

                                                </div>

                                                <h2 className="font-serif text-3xl leading-tight text-[#20235A] sm:text-4xl">

                                                    {policy.title}

                                                </h2>

                                                <p className="mt-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#D2B87C]">
                                                    {policy.subtitle}
                                                </p>

                                                <p className="mt-5 max-w-2xl text-sm leading-7 text-[#20235A]/55">
                                                    {policy.description}
                                                </p>

                                            </div>


                                            {/* Policy Points */}

                                            <div className="space-y-5">

                                                {policy.points.map((point, index) => (

                                                    <div
                                                        key={point.title}
                                                        className="group flex gap-5 border border-[#20235A]/10 bg-[#faf7f2]/50 p-5 transition-all duration-300 hover:border-[#D2B87C]/60 hover:bg-[#faf7f2] sm:p-7"
                                                    >

                                                        <div className="flex h-9 w-9 shrink-0 items-center justify-center border border-[#D2B87C]/40 bg-white text-[#B39353] transition-colors group-hover:bg-[#D2B87C] group-hover:text-white">

                                                            {policy.id === "terms-and-conditions" ? (
                                                                <CheckCircle2
                                                                    size={17}
                                                                    strokeWidth={1.6}
                                                                />
                                                            ) : policy.id === "privacy-policy" ? (
                                                                <ShieldCheck
                                                                    size={17}
                                                                    strokeWidth={1.6}
                                                                />
                                                            ) : (
                                                                <Clock3
                                                                    size={17}
                                                                    strokeWidth={1.6}
                                                                />
                                                            )}

                                                        </div>

                                                        <div className="min-w-0">

                                                            <h3 className="text-sm font-semibold text-[#20235A]">
                                                                {point.title}
                                                            </h3>

                                                            <p className="mt-3 text-sm leading-7 text-[#20235A]/60">
                                                                {point.description}
                                                            </p>

                                                        </div>

                                                    </div>

                                                ))}

                                            </div>

                                        </article>
                                    );
                                })}


                                {/* =================================================
                                    CLOSING NOTE
                                ================================================= */}

                                <div className="border-l-2 border-[#D2B87C] bg-[#faf7f2] px-6 py-7 sm:px-8">

                                    <div className="flex items-start gap-4">

                                        <ShieldCheck
                                            size={23}
                                            strokeWidth={1.5}
                                            className="mt-1 shrink-0 text-[#D2B87C]"
                                        />

                                        <div>

                                            <h3 className="font-serif text-xl text-[#20235A]">
                                                Transparency and Trust
                                            </h3>

                                            <p className="mt-3 text-sm leading-7 text-[#20235A]/60">
                                                Nehru College of Engineering and
                                                Research Centre is committed to
                                                maintaining transparency and
                                                protecting the interests of
                                                students and parents in all
                                                online payment transactions.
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
