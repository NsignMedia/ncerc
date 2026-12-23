
import Image from "next/image";
import Link from "next/link";
import {
    ArrowUpRight,
    Briefcase,
    Cpu,
    GraduationCap,
    MonitorSmartphone,
} from "lucide-react";

import btechImage from "../../../public/images/courses/btech.png";
import mtechImage from "../../../public/images/courses/mtech.png";
import mcaImage from "../../../public/images/courses/mca.png";
import mbaImage from "../../../public/images/courses/mba.png";

const courses = [
    {
        index: "01",
        image: btechImage,
        icon: Cpu,
        title: "B.Tech",
        subtitle: "Bachelor of Technology",
        description:
            "Designed to develop industry-ready engineering professionals equipped for tomorrow's challenges through career-focused undergraduate programmes at one of the best B.Tech colleges in Kerala.",
        href: "/courses",
        panel: "bg-navy-950",
    },
    {
        index: "02",
        image: mtechImage,
        icon: GraduationCap,
        title: "M.Tech",
        subtitle: "Master of Technology",
        description:
            "Strengthen your technical expertise through specialised postgraduate programmes, advanced research and innovation-driven learning at one of the top engineering colleges in Kerala.",
        href: "/courses",
        panel: "bg-emerald-900",
    },
    {
        index: "03",
        image: mcaImage,
        icon: MonitorSmartphone,
        title: "MCA",
        subtitle: "Master of Computer Applications",
        description:
            "Build advanced computing skills and technological proficiency through a career-oriented MCA programme that prepares you for rising opportunities in software development, IT systems and digital innovation.",
        href: "/mca",
        panel: "bg-blue-900",
    },
    {
        index: "04",
        image: mbaImage,
        icon: Briefcase,
        title: "MBA",
        subtitle: "Master of Business Administration",
        description:
            "Develop essential leadership, strategic management and entrepreneurial skills through a career-oriented MBA programme engineered to prepare future business leaders for dynamic industry demands.",
        href: "/mba",
        panel: "bg-navy-950",
    },
];

export default function CourseSection() {
    return (
        <section className="relative min-h-screen overflow-hidden bg-[#faf7f2] py-24">
            {/* Dotted grid accent */}
            <div
                aria-hidden
                className="pointer-events-none absolute left-10 top-10 hidden h-28 w-28 lg:block"
                style={{
                    backgroundImage:
                        "radial-gradient(currentColor 1.5px, transparent 1.5px)",
                    backgroundSize: "14px 14px",
                    color: "#d9a441",
                    opacity: 0.4,
                }}
            />

            {/* Building line-art */}
            <svg
                aria-hidden
                viewBox="0 0 400 260"
                className="pointer-events-none absolute bottom-0 right-0 hidden h-56 w-auto text-gold-500/20 lg:block"
                fill="none"
            >
                <path
                    d="M40 260V90h60V60h40v30h60v40h40v40h60v100"
                    stroke="currentColor"
                    strokeWidth="1.5"
                />
                <path
                    d="M100 90h40M100 130h40M100 170h40M160 130h40M160 170h40M220 170h40"
                    stroke="currentColor"
                    strokeWidth="1.5"
                />
            </svg>

            <div className="relative mx-auto flex min-h-[calc(100vh-12rem)] max-w-8xl flex-col justify-center px-6">

                {/* Heading and introduction */}
                <div className="mx-auto w-full max-w-5xl">
                    <div className="flex items-center justify-center gap-3">
                        <span className="h-px w-10 bg-gold-500" />

                        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-500">
                            Where Ambition Begins
                        </span>

                        <span className="h-px w-10 bg-gold-500" />
                    </div>

                    <h2 className="mt-4 text-center font-display text-4xl font-semibold leading-tight text-navy-950 sm:text-5xl">
                        Explore. Experience. Excel.
                    </h2>

                    <div className="mx-auto my-6 h-1 w-16 bg-gold-500" />

                    <p className="text-base leading-relaxed text-slate-600">
                        Explore a wide range of academic programmes at NCERC, from career-focused B.Tech courses to advanced M.Tech, MBA and MCA programmes. Find opportunities to build technical expertise, strengthen professional skills and prepare for a successful future at one of the best engineering colleges in Thrissur.
                    </p>
                </div>

                {/* Course cards */}
                <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {courses.map(
                        ({
                            index,
                            image,
                            title,
                            subtitle,
                            description,
                            href,
                            panel,
                        }) => (
                            <Link
                                key={title}
                                href={href}
                                aria-label={`Explore ${title} - ${subtitle}`}
                                className="group relative flex flex-col overflow-hidden rounded-xl shadow-lg shadow-navy-950/10 outline-none transition-all duration-500 hover:-translate-y-2 hover:shadow-xl hover:shadow-navy-950/20 focus-visible:ring-2 focus-visible:ring-gold-500 focus-visible:ring-offset-4"
                            >
                                {/* Image */}
                                <div className="relative h-56 w-full overflow-hidden">
                                    <Image
                                        src={image}
                                        alt={`${title} - ${subtitle}`}
                                        fill
                                        sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                                    />

                                    {/* Image overlay */}
                                    <div className="absolute inset-0 bg-navy-950/0 transition-colors duration-500 group-hover:bg-navy-950/10" />

                                    {/* Diagonal bottom accent */}
                                    <div
                                        aria-hidden
                                        className={`absolute inset-x-0 bottom-0 h-10 ${panel}`}
                                        style={{
                                            clipPath:
                                                "polygon(0 100%, 100% 40%, 100% 100%)",
                                        }}
                                    />

                                    <span
                                        aria-hidden
                                        className="absolute inset-x-0 bottom-[38px] h-[2px] bg-gold-500/80"
                                    />

                                    {/* Hover arrow */}
                                    <div className="absolute right-4 top-4 flex h-9 w-9 translate-y-2 items-center justify-center rounded-full bg-white text-navy-950 opacity-0 shadow-lg transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                                        <ArrowUpRight size={18} />
                                    </div>
                                </div>

                                {/* Content panel */}
                                <div
                                    className={`relative flex flex-1 flex-col px-6 pb-6 pt-10 text-white ${panel}`}
                                >
                                    <h3 className="font-display text-2xl font-semibold transition-colors duration-300 group-hover:text-gold-400">
                                        {title}
                                    </h3>

                                    <p className="mt-1 text-xs text-left font-semibold uppercase tracking-wider text-gold-400">
                                        {subtitle}
                                    </p>

                                    <span className="mt-3 h-px w-8 bg-white/30 transition-all duration-300 group-hover:w-14 group-hover:bg-gold-400" />

                                    <p className="mt-4 flex-1 text-justify text-sm leading-relaxed text-white/75 [text-justify:inter-word] hyphens-auto">
                                        {description}
                                    </p>

                                    {/* Card footer */}
                                    <div className="mt-6 flex items-end justify-between">
                                        <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gold-400 transition-all duration-300 group-hover:gap-3">
                                            Explore Programme
                                            <ArrowUpRight size={15} />
                                        </span>

                                        <span className="font-display text-3xl font-semibold text-white/10">
                                            {index}
                                        </span>
                                    </div>
                                </div>
                            </Link>
                        )
                    )}
                </div>
            </div>
        </section>
    );
}