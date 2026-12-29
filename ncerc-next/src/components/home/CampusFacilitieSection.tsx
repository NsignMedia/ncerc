
import Image from "next/image";
import Link from "next/link";
import {
    ArrowRight,
    BookOpen,
    Dumbbell,
    FlaskConical,
    GraduationCap,
    Home,
    Users,
    UtensilsCrossed,
} from "lucide-react";

import CampusImage from "../../../public/images/campus_two.png";

const facilities = [
    {
        icon: GraduationCap,
        label: "Academic Facilities",
    },
    {
        icon: FlaskConical,
        label: "Advanced Laboratories",
    },
    {
        icon: BookOpen,
        label: "Central Library",
    },
    {
        icon: Home,
        label: "Comfortable Hostels",
    },
    {
        icon: Dumbbell,
        label: "Sports & Fitness",
    },
    {
        icon: Users,
        label: "Student Activity Spaces",
    },
    {
        icon: UtensilsCrossed,
        label: "Campus\nAmenities",
    },
];

export const CampusFacilitieSection = () => {
    return (
        <section className="relative m-0 overflow-hidden bg-white p-0">

            {/* Faint building line art */}
            <svg
                aria-hidden="true"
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

            {/* Main container */}
            <div className="relative z-10 mx-auto grid max-w-[1536px] grid-cols-1 items-center gap-12 px-5 py-12 sm:px-8 sm:py-14 lg:grid-cols-2 lg:gap-16 lg:px-12 lg:py-20 xl:px-16">

                {/* Image */}
                <div className="relative m-0 p-0">

                    {/* Dotted grid accent */}
                    <div
                        aria-hidden="true"
                        className="absolute -bottom-5 -left-5 hidden h-24 w-24 sm:block"
                        style={{
                            backgroundImage:
                                "radial-gradient(currentColor 1.5px, transparent 1.5px)",
                            backgroundSize: "10px 10px",
                            color: "#d9a441",
                        }}
                    />

                    {/* Corner brackets */}
                    <span
                        aria-hidden="true"
                        className="absolute -left-4 -top-4 hidden h-16 w-16 rounded-tl-3xl border-l-2 border-t-2 border-gold-500 sm:block"
                    />

                    <span
                        aria-hidden="true"
                        className="absolute -bottom-4 -right-4 hidden h-16 w-16 rounded-br-3xl border-b-2 border-r-2 border-gold-500 sm:block"
                    />

                    {/* Campus image */}
                    <div className="relative h-[280px] w-full overflow-hidden rounded-2xl shadow-xl sm:h-[380px] sm:rounded-[28px] lg:h-[480px]">
                        <Image
                            src={CampusImage}
                            alt="Students relaxing on the NCERC campus"
                            fill
                            priority
                            sizes="(min-width: 1280px) 45vw, (min-width: 1024px) 50vw, 100vw"
                            className="object-cover"
                        />
                    </div>
                </div>

                {/* Content */}
                <div className="m-0 min-w-0 p-0">

                    {/* Section label */}
                    <div className="mb-5 flex items-center gap-3">
                        <span className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-gold-500">
                            Campus Facilities
                        </span>

                        <span className="h-px w-12 bg-gold-500" />
                    </div>

                    {/* Heading */}
                    <h2 className="font-display text-4xl font-semibold leading-tight text-navy-950 sm:text-5xl">
                        A Campus Designed
                        <br />
                        for Excellence
                    </h2>

                    {/* Decorative underline */}
                    <div className="my-6 h-1 w-16 bg-gold-500" />

                    {/* Description */}
                    <p className="max-w-xl font-sans  text-base leading-7 text-slate-600 sm:text-base sm:leading-relaxed">
                        Recognised as one of the Best engineering colleges in Kerala, NCERC offers a modern,
                        student-friendly campus designed to make learning rewarding. Whether you are exploring
                        B.Tech colleges in Kerala or comparing NAAC accredited engineering colleges in Kerala,
                        NCERC offers a vibrant campus experience.
                    </p>

                    {/* Responsive facilities grid */}
                    <div className="mt-8 grid w-full grid-cols-2 gap-x-2 gap-y-8 sm:grid-cols-3 sm:gap-x-4 sm:gap-y-9 lg:grid-cols-4 lg:gap-x-2 lg:gap-y-8">

                        {facilities.map(({ icon: Icon, label }, index) => {
                            const isLastInRow =
                                index % 4 === 3;

                            return (
                                <div
                                    key={label}
                                    className={`
                                        flex min-w-0 flex-col
                                        items-center justify-start
                                        px-1 text-center
                                        sm:px-2
                                        lg:px-2
                                        ${!isLastInRow && index !== facilities.length - 1
                                            ? "lg:border-r lg:border-slate-200"
                                            : ""
                                        }
                                    `}
                                >
                                    <Icon
                                        size={28}
                                        strokeWidth={1.5}
                                        className="shrink-0 text-gold-500 sm:h-8 sm:w-8"
                                    />

                                    <p className="m-0 mt-3 w-full whitespace-pre-line break-words font-sans text-xs text-center font-semibold leading-snug text-navy-950 sm:text-sm">
                                        {label}
                                    </p>
                                </div>
                            );
                        })}
                    </div>

                    {/* CTA */}
                    {/* <Link
                        href="https://newdemo.ncerc.ac.in/360/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group mt-8 inline-flex items-center text-center gap-2 border-b-2 border-gold-500 pb-1 font-sans text-xs font-semibold uppercase tracking-wide text-gold-500 transition-all duration-300 hover:text-gold-400 sm:mt-7 sm:text-sm"
                    >
                        <span className="text-center">Explore Campus</span>

                        <ArrowRight
                            size={16}
                            className="transition-transform duration-300 group-hover:translate-x-1"
                        />
                    </Link> */}

                </div>
            </div>
        </section>
    );
};

export default CampusFacilitieSection;