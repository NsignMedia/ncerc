
"use client";

import { useEffect, useRef, useState } from "react";
import Image, { type StaticImageData } from "next/image";
import {
    BookOpen,
    Building2,
    GraduationCap,
    Landmark,
    Users,
    ArrowUpRight,
    type LucideIcon,
} from "lucide-react";

const stats: {
    icon: LucideIcon;
    value: string;
    label: string;
}[] = [
        { icon: Landmark, value: "7", label: "Affiliated Universities" },
        { icon: Users, value: "30000+", label: "Students" },
        { icon: BookOpen, value: "180+", label: "Courses" },
        { icon: GraduationCap, value: "3 Lakh+", label: "Alumni" },
    ];

const institutionsStat = {
    icon: Building2,
    value: "24+",
    label: "Institutions",
};

function AnimatedCounter({
    rawValue,
    trigger,
}: {
    rawValue: string;
    trigger: boolean;
}) {
    const [count, setCount] = useState(0);
    const frameRef = useRef<number | null>(null);

    const match = rawValue.match(/[\d,]+/);
    const target = match
        ? parseInt(match[0].replace(/,/g, ""), 10)
        : 0;

    const prefix = match
        ? rawValue.slice(0, rawValue.indexOf(match[0]))
        : "";

    const suffix = match
        ? rawValue.slice(
            rawValue.indexOf(match[0]) + match[0].length
        )
        : "";

    useEffect(() => {
        if (!trigger || !target) return;

        let startTime: number | null = null;
        const duration = 1400;

        const animate = (timestamp: number) => {
            if (startTime === null) startTime = timestamp;

            const progress = Math.min(
                (timestamp - startTime) / duration,
                1
            );

            const eased = 1 - Math.pow(1 - progress, 3);

            setCount(Math.floor(eased * target));

            if (progress < 1) {
                frameRef.current = requestAnimationFrame(animate);
            } else {
                setCount(target);
            }
        };

        frameRef.current = requestAnimationFrame(animate);

        return () => {
            if (frameRef.current !== null) {
                cancelAnimationFrame(frameRef.current);
            }
        };
    }, [trigger, target]);

    if (!match) return <>{rawValue}</>;

    return (
        <>
            {prefix}
            {trigger ? count.toLocaleString("en-IN") : "0"}
            {suffix}
        </>
    );
}

function StatCard({
    icon: Icon,
    value,
    label,
    visible,
}: {
    icon: LucideIcon;
    value: string;
    label: string;
    visible: boolean;
}) {
    return (
        <div className="group flex min-h-[130px] flex-col justify-between rounded-xl border border-[#20235A]/10 bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#D2B87C]/70 hover:shadow-lg hover:shadow-[#20235A]/[0.06] sm:min-h-[145px] sm:p-6">
            <div className="flex items-center justify-between">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#20235A]/[0.06] text-[#20235A] transition-colors duration-300 group-hover:bg-[#20235A] group-hover:text-[#D2B87C]">
                    <Icon size={19} strokeWidth={1.6} />
                </div>

                <ArrowUpRight
                    size={16}
                    className="text-[#20235A]/25 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#B39455]"
                />
            </div>

            <div className="mt-5">
                <p className="font-display text-3xl font-semibold leading-none text-[#20235A] sm:text-4xl">
                    <AnimatedCounter
                        rawValue={value}
                        trigger={visible}
                    />
                </p>

                <p className="mt-2 text-xs font-medium tracking-wide text-slate-500 sm:text-sm">
                    {label}
                </p>
            </div>
        </div>
    );
}

export default function HighlightsSection({
    image,
}: {
    image: StaticImageData;
}) {
    const sectionRef = useRef<HTMLElement | null>(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const element = sectionRef.current;
        if (!element) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.15 }
        );

        observer.observe(element);

        return () => observer.disconnect();
    }, []);

    const InstitutionsIcon = institutionsStat.icon;

    return (
        <section
            ref={sectionRef}
            className="relative isolate overflow-hidden  lg:flex lg:min-h-[100svh] lg:flex-col lg:justify-center lg:py-8"
        >
            {/* Subtle background details */}
            <div
                aria-hidden
                className="pointer-events-none absolute -right-32 top-0 h-96 w-96 rounded-full border border-[#D2B87C]/20"
            />
            <div
                aria-hidden
                className="pointer-events-none absolute -right-20 top-12 h-72 w-72 rounded-full border border-[#D2B87C]/15"
            />

            <div className="relative mx-auto w-full max-w-[1380px] px-5 py-14 sm:px-8 lg:px-12 lg:py-0">

                {/* Heading */}
                <div className="mb-8 grid gap-5 lg:mb-9 lg:grid-cols-12 lg:items-end lg:gap-12">
                    <div className="lg:col-span-5">
                        <div className="mb-3 flex items-center gap-3">
                            <span className="h-[2px] w-8 bg-[#D2B87C]" />
                            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#9B7B3E]">
                                The NCERC Difference
                            </span>
                        </div>

                        <h2 className="font-display text-3xl font-semibold leading-[1.08] tracking-tight text-[#20235A] sm:text-5xl">
                            Where Excellence Begins.
                            <br />
                            <span className="text-[#B39455]">
                                Where Futures Evolve.
                            </span>
                        </h2>
                    </div>

                    <div className="lg:col-span-7">
                        <p className="max-w-3xl  text-base leading-7 text-slate-600 sm:text-base sm:leading-7">
                            As one of the best autonomous engineering colleges in Kerala, NCERC excels in academic excellence, innovation and research with strong industry connections. Our powerful network connection offers internships, industrial visits and placement opportunities, which prepare students for professional success. Our goal is not limited to academic excellence; we want our students to strive towards a better future with strong roots in ethical values. This nurtures socially responsible individuals capable of making a meaningful difference in society.
                        </p>
                    </div>
                </div>

                {/* Main layout */}
                <div className="grid gap-6 lg:grid-cols-12 lg:items-stretch lg:gap-7">

                    {/* Smaller campus image */}
                    <div className="relative min-h-[280px] overflow-hidden rounded-xl lg:col-span-4 lg:min-h-[390px]">
                        <Image
                            src={image}
                            alt="NCERC Campus"
                            fill
                            priority
                            sizes="(max-width: 1024px) 100vw, 34vw"
                            className="object-cover transition-transform duration-700 hover:scale-105"
                        />

                        <div className="absolute inset-0 bg-gradient-to-t from-[#15183C]/85 via-transparent to-[#15183C]/10" />

                        <div className="absolute left-5 top-5">
                            <span className="rounded-full border border-white/30 bg-white/10 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-md">
                                NCERC at a glance
                            </span>
                        </div>

                        <div className="absolute bottom-0 left-0 p-6 sm:p-7">
                            <span className="mb-3 block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D2B87C]">
                                Learn. Lead. Transform.
                            </span>

                            <h3 className="font-display text-3xl font-semibold leading-tight text-white sm:text-4xl">
                                Shaping ideas.
                                <br />
                                Inspiring futures.
                            </h3>
                        </div>
                    </div>

                    {/* Statistics area */}
                    <div className="flex flex-col gap-5 lg:col-span-8">

                        <div className="grid flex-1 gap-4 sm:grid-cols-2 lg:gap-5  ">
                            {stats.map((stat) => (
                                <StatCard
                                    key={stat.label}
                                    icon={stat.icon}
                                    value={stat.value}
                                    label={stat.label}
                                    visible={isVisible}
                                />
                            ))}
                        </div>

                        {/* Institutions strip */}
                        <div className="flex items-center justify-between rounded-xl border border-[#D2B87C]/40 bg-white px-5 py-4 sm:px-7 sm:py-5">
                            <div className="flex items-center gap-4">
                                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#20235A] text-[#D2B87C]">
                                    <InstitutionsIcon
                                        size={21}
                                        strokeWidth={1.6}
                                    />
                                </div>

                                <div>
                                    <p className="text-xs font-semibold  text-left tracking-[0.16em] text-slate-500">
                                        A strong educational network
                                    </p>
                                    <p className="mt-1 text-sm font-medium text-[#20235A]">
                                        Institutions
                                    </p>
                                </div>
                            </div>

                            <p className="font-display text-3xl font-semibold text-[#20235A] sm:text-4xl">
                                <AnimatedCounter
                                    rawValue={institutionsStat.value}
                                    trigger={isVisible}
                                />
                            </p>
                        </div>
                    </div>
                </div>

                {/* Footer detail */}
                <div className="mt-7 hidden items-center justify-between border-t border-[#20235A]/10 pt-4 lg:flex">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-400">
                        Nehru College of Engineering and Research Centre
                    </span>

                    <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#9B7B3E]">
                        A legacy of excellence
                    </span>
                </div>
            </div>
        </section>
    );
}