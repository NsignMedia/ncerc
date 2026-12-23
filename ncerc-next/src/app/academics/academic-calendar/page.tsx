
import type { Metadata } from "next";
import {
    ArrowDownToLine,
    ArrowUpRight,
    CalendarDays,
    FileText,
    GraduationCap,
} from "lucide-react";

import SiteHeader from "@/components/header/SiteHeader";
import FooterSection from "@/components/home/FooterSection";
import { asset } from "@/lib/asset";

export const metadata: Metadata = {
    title: "Academic Calendar | NCERC",
    description:
        "View and download the NCERC academic calendars for Semester 2, Semester 3 and Semester 4.",
    keywords: [
        "NCERC academic calendar",
        "academic calendar NCERC",
        "Semester 2 calendar",
        "Semester 3 calendar",
        "Semester 4 calendar",
        "Nehru College of Engineering and Research Centre",
    ],
    alternates: {
        canonical: "/academics/academic-calendar",
    },
    openGraph: {
        title: "Academic Calendar | NCERC",
        description:
            "Access the academic calendars and important academic schedules at NCERC.",
        url: "/academics/academic-calendar",
        type: "website",
    },
    robots: {
        index: true,
        follow: true,
    },
};

const academicCalendars = [
    {
        id: "04",
        semester: "Semester 4",
        title: "Academics Calendar Sem4",
        description:
            "Access the academic calendar for Semester 4, including important academic dates and schedules.",
        href: asset(
            "/documents/downloads/academic-calendar/academic-cal-S4.pdf"
        ),
    },
    {
        id: "03",
        semester: "Semester 3",
        title: "Academics Calendar Sem3",
        description:
            "View the academic calendar for Semester 3 and keep track of scheduled academic activities.",
        href: asset(
            "/documents/downloads/academic-calendar/academic-cal-S3.pdf"
        ),
    },
    {
        id: "02",
        semester: "Semester 2",
        title: "Academics Calendar Sem2",
        description:
            "Download the Semester 2 academic calendar for important dates and academic planning.",
        href: asset(
            "/documents/downloads/academic-calendar/academic-cal-S2.pdf"
        ),
    },
];

export default function AcademicCalendarPage() {
    return (
        <>
            <SiteHeader />

            <main className="min-h-screen bg-[#FAF8F3]">
                {/* Hero */}
                <section className="relative isolate overflow-hidden bg-[#20235A]">
                    <div className="absolute inset-0 -z-10 overflow-hidden">
                        <div className="absolute -right-24 -top-32 h-96 w-96 rounded-full bg-[#D2B87C]/15 blur-3xl" />
                        <div className="absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-[#D2B87C]/10 blur-3xl" />
                        <div className="absolute inset-0 bg-gradient-to-r from-[#10213b] via-[#10213b]/95 to-[#20235A]/80" />
                    </div>

                    <div className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-12 lg:py-24">
                        <div className="max-w-3xl">
                            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#D2B87C]/40 bg-[#D2B87C]/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#D2B87C]">
                                <CalendarDays className="h-4 w-4" />
                                Academic Resources
                            </div>

                            <h1 className="text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
                                Academic{" "}
                                <span className="text-[#D2B87C]">
                                    Calendar
                                </span>
                            </h1>

                            <div className="mt-6 h-1 w-20 rounded-full bg-[#D2B87C]" />

                            <p className="mt-7 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
                                Stay informed about the academic schedule.
                                Access and download the semester-wise academic
                                calendars to keep track of important dates and
                                planned academic activities.
                            </p>
                        </div>
                    </div>
                </section>

                {/* Calendar Downloads */}
                <section className="mx-auto max-w-7xl px-6 py-16 sm:px-8 lg:px-12 lg:py-20">
                    <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
                        <div>
                            <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#A88A4E]">
                                Downloads
                            </span>

                            <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#10213b] sm:text-4xl">
                                Semester-wise Calendars
                            </h2>

                            <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
                                Select your semester to view or download its
                                academic calendar.
                            </p>
                        </div>

                        <div className="inline-flex w-fit items-center gap-2 rounded-full border border-[#D2B87C]/50 bg-white px-4 py-2 text-sm font-medium text-[#10213b] shadow-sm">
                            <GraduationCap className="h-4 w-4 text-[#A88A4E]" />
                            Academic Information
                        </div>
                    </div>

                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {academicCalendars.map((calendar) => (
                            <article
                                key={calendar.id}
                                className="group relative flex flex-col overflow-hidden rounded-2xl border border-[#E8E1D3] bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#D2B87C] hover:shadow-xl"
                            >
                                <div className="absolute right-0 top-0 h-28 w-28 rounded-bl-full bg-[#D2B87C]/10 transition-colors duration-300 group-hover:bg-[#D2B87C]/25" />

                                <div className="relative flex items-start justify-between">
                                    <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#D2B87C]/20 text-[#10213b] transition-all duration-300 group-hover:bg-[#D2B87C]">
                                        <FileText className="h-7 w-7" />
                                    </div>

                                    <span className="text-3xl font-bold tracking-tight text-[#D2B87C]/50">
                                        {calendar.id}
                                    </span>
                                </div>

                                <div className="relative mt-8 flex-1">
                                    <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#A88A4E]">
                                        {calendar.semester}
                                    </span>

                                    <h3 className="mt-2 text-xl font-bold text-[#10213b] transition-colors group-hover:text-[#8C713B]">
                                        {calendar.title}
                                    </h3>

                                    <p className="mt-3 min-h-14 text-sm leading-7 text-slate-600">
                                        {calendar.description}
                                    </p>
                                </div>

                                <div className="mt-7 border-t border-[#F0EBE2] pt-5">
                                    <a
                                        href={calendar.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#D2B87C] px-5 py-3 text-sm font-semibold text-[#10213b] transition-all duration-300 hover:bg-[#C3A568] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D2B87C] focus-visible:ring-offset-2"
                                    >
                                        <ArrowDownToLine className="h-4 w-4" />
                                        View Academic Calendar
                                        <ArrowUpRight className="ml-auto h-4 w-4" />
                                    </a>
                                </div>
                            </article>
                        ))}
                    </div>
                </section>

                {/* Supporting Note */}
                <section className="mx-auto max-w-7xl px-6 pb-16 sm:px-8 lg:px-12">
                    <div className="relative overflow-hidden rounded-2xl border border-[#D2B87C]/30 bg-[#10213b] p-7 sm:p-9">
                        <div className="absolute -right-12 -top-16 h-48 w-48 rounded-full bg-[#D2B87C]/10 blur-2xl" />

                        <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center">
                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#D2B87C]/15 text-[#D2B87C]">
                                <CalendarDays className="h-6 w-6" />
                            </div>

                            <div>
                                <h3 className="text-lg font-bold text-white">
                                    Plan Your Academic Schedule
                                </h3>

                                <p className="mt-1 text-sm leading-7 text-slate-300">
                                    Refer to the respective semester calendar
                                    for academic dates and scheduled
                                    activities.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            <FooterSection />
        </>
    );
}