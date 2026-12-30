import SiteHeader from '@/components/header/SiteHeader'
import FooterSection from '@/components/home/FooterSection'
import {
    ArrowUpRight,
    ClipboardCheck,
    FileText,
    GraduationCap,
    ShieldCheck,
} from "lucide-react";


const page = () => {
    return (
        <>
            <SiteHeader />

            <main className="overflow-hidden bg-[#FAF7F2] text-[#1E1917]">

                {/* =====================================================
                    HERO
                ====================================================== */}
             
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
                    Autonomous
                    <span className="block text-[#D2B87C]">
                        Examination Cell.
                    </span>
                </h1>

                <div
                    aria-hidden="true"
                    className="mt-6 h-px w-20 bg-[#D2B87C]"
                />

                <p className="m-0 mt-6 max-w-2xl text-base leading-8 text-white/70 sm:text-lg">
                    An academic examination framework dedicated to
                    maintaining transparency, efficiency and integrity
                    throughout the examination process at NCERC.
                </p>

                {/* Hero Button */}
                <div className="mt-8 flex w-full flex-col gap-3 sm:mt-10 sm:w-auto sm:flex-row sm:flex-wrap">

                    <a
                        href="/academics/controller-of-examination"
                     
                        rel="noopener noreferrer"
                        className="inline-flex w-full items-center justify-center gap-3 border border-[#D2B87C] bg-[#D2B87C] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-[#20235A] transition hover:bg-white sm:w-fit"
                    >
                        Controller of Examination

                        <ArrowUpRight className="h-4 w-4" />
                    </a>

                    <div className="inline-flex w-full items-center justify-center gap-2 border border-white/15 px-5 py-3.5 text-xs font-medium uppercase tracking-[0.12em] text-white/55 sm:w-fit">

                        <ShieldCheck className="h-4 w-4 text-[#D2B87C]" />

                        Academic Administration

                    </div>

                </div>

            </div>

            {/* Hero Statement */}
            <div className="max-w-sm border-l-2 border-[#D2B87C] py-2 pl-6">

                <p className="m-0 text-xs font-semibold uppercase tracking-[0.16em] text-[#D2B87C]">
                    Examination Governance
                </p>

                <h2 className="m-0 mt-4 font-serif text-[30px] font-normal leading-tight text-white">
                    Transparency.
                    <br />
                    Integrity.
                    <span className="block italic text-[#D2B87C]">
                        Excellence.
                    </span>
                </h2>

                <p className="m-0 mt-4 max-w-[260px] text-sm leading-[1.9] text-white/70">
                    Upholding academic standards through fair evaluation,
                    responsible administration and reliable examination
                    practices.
                </p>

            </div>

        </div>

    </div>

</section>



                {/* =====================================================
                    INTRODUCTION
                ====================================================== */}
                <section className="border-b border-[#20235A]/10 bg-[#FAF7F2]">

                    <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-6 sm:py-16 lg:grid-cols-[0.8fr_1.2fr] lg:px-8 lg:py-24">

                        <div>

                            <span className="text-xs font-semibold uppercase tracking-[0.24em] text-[#8F7746]">
                                Examination Cell
                            </span>


                            <h2 className="mt-4 max-w-xl font-display text-4xl leading-tight tracking-tight text-[#20235A] sm:text-5xl">
                                Ensuring a structured and transparent examination process.
                            </h2>

                        </div>


                        <div className="max-w-2xl lg:pt-7">

                            <p className="text-base leading-8 text-[#1E1917]/65">
                                The Autonomous Examination Cell supports the academic
                                examination system of NCERC by facilitating an organised,
                                transparent and efficient examination process for students
                                and academic departments.
                            </p>


                            <p className="mt-5 text-base leading-8 text-[#1E1917]/65">
                                Students can access the Controller of Examination section for
                                examination-related information, academic procedures and
                                official updates.
                            </p>

                        </div>

                    </div>

                </section>


                {/* =====================================================
                    EXAMINATION FEATURES
                ====================================================== */}
                <section className="bg-white py-16 sm:py-20 lg:py-28">

                    <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">

                        <div className="max-w-2xl">

                            <span className="text-xs font-semibold uppercase tracking-[0.24em] text-[#8F7746]">
                                Academic Administration
                            </span>


                            <h2 className="mt-4 font-display text-4xl leading-tight text-[#20235A] sm:text-5xl">
                                Supporting academic excellence through examination.
                            </h2>

                        </div>


                        <div className="mt-14 grid gap-px border border-[#20235A]/10 bg-[#20235A]/10 md:grid-cols-3">

                            {/* =================================================
                                CARD 01
                            ================================================== */}
                            <div className="bg-white p-8 transition hover:bg-[#FAF7F2] lg:p-10">

                                <div className="flex h-12 w-12 items-center justify-center border border-[#D2B87C]/60 text-[#8F7746]">

                                    <ClipboardCheck className="h-5 w-5" />

                                </div>


                                <span className="mt-8 block text-xs font-bold tracking-[0.16em] text-[#8F7746]">
                                    01
                                </span>


                                <h3 className="mt-3 font-display text-2xl text-[#20235A]">
                                    Examination Management
                                </h3>


                                <p className="mt-4 text-sm leading-7 text-[#1E1917]/65">
                                    A structured examination framework supporting the smooth
                                    administration of academic assessments.
                                </p>

                            </div>


                            {/* =================================================
                                CARD 02
                            ================================================== */}
                            <div className="bg-white p-8 transition hover:bg-[#FAF7F2] lg:p-10">

                                <div className="flex h-12 w-12 items-center justify-center border border-[#D2B87C]/60 text-[#8F7746]">

                                    <ShieldCheck className="h-5 w-5" />

                                </div>


                                <span className="mt-8 block text-xs font-bold tracking-[0.16em] text-[#8F7746]">
                                    02
                                </span>


                                <h3 className="mt-3 font-display text-2xl text-[#20235A]">
                                    Transparency
                                </h3>


                                <p className="mt-4 text-sm leading-7 text-[#1E1917]/65">
                                    Examination procedures are supported by an organised
                                    academic system focused on fairness and accountability.
                                </p>

                            </div>


                            {/* =================================================
                                CARD 03
                            ================================================== */}
                            <div className="bg-white p-8 transition hover:bg-[#FAF7F2] lg:p-10">

                                <div className="flex h-12 w-12 items-center justify-center border border-[#D2B87C]/60 text-[#8F7746]">

                                    <GraduationCap className="h-5 w-5" />

                                </div>


                                <span className="mt-8 block text-xs font-bold tracking-[0.16em] text-[#8F7746]">
                                    03
                                </span>


                                <h3 className="mt-3 font-display text-2xl text-[#20235A]">
                                    Student Support
                                </h3>


                                <p className="mt-4 text-sm leading-7 text-[#1E1917]/65">
                                    Providing students with access to official examination
                                    information and academic procedures.
                                </p>

                            </div>

                        </div>

                    </div>

                </section>


                {/* =====================================================
                    CONTROLLER OF EXAMINATION
                ====================================================== */}
                <section className="border-y border-[#20235A]/10 bg-[#F2EFE8]">

                    <div className="mx-auto max-w-7xl px-5 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-28">

                        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">

                            {/* Left */}
                            <div>

                                <span className="text-xs font-semibold uppercase tracking-[0.24em] text-[#8F7746]">
                                    Official Resource
                                </span>


                                <h2 className="mt-4 font-display text-4xl leading-tight text-[#20235A] sm:text-5xl">
                                    Controller of Examination
                                </h2>

                            </div>


                            {/* Right */}
                            <div className="border border-[#20235A]/10 bg-white p-7 sm:p-9 lg:p-10">

                                <div className="flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">

                                    <div className="flex items-start gap-5">

                                        <div className="flex h-14 w-14 shrink-0 items-center justify-center bg-[#20235A] text-[#D2B87C]">

                                            <FileText className="h-6 w-6" />

                                        </div>


                                        <div>

                                            <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#8F7746]">
                                                Official Information
                                            </span>


                                            <h3 className="mt-2 font-display text-2xl text-[#20235A]">
                                                Controller of Examination
                                            </h3>


                                            <p className="mt-2 max-w-xl text-sm leading-7 text-[#1E1917]/65">
                                                Access the official Controller of Examination section
                                                for examination-related information and updates.
                                            </p>

                                        </div>

                                    </div>


                                    <a
                                        href="/academics/controller-of-examination"
                                       
                                        rel="noopener noreferrer"
                                        className="inline-flex shrink-0 items-center justify-center gap-2 border border-[#20235A] px-5 py-3 text-xs font-bold uppercase tracking-[0.12em] text-[#20235A] transition hover:bg-[#20235A] hover:text-white"
                                    >
                                        Visit Page

                                        <ArrowUpRight className="h-4 w-4" />

                                    </a>

                                </div>

                            </div>

                        </div>

                    </div>

                </section>


              
            </main>


            <FooterSection />

        </>
    )
}

export default page
