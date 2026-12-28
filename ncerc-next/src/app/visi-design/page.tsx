import type { ReactNode } from "react";

import { ArrowRight, BookOpen, Cpu, GraduationCap, Layers, Wrench } from "lucide-react";

import SiteHeader from "@/components/header/SiteHeader";
import FooterSection from "@/components/home/FooterSection";
import Image from "next/image";
import { asset } from "@/lib/asset";

export const metadata = {
  title: "Best M.Tech VLSI Design in Kerala | M.Tech VLSI Colleges",
  description:
    "M.Tech VLSI Design in Kerala at NCERC, with advanced learning in VLSI circuits, digital design, embedded systems, circuit fabrication and practical VLSI technologies.",
  keywords: [
    "M.Tech in VLSI Design Colleges in Kerala",
    "M.Tech VLSI Colleges in thrissur",
    "M.Tech VLSI Design College in Thrissur",
    "M.Tech in VLSI Engineering Kerala",
    "M.Tech VLSI College in Thrissur",
    "M.Tech VLSI Colleges in Kerala"
  ],
  robots: { index: true, follow: true },
};

const quickHighlights = [
  {
    number: "01",
    title: "IC Design",
    description:
      "Designing integrated circuits and describing the design at different levels.",
    icon: Cpu,
  },
  {
    number: "02",
    title: "Fabrication & Testing",
    description:
      "Understanding the details required for fabrication so that the IC can be tested satisfactorily.",
    icon: Layers,
  },
  {
    number: "03",
    title: "Hands-on Learning",
    description:
      "Laboratory exercises, seminars and minor and major projects applying classroom knowledge.",
    icon: Wrench,
  },
];

const heroTopics: string[] = [
  "VLSI Circuit Design",
  "Digital System Design",
  "Embedded Controllers",
  "Fabrication of VLSI Circuits",
];

const courseTopics: string[] = [
  "Advance Mathematics",
  "Digital Design and optimization",
  "Computer aided Design of VLSI circuits",
  "Fabrication of VLSI Circuits",
  "Embedded controllers",
  "Wavelets",
  "Hexagonal Image Processing",
  "Digital system Design",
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

export default function VlsiDesignPage() {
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
                    M.Tech. in VLSI Design
                  </span>
                </div>

                <h1 className="max-w-4xl font-serif text-[46px] leading-[0.97] tracking-[-0.035em] sm:text-[60px] lg:text-[70px] xl:text-[78px]">
                  VLSI
                  <span className="block text-[#D2B87C]">
                    Design
                  </span>
                </h1>

                <p className="mt-5 max-w-xl text-[14px] !text-left font-semibold uppercase tracking-[0.14em] text-white/50">
                  Integrated Circuits • DIGITAL SYSTEMS • Chip Design
                </p>

                <p className="mt-8 max-w-2xl text-[16px] leading-8 text-white/70 sm:text-[17px] hyphens-auto">
                  An advanced postgraduate programme that equips students with the knowledge and practical skills required in VLSI circuit design,
                  digital system design, processor architecture, embedded controllers and IC fabrication. For aspiring professionals exploring M.Tech in VLSI Engineering Kerala,
                  it provides a foundation for advanced learning, innovation and research in VLSI technology.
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
                      M.Tech. VLSI Design
                    </p>

                    <p className="mt-1 text-sm text-white/55">
                      From circuit design to semiconductor fabrication
                    </p>
                  </div>
                </div>
              </div>

              {/* Hero Image */}
              <div className="relative min-h-[450px] overflow-hidden lg:min-h-full">
                <Image
                  src={asset("/images/dpt/vlsi-design/Vlsi_hero_section.webp")}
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
                  eyebrow="About M.Tech. VLSI Design"
                  title={
                    <>
                      A career that&apos;s

                      <br />
                      <span className="italic">challenging by design</span>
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
                    M.Tech. VLSI Design
                  </p>
                </div>

                <div className="space-y-6">
                  <p className="text-justify text-[15px] leading-[2] text-[#1E1917]/75 sm:text-base sm:leading-[2.05]">
                    <strong className="font-semibold text-[#20235A]">
                      Very Large Scale Integration (VLSI)
                    </strong>{" "}
                    technology enables the integration of millions of components into a single integrated circuit, making chip design, architecture development, fabrication and testing increasingly complex. The M.Tech VLSI Design programme at NCERC prepares students to meet these challenges by developing strong foundations in Basic Electronics, Digital Electronics and processor architectures. It equips learners with the technical expertise required to design, optimise and implement advanced integrated circuits.
                  </p>

                  <p className="text-justify text-[15px] leading-[2] text-[#1E1917]/75 sm:text-base sm:leading-[2.05]">
                    The curriculum covers Advanced Mathematics, Digital Design and Optimisation, Computer-Aided Design of VLSI Circuits, IC Fabrication, Embedded Controllers, Wavelets, Hexagonal Image Processing and Digital System Design. Hands-on exercises in well-equipped VLSI laboratories, along with seminars, minor projects and major projects, provide valuable opportunities to apply theoretical knowledge to practical engineering challenges.
                  </p>
                </div>

                <div className="mt-9 border-l-2 border-[#D2B87C] bg-white px-5 py-5 sm:px-6">
                  <p className="font-serif text-xl leading-8 text-[#20235A] sm:text-2xl hyphens-auto">
                    For students exploring M.Tech VLSI Colleges in Kerala, the programme offers specialised learning that supports research, innovation and career development in semiconductor and electronics industries. It prepares graduates for the demanding and rewarding opportunities in VLSI engineering.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* PROGRAMME */}
        <section
          id="programme"
          className="scroll-mt-24 bg-[#F2EFE8] px-5 py-16 sm:px-8 sm:py-20 lg:px-14 lg:py-24 xl:px-20"
        >
          <div className="mx-auto max-w-[1200px]">
            <SectionHeading
              eyebrow="Programme"
              title={
                <>
                  Courses, electives
                  <br />
                  <span className="italic">and hands-on projects.</span>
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
                Programme Structure
              </p>
            </div>

            <p className="max-w-4xl text-justify text-[15px] leading-[2] text-[#1E1917]/75 sm:text-base sm:leading-[2.05]">
              The M.Tech VLSI Design programme combines specialised courses, electives and practical projects to develop advanced knowledge and technical expertise in VLSI engineering. The curriculum covers Advanced Mathematics, Digital Design and Optimisation, Computer-Aided Design of VLSI Circuits, VLSI Circuit Fabrication, Embedded Controllers, Wavelets, Hexagonal Image Processing and Digital System Design.
              <br />
              This comprehensive programme structure strengthens the technical foundation required for advanced studies and professional opportunities in VLSI design, integrated circuit development and semiconductor technology. It supports the academic and practical learning expected from students pursuing M.Tech in VLSI Engineering Kerala.
            </p>

            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {courseTopics.map((topic, index) => (
                <article
                  key={topic}
                  className="group border border-[#20235A]/10 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#D2B87C]"
                >
                  <span className="font-serif text-sm text-[#8F7746]">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <h3 className="mt-5 font-serif text-xl leading-snug text-[#20235A]">
                    {topic}
                  </h3>

                  <div className="mt-6 h-px w-12 bg-[#D2B87C] transition-all duration-300 group-hover:w-full" />
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
      <FooterSection />
    </>
  );
}