import type { ReactNode } from "react";
import type { Metadata } from "next";
import {
  ArrowRight,
  BookOpen,
  GraduationCap,
  Leaf,
  Sun,
  Zap, Cpu
} from "lucide-react";
import Image from "next/image";
import { asset } from "@/lib/asset";
import SiteHeader from "@/components/header/SiteHeader";
import FooterSection from "@/components/home/FooterSection";

export const metadata: Metadata = {
  title: "Top M.Tech Energy Systems in Kerala | M.Tech Energy Systems Colleges in Kerala",

  description:
    "NCERC is the best M.Tech Energy Systems in Kerala , with advanced learning in renewable energy, solar energy, power systems, energy management and sustainable technologies.",

  keywords: [
    "M.Tech in Energy Systems",
    "M.Tech Colleges for Energy Systems",
    "Best M.Tech in Energy Systems",
    "Energy Engineering Colleges Kerala",
    "M.Tech Energy Systems in Kerala",
    "Best college for Energy Systems in kerala",
  ],

  alternates: {
    canonical: "https://ncerc.ac.in/energy-system",
  },

  openGraph: {
    title:
      "Top M.Tech Energy Systems in Kerala | M.Tech Energy Systems Colleges in Kerala",
    description:
      "NCERC is the best M.Tech Energy Systems in Kerala, with advanced learning in renewable energy, solar energy, power systems, energy management and sustainable technologies.",
    url: "https://ncerc.ac.in/energy-system",
    siteName: "Nehru College of Engineering and Research Centre",
    locale: "en_IN",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title:
      "Top M.Tech Energy Systems in Kerala | M.Tech Energy Systems Colleges in Kerala",
    description:
      "NCERC is the best M.Tech Energy Systems in Kerala, with advanced learning in renewable energy, solar energy, power systems, energy management and sustainable technologies.",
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
const courseContentLeft: string[] = [
  "Applied Mathematics",
  "Advanced Thermodynamics",
  "Advanced Water Power Technology",
  "Electro-Mechanical Energy Conversion",
  "Solar Energy Technology",
  "Renewable Energy Resources",
];

const courseContentRight: string[] = [
  "Environmental Consequences of Energy Production",
  "Energy Conservation Technology",
  "Power System Planning and Management",
  "Design of Integrated Energy Management Systems",
  "Seminar",
  "Project Work",
];

const quickHighlights = [
  {
    number: "01",
    title: "Energy Resources",
    description:
      "Exploiting the various energy resources to meet the growing per capita electrical energy need.",
    icon: Zap,
  },
  {
    number: "02",
    title: "Environmental Awareness",
    description:
      "Giving due consideration to the environmental consequences of energy production.",
    icon: Leaf,
  },
  {
    number: "03",
    title: "Energy Management",
    description:
      "Developing the human resources needed for energy management, research and development.",
    icon: Sun,
  },
];

const heroTopics: string[] = [
  "Solar Energy Technology",
  "Renewable Energy Resources",
  "Energy Conservation Technology",
  "Integrated Energy Management Systems",
];

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: ReactNode;
  description?: string;
}) {
  return (
    <div className="mb-10">
      <div className="mb-5 flex items-center gap-3">
        <span className="h-px w-9 bg-[#8F7746]" />

        <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#8F7746] sm:text-xs">
          {eyebrow}
        </p>
      </div>

      <h2 className="font-serif text-4xl font-normal leading-[1.12] tracking-[-0.025em] text-[#20235A] sm:text-5xl lg:text-[52px]">
        {title}
      </h2>

      {description && (
        <p className="mt-5 max-w-2xl text-sm leading-7 text-[#1E1917]/65 sm:text-base sm:leading-8">
          {description}
        </p>
      )}
    </div>
  );
}

function CourseList({
  items,
  startIndex,
}: {
  items: string[];
  startIndex: number;
}) {
  return (
    <div className="space-y-3">
      {items.map((item, index) => (
        <article
          key={item}
          className="group border border-[#20235A]/10 bg-white p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#D2B87C] sm:p-6"
        >
          <div className="flex items-center gap-4 sm:gap-5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center bg-[#20235A] text-[10px] font-semibold text-[#D2B87C]">
              {String(startIndex + index + 1).padStart(2, "0")}
            </div>

            <h3 className="min-w-0 font-serif text-lg leading-snug text-[#20235A] sm:text-xl">
              {item}
            </h3>
          </div>

          <div className="mt-5 h-px w-12 bg-[#D2B87C] transition-all duration-300 group-hover:w-full" />
        </article>
      ))}
    </div>
  );
}

export default function EnergySystemPage() {
  return (
    <>
      <SiteHeader />

      <main className="min-h-screen bg-[#FAF7F2] text-[#1E1917]">
        {/* HERO */}

        <section className="relative overflow-hidden bg-[#20235A] text-white">
          <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16">
            <div className="grid min-h-[720px] items-stretch lg:grid-cols-[1fr_0.82fr]">

              {/* Hero Content */}
              <div className="flex flex-col justify-center py-20 lg:py-28 lg:pr-16">
                <div className="mb-8 flex flex-wrap items-center gap-4">
                  <span className="h-px w-12 bg-[#D2B87C]" />

                  <span className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#D2B87C]">
                    M.Tech. in Energy Systems
                  </span>
                </div>

                <h1 className="max-w-4xl font-serif text-[46px] leading-[0.97] tracking-[-0.035em] sm:text-[60px] lg:text-[70px] xl:text-[78px]">
                  Energy
                  <span className="block text-[#D2B87C]">
                    Systems
                  </span>
                </h1>

                <p className="mt-5 max-w-xl !text-left text-[14px] !text-left font-semibold uppercase tracking-[0.14em] text-white/50">
                  Energy • Engineering  • Research & Development
                </p>

                <p className="mt-8 max-w-2xl text-[16px] leading-8 text-white/70 sm:text-[17px] hyphens-auto">
                  An advanced postgraduate programme designed to develop skilled professionals for the evolving energy sector. The M.Tech in Energy Systems equips learners with the knowledge and technical foundation to pursue advanced studies, research and development in energy engineering, preparing them to contribute to emerging energy technologies and sustainable energy solutions.
                </p>

                <div className="mt-10 flex flex-wrap items-center gap-5">
                  <a
                    href="#about"
                    className="group inline-flex items-center gap-3 bg-[#D2B87C] px-6 py-4 text-sm font-semibold text-[#20235A] transition hover:bg-white"
                  >
                    EXPLORE PROGRAMME
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </a>

                  <a
                    href="#programme"
                    className="flex items-center gap-3 text-sm text-white/55 transition hover:text-[#D2B87C]"
                  >
                    <span className="h-2 w-2 rounded-full bg-[#D2B87C]" />
                    Course Topics
                  </a>
                </div>

                {/* Programme Highlight */}
                <div className="mt-12 flex items-center gap-4 border-t border-white/10 pt-7">
                  <div className="flex h-12 w-12 items-center justify-center border border-[#D2B87C]/40">
                    <Cpu className="h-5 w-5 text-[#D2B87C]" />
                  </div>

                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D2B87C]">
                      M.Tech. in Energy Systems
                    </p>

                    <p className="mt-1 text-sm text-white/55">
                      From energy generation to sustainable power solutions.
                    </p>
                  </div>
                </div>
              </div>

              {/* Hero Image */}
              <div className="relative min-h-[450px] overflow-hidden lg:min-h-full">
                <Image
                  src={asset("/images/dpt/mtech-energy-systems/Energy_Systems_hero_section.webp")}
                  alt="VLSI Design and semiconductor technology"
                  fill
                  priority
                  sizes="(min-width: 1024px) 45vw, 100vw"
                  className="absolute inset-0 h-full w-full object-cover object-center"
                />

                {/* Image Overlay */}
                <div className="absolute inset-0 bg-gradient-to-r from-[#20235A] via-[#20235A]/20 to-transparent" />

                {/* Programme Information Card */}
                <div className="absolute bottom-8 left-8 right-8 hidden border border-white/20 bg-[#20235A]/75 p-6 backdrop-blur-md sm:left-10 sm:right-10 sm:p-7 lg:block">
                  <div className="flex items-start justify-between gap-5">
                    <div>
                      <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#D2B87C]">
                        Programme Focus
                      </span>

                      <p className="mt-3 max-w-sm font-serif text-[23px] leading-tight text-white hyphens-auto">
                        From circuit design to semiconductor fabrication.
                      </p>
                    </div>

                    <Cpu className="mt-1 h-6 w-6 shrink-0 text-[#D2B87C]" />
                  </div>
                </div>

              </div>

            </div>
          </div>

          <div className="h-px bg-[#D2B87C]/20" />
        </section>


        {/* QUICK HIGHLIGHTS */}
        <section className="border-b border-[#20235A]/10 bg-white">
          <div className="mx-auto grid max-w-[1440px] grid-cols-1 px-5 sm:px-8 md:grid-cols-3 lg:px-14 xl:px-20">
            {quickHighlights.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.number}
                  className={`flex items-start gap-4 py-7 md:py-8 ${index !== quickHighlights.length - 1
                    ? "border-b border-[#20235A]/10 md:border-b-0 md:border-r"
                    : ""
                    } ${index === 1
                      ? "md:px-8"
                      : index === 2
                        ? "md:pl-8"
                        : "md:pr-8"
                    }`}
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center bg-[#F2EFE8] text-[#8F7746]">
                    <Icon size={21} strokeWidth={1.5} />
                  </div>

                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8F7746]">
                      {item.number}
                    </p>

                    <p className="mt-1 font-serif text-lg text-[#20235A]">
                      {item.title}
                    </p>

                    <p className="mt-1 text-xs leading-5 text-[#1E1917]/55">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* ABOUT */}
        <section
          id="about"
          className="scroll-mt-24 bg-[#FAF7F2] px-5 py-16 sm:px-8 sm:py-24 lg:px-14 lg:py-28 xl:px-20"
        >
          <div className="mx-auto max-w-[1200px]">
            <div className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
              <div>
                <SectionHeading
                  eyebrow="About M.Tech. Energy Systems"
                  title={
                    <>
                      Powering
                      <br />
                      <span className="italic">Tomorrow.</span>
                    </>
                  }
                />
              </div>

              <div className="relative">
                <div className="mb-7 flex items-center gap-3">
                  <BookOpen
                    size={20}
                    strokeWidth={1.5}
                    className="text-[#8F7746]"
                  />

                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8F7746]">
                    M.Tech. Energy Systems
                  </p>
                </div>

                <p className="text-justify text-[15px] leading-[2] text-[#1E1917]/75 sm:text-base sm:leading-[2.05]">
                  Energy plays a vital role in a country's economic growth, industrial development and standard of living. With increasing per capita energy consumption and growing power demands, the need for efficient energy utilisation, sustainable resource management and environmentally responsible energy production has become more important than ever. The M.Tech in Energy Systems programme focuses on developing skilled professionals equipped to address the evolving challenges of the energy sector.
                  <br />
                  The programme highlights the effective utilisation of diverse energy resources, energy conservation, management and the environmental implications of energy production. It also provides a foundation for advanced studies, research and development in emerging energy technologies and sustainable energy solutions. For students exploring M.Tech Energy Systems in Kerala, the programme offers an opportunity to develop specialised knowledge and contribute to the future of energy engineering. As a specialised offering among M.Tech Colleges for Energy Systems, it aims to nurture competent professionals capable of supporting the growing energy needs of society through innovation, technical expertise and responsible resource management.
                </p>

              
              </div>
            </div>
          </div>
        </section>

        {/* COURSE CONTENT */}
        <section
          id="course-content"
          className="scroll-mt-24 bg-[#F2EFE8] px-5 py-16 sm:px-8 sm:py-20 lg:px-14 lg:py-24 xl:px-20"
        >
          <div className="mx-auto max-w-[1200px]">
            <SectionHeading
              eyebrow="Course Content"
              title={
                <>
                  What you will
                  <br />
                  <span className="italic">study.</span>
                </>
              }
            />

            <div className="mb-8 flex items-center gap-3 border-b border-[#20235A]/10 pb-5">
              <GraduationCap
                size={20}
                strokeWidth={1.5}
                className="text-[#8F7746]"
              />

              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8F7746]">
                Subjects, Seminar &amp; Project Work
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-2">
              <CourseList items={courseContentLeft} startIndex={0} />

              <CourseList
                items={courseContentRight}
                startIndex={courseContentLeft.length}
              />
            </div>
          </div>
        </section>
      </main>

      <FooterSection />
    </>
  );
}