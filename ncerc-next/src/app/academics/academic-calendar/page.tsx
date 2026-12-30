
import type { Metadata } from "next";
import {
    ArrowDownToLine,
    ArrowRight,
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

            <main className="min-h-screen bg-[#FAF7F2]">

                {/* HERO */}
                <section className="relative isolate overflow-hidden bg-[#20235A]">

                    <div className="absolute inset-0 -z-10 overflow-hidden">

                        <div className="absolute inset-0 bg-gradient-to-br from-[#20235A]/95 via-[#20235A]/90 to-[#15183f]/95" />

                        <div className="absolute -right-32 -top-40 h-[500px] w-[500px] rounded-full border border-[#D2B87C]/15" />

                        <div className="absolute -right-20 -top-28 h-[350px] w-[350px] rounded-full border border-[#D2B87C]/10" />

                        <div className="absolute -bottom-48 -left-32 h-[450px] w-[450px] rounded-full bg-white/[0.03] blur-3xl" />

                        <div
                            className="absolute bottom-0 right-0 hidden h-72 w-72 opacity-[0.12] lg:block"
                            style={{
                                backgroundImage:
                                    "radial-gradient(#D2B87C 1px, transparent 1px)",
                                backgroundSize: "18px 18px",
                            }}
                        />
                    </div>

                    <div className="relative mx-auto max-w-[1280px] px-6 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-20">

                        <div className="grid items-end gap-12 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-16">

                            {/* LEFT CONTENT */}
                            <div>

                                <div className="mb-7 flex items-center gap-4">
                                    <span className="h-px w-12 bg-[#D2B87C]" />

                                    <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#D2B87C] sm:text-xs">
                                        Academic Resources
                                    </span>
                                </div>

                                <h1 className="max-w-4xl font-display text-[44px] leading-[1.05] tracking-tight text-white sm:text-[56px] lg:text-[66px]">
                                    Academic

                                    <span className="block text-[#D2B87C]">
                                        Calendar.
                                    </span>
                                </h1>

                                <p className="mt-7 max-w-2xl text-sm leading-7 text-white/65 sm:text-base sm:leading-8">
                                    Stay informed about the academic schedule.
                                    Access and download the semester-wise academic
                                    calendars to keep track of important dates and
                                    planned academic activities.
                                </p>

                                <div className="mt-9 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:gap-4">

                                    <a
                                        href="#semester-calendars"
                                        className="group inline-flex w-full items-center justify-center gap-3 rounded-full bg-[#D2B87C] px-6 py-3.5 text-sm font-semibold text-[#20235A] transition hover:bg-[#C4A96F] sm:w-fit"
                                    >
                                        Explore Calendars

                                        <ArrowRight
                                            size={17}
                                            className="transition-transform group-hover:translate-x-1"
                                        />
                                    </a>

                                    <a
                                        href="#academic-information"
                                        className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/20 px-6 py-3.5 text-sm font-medium text-white transition hover:border-[#D2B87C]/60 hover:text-[#D2B87C] sm:w-fit"
                                    >
                                        Academic Information

                                        <ArrowUpRight size={16} />
                                    </a>

                                </div>

                            </div>

                            {/* RIGHT EDITORIAL STATEMENT */}
                            <div className="max-w-sm border-l-2 border-[#D2B87C] py-2 pl-6 lg:mb-2">

                                <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#D2B87C] sm:text-xs">
                                    Academic Planning
                                </p>

                                <h2 className="mt-5 font-display text-[28px] leading-tight text-white sm:text-[32px]">
                                    Plan ahead.
                                    <span className="block italic text-[#D2B87C]">
                                        Stay on track.
                                    </span>
                                </h2>

                                <p className="mt-5 text-sm leading-7 text-white/50">
                                    Your academic schedule, organised
                                    semester by semester. Access important
                                    dates and stay prepared for every
                                    stage of your academic journey.
                                </p>

                                <div className="mt-7 border-t border-white/10 pt-6">

                                    <div className="flex items-center gap-3">
                                        <CalendarDays
                                            size={19}
                                            className="text-[#D2B87C]"
                                        />

                                        <span className="text-sm text-white/75">
                                            Semester-wise Academic Schedules
                                        </span>
                                    </div>

                                    <p className="mt-5 text-[10px] font-semibold uppercase tracking-[0.22em] text-white/40">
                                        Schedule • Prepare • Progress
                                    </p>

                                </div>

                            </div>

                        </div>

                    </div>
                </section>


                {/* SEMESTER CALENDARS */}
                <section
                    id="semester-calendars"
                    className="relative overflow-hidden bg-[#FAF7F2] py-16 sm:py-20 lg:py-24"
                >

                    <div className="mx-auto max-w-[1280px] px-6 sm:px-8 lg:px-12">

                        {/* SECTION HEADING */}
                        <div className="mb-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">

                            <div>
                                <div className="mb-4 flex items-center gap-3">
                                    <span className="h-px w-9 bg-[#B79A60]" />

                                    <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#9A7B42]">
                                        Academic Downloads
                                    </span>
                                </div>

                                <h2 className="font-display text-3xl leading-tight tracking-tight text-[#20235A] sm:text-4xl lg:text-[42px]">
                                    Semester-wise
                                    <span className="text-[#A88A4E]">
                                        {" "}Calendars.
                                    </span>
                                </h2>

                                <p className="mt-4 max-w-2xl text-sm leading-7 text-[#62616A] sm:text-base">
                                    Select your semester to access its academic
                                    calendar and keep track of important
                                    academic dates and activities.
                                </p>
                            </div>

                            <div className="flex items-center gap-3 border-l-2 border-[#D2B87C] py-1 pl-4">
                                <GraduationCap
                                    size={23}
                                    className="text-[#A88A4E]"
                                />

                                <div>
                                    <p className="text-xs font-semibold text-[#20235A]">
                                        Academic Information
                                    </p>

                                    <p className="mt-1 text-[10px] uppercase tracking-[0.15em] text-[#88858A]">
                                        Official Resources
                                    </p>
                                </div>
                            </div>

                        </div>


                        {/* CALENDAR CARDS */}
                        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">

                            {academicCalendars.map((calendar) => (

                                <article
                                    key={calendar.id}
                                    className="group relative flex flex-col overflow-hidden border border-[#E9E2D7] bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#D2B87C] hover:shadow-[0_18px_45px_rgba(32,35,90,0.08)]"
                                >

                                    {/* Card top accent */}
                                    <div className="h-[3px] w-full bg-[#D2B87C] transition-all duration-300 group-hover:h-1" />

                                    <div className="flex flex-1 flex-col p-6 sm:p-7">

                                        {/* Card header */}
                                        <div className="flex items-center justify-between">

                                            <div className="flex h-12 w-12 items-center justify-center bg-[#F7F2E8] text-[#A88A4E] transition-colors duration-300 group-hover:bg-[#20235A] group-hover:text-[#D2B87C]">
                                                <FileText size={22} />
                                            </div>

                                            <span className="font-display text-4xl text-[#D2B87C]/50">
                                                {calendar.id}
                                            </span>

                                        </div>

                                        {/* Card content */}
                                        <div className="mt-8 flex-1">

                                            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#A88A4E]">
                                                {calendar.semester}
                                            </p>

                                            <h3 className="mt-3 font-display text-2xl leading-tight text-[#20235A] transition-colors group-hover:text-[#9A7B42]">
                                                {calendar.title}
                                            </h3>

                                            <p className="mt-4 text-sm leading-7 text-[#77747A]">
                                                {calendar.description}
                                            </p>

                                        </div>

                                        {/* Download link */}
                                        <div className="mt-8 border-t border-[#EEE9E0] pt-5">

                                            <a
                                                href={calendar.href}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="group/link inline-flex w-full items-center justify-between gap-3 bg-[#20235A] px-5 py-3.5 text-sm font-semibold text-white transition-colors duration-300 hover:bg-[#2D3175] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D2B87C] focus-visible:ring-offset-2"
                                            >
                                                <span className="inline-flex items-center gap-2">
                                                    <ArrowDownToLine
                                                        size={16}
                                                        className="text-[#D2B87C]"
                                                    />

                                                    View Academic Calendar
                                                </span>

                                                <ArrowUpRight
                                                    size={17}
                                                    className="text-[#D2B87C] transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                                                />
                                            </a>

                                        </div>

                                    </div>

                                </article>

                            ))}

                        </div>

                    </div>

                </section>


                {/* ACADEMIC INFORMATION */}
                <section
                    id="academic-information"
                    className="bg-white py-14 sm:py-16"
                >

                    <div className="mx-auto max-w-[1280px] px-6 sm:px-8 lg:px-12">

                        <div className="relative overflow-hidden bg-[#20235A] px-7 py-9 sm:px-10 sm:py-11">

                            {/* Decorative elements */}
                            <div className="absolute -right-20 -top-24 h-64 w-64 rounded-full border border-[#D2B87C]/15" />

                            <div className="absolute -right-10 -top-14 h-44 w-44 rounded-full border border-[#D2B87C]/10" />

                            <div className="absolute bottom-0 left-0 h-48 w-48 rounded-full bg-[#D2B87C]/5 blur-3xl" />

                            <div className="relative flex flex-col gap-7 sm:flex-row sm:items-center">

                                <div className="flex h-14 w-14 shrink-0 items-center justify-center bg-[#D2B87C]/10 text-[#D2B87C]">
                                    <CalendarDays size={26} />
                                </div>

                                <div className="max-w-3xl">

                                    <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#D2B87C]">
                                        Stay Informed
                                    </p>

                                    <h3 className="mt-3 font-display text-2xl text-white sm:text-3xl">
                                        Plan Your Academic Schedule
                                    </h3>

                                    <p className="mt-3 text-sm leading-7 text-white/60">
                                        Refer to the respective semester calendar
                                        for academic dates and scheduled
                                        activities. Keep your academic plans
                                        organised and stay up to date.
                                    </p>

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
