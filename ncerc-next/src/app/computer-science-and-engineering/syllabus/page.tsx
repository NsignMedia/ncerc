
import {
  ArrowUpRight,
  BookOpen,
  GraduationCap,
  Landmark,
} from "lucide-react";

import SiteHeader from "@/components/header/SiteHeader";
import FooterSection from "@/components/home/FooterSection";
import InnerHeader from "../DepartmentNav/DepartmentNavigation";

const syllabusSections = [
  {
    title: "APJKTU",
    description:
      "Explore APJ Abdul Kalam Technological University syllabus, academic regulations and curriculum documents.",
    href: "https://newdemo.ncerc.ac.in/computer-science-and-engineering/syllabus-apjktu",
    icon: GraduationCap,
    label: "Explore APJKTU Syllabus",
  },
  {
    title: "CALICUT UNIVERSITY",
    description:
      "Access Calicut University syllabus and academic documents for the applicable university regulations.",
    href: "https://newdemo.ncerc.ac.in/computer-science-and-engineering/syllabus-apjktu-2015-reg-cu",
    icon: Landmark,
    label: "Explore Calicut University Syllabus",
  },
  {
    title: "M-TECH",
    description:
      "View M.Tech programme syllabus, curriculum and related academic resources.",
    href: "https://newdemo.ncerc.ac.in/computer-science-and-engineering/syllabus-m-tech",
    icon: BookOpen,
    label: "Explore M.Tech Syllabus",
  },
];

export default function SyllabusPage() {
  return (
    <>
      <SiteHeader />

      {/* Page Title Banner */}
      <section className="relative isolate overflow-hidden bg-[#20235A]">
        <div className="absolute inset-0 bg-gradient-to-br from-[#20235A] via-[#20235A] to-[#171A43]" />

        {/* Decorative Elements */}
        <div className="pointer-events-none absolute -right-24 top-12 h-[430px] w-[430px] rounded-full border border-[#D2B87C]/15" />
        <div className="pointer-events-none absolute -right-10 top-28 h-[290px] w-[290px] rounded-full border border-white/10" />
        <div className="pointer-events-none absolute -left-28 bottom-[-180px] h-[360px] w-[360px] rounded-full border border-[#D2B87C]/10" />

        <div className="relative mx-auto max-w-[1440px] px-5 py-16 sm:px-8 sm:py-20 lg:px-16 lg:py-24 xl:px-20">
          <div className="max-w-3xl">
            <div className="flex items-center gap-4">
              <span className="h-px w-10 bg-[#D2B87C]" />
              <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#D2B87C] sm:text-xs">
                Department of Computer Science and Engineering
              </p>
            </div>

            <h1 className="mt-7 font-serif text-[42px] font-normal leading-[1.06] tracking-[-0.035em] text-white sm:text-[56px] lg:text-[64px] xl:text-[72px]">
              <span className="italic text-[#D2B87C]">Syllabus</span>
            </h1>

            <div className="mt-7 h-px w-20 bg-[#D2B87C]" />
          </div>
        </div>

        <div className="absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-transparent via-[#D2B87C] to-transparent" />
      </section>

      {/* Main Content */}
      <main className="min-h-screen bg-[#FAF7F2]">
        <InnerHeader />

        <section className="px-5 py-16 sm:px-8 sm:py-20 lg:px-16 lg:py-24">
          <div className="mx-auto max-w-[1440px]">
            {/* Section Heading */}
            <div className="mb-12 max-w-2xl">
              <div className="mb-4 flex items-center gap-3">
                <span className="h-px w-8 bg-[#D2B87C]" />
                <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#8B7445] sm:text-xs">
                  Academic Resources
                </p>
              </div>

              <h2 className="font-serif text-3xl font-normal tracking-tight text-[#20235A] sm:text-4xl lg:text-5xl">
                Explore Syllabus
              </h2>

              <p className="mt-4 max-w-xl text-sm leading-7 text-[#686868] sm:text-base">
                Select your university or programme to access the relevant
                syllabus, curriculum and academic documents.
              </p>
            </div>

            {/* Three Syllabus Section Cards */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
              {syllabusSections.map((section, index) => {
                const Icon = section.icon;

                return (
                  <a
                    key={section.title}
                    href={section.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${section.label} (opens in a new tab)`}
                    className="group relative flex min-h-[290px] flex-col overflow-hidden border border-[#E8E2D6] bg-white p-7 text-left transition-all duration-300 hover:-translate-y-1 hover:border-[#D2B87C] hover:shadow-[0_18px_45px_rgba(32,35,90,0.09)] sm:p-8"
                  >
                    {/* Card Number */}
                    <span className="absolute right-7 top-7 font-serif text-4xl font-normal text-[#20235A]/[0.06] transition-colors duration-300 group-hover:text-[#D2B87C]/40">
                      0{index + 1}
                    </span>

                    {/* Icon */}
                    <div className="flex h-14 w-14 items-center justify-center bg-[#20235A] text-[#D2B87C] transition-colors duration-300 group-hover:bg-[#D2B87C] group-hover:text-[#20235A]">
                      <Icon size={24} strokeWidth={1.6} />
                    </div>

                    {/* Content */}
                    <div className="mt-8">
                      <h3 className="font-serif text-xl font-semibold text-[#20235A] transition-colors duration-300 group-hover:text-[#8B7445] sm:text-2xl">
                        {section.title}
                      </h3>

                      <p className="mt-4 text-sm leading-7 text-[#777777]">
                        {section.description}
                      </p>
                    </div>

                    {/* Card Action */}
                    <div className="mt-auto flex items-center justify-between border-t border-[#20235A]/10 pt-6">
                      <span className="text-[10px] font-semibold uppercase tracking-[0.15em] text-[#8B7445]">
                        {section.label}
                      </span>

                      <span className="flex h-10 w-10 items-center justify-center border border-[#D2B87C]/60 transition-all duration-300 group-hover:border-[#20235A] group-hover:bg-[#20235A]">
                        <ArrowUpRight className="h-5 w-5 text-[#20235A] transition-colors duration-300 group-hover:text-white" />
                      </span>
                    </div>

                    {/* Bottom Accent */}
                    <div className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-[#D2B87C] transition-transform duration-300 group-hover:scale-x-100" />
                  </a>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      <FooterSection />
    </>
  );
}