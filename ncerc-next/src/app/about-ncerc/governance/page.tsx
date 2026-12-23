import type { Metadata } from "next";
import {
  ArrowDownToLine,
  ArrowRight,
  Building2,
  FileCheck2,
  Landmark,
  ShieldCheck,
  Users,
} from "lucide-react";

import SiteHeader from "@/components/header/SiteHeader";
import FooterSection from "@/components/home/FooterSection";
import { asset } from "@/lib/asset";

export const metadata: Metadata = {
  title: "Institutional Governance | Nehru College of Engineering and Research Centre",
  description:
    "Explore institutional governance at Nehru College of Engineering and Research Centre and access the governing council composition document.",
  keywords: [
    "NCERC institutional governance",
    "NCERC governing council",
    "governing council composition",
    "college administration",
    "Nehru College of Engineering and Research Centre",
    "engineering colleges in Kerala",
  ],
  robots: {
    index: true,
    follow: true,
  },
};

const governanceAreas = [
  {
    number: "01",
    icon: Landmark,
    title: "Institutional Leadership",
    description:
      "Institutional governance provides a framework for leadership, oversight, and the administration of academic and organisational activities.",
  },
  {
    number: "02",
    icon: Users,
    title: "Roles and Responsibilities",
    description:
      "Clearly documented governance structures help stakeholders understand institutional responsibilities and the arrangements through which decisions are managed.",
  },
  {
    number: "03",
    icon: ShieldCheck,
    title: "Accountability and Transparency",
    description:
      "Accessible governance information supports transparency by making relevant institutional documents available for reference.",
  },
];

export default function GovernancePage() {
  return (
    <>
      <SiteHeader />

      <main>
        {/* Hero Section */}

        <section className="relative isolate overflow-hidden bg-[#20235A]">
          {/* Background gradient */}
          <div className="absolute inset-0 -z-10 bg-gradient-to-br from-[#20235A]/95 via-[#20235A]/90 to-[#15183f]/95" />

          {/* Decorative circles */}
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
            className="pointer-events-none absolute bottom-0 left-0 h-64 w-64 rounded-full border border-[#D2B87C]/10"
          />

          {/* Decorative dots */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-[12%] top-12 hidden h-32 w-32 opacity-30 lg:block"
            style={{
              backgroundImage:
                "radial-gradient(#D2B87C 1.5px, transparent 1.5px)",
              backgroundSize: "14px 14px",
            }}
          />

          {/* Hero content */}
          <div className="mx-auto max-w-[1280px] px-6 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-20">
            <div className="grid items-end gap-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-16">

              {/* Main heading */}
              <div>
                <div className="flex items-center gap-3">
                  <span className="h-px w-10 shrink-0 bg-[#D2B87C]" />

                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D2B87C]">
                    About Us / Institutional Framework
                  </span>
                </div>

                <h1
                  id="page-title"
                  className="m-0 mt-5 max-w-4xl font-display text-[44px] font-semibold leading-[1.03] tracking-[-0.025em] text-white sm:text-[56px] lg:text-[66px]"
                >
                  Institutional
                  <span className="block text-[#D2B87C]">
                    Governance.
                  </span>
                </h1>

                <div
                  aria-hidden="true"
                  className="mt-6 h-px w-20 bg-[#D2B87C]"
                />

                <p className="m-0 mt-6 max-w-2xl text-base leading-8 text-white/70 sm:text-lg">
                  Explore the governance framework of Nehru College of Engineering
                  and Research Centre and access the published document relating
                  to the composition of its governing council.
                </p>

                {/* CTA */}
                <a
                  href="#governance-document"
                  className="group mt-8 flex min-h-12 w-full items-center justify-center gap-3 border border-[#D2B87C]/50 px-6 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#D2B87C] transition-all duration-300 hover:border-[#D2B87C] hover:bg-[#D2B87C] hover:text-[#20235A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D2B87C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#20235A] sm:w-fit"
                >
                  Explore Governance
                  <ArrowDownToLine
                    size={17}
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:translate-y-1"
                  />
                </a>
              </div>

              {/* Hero statement */}
              <div className="max-w-sm border-l-2 border-[#D2B87C] py-2 pl-6">
                <p className="m-0 text-xs font-semibold uppercase tracking-[0.16em] text-[#D2B87C]">
                  Institutional Excellence
                </p>

                <h2 className="m-0 mt-4 font-serif text-[30px] font-normal leading-tight text-white">
                  Leadership.
                  <br />
                  <span className="italic text-[#D2B87C]">
                    Accountability.
                  </span>
                  <br />
                  Transparency.
                </h2>

                <p className="m-0 mt-4 max-w-[260px] text-sm leading-[1.9] text-white/70">
                  A structured governance framework supporting institutional
                  leadership, responsible administration and academic excellence.
                </p>
              </div>
            </div>
          </div>
        </section>


        {/* Governance Areas */}
        <section className="border-y border-[#E0D9CF] bg-white">
          <div className="mx-auto max-w-[1280px] px-6 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-20">
            <div className="max-w-3xl">
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-[#8F7746]" />
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8F7746]">
                  Core Principles
                </p>
              </div>

              <h2 className="mt-5 font-display text-3xl font-semibold tracking-tight text-[#20235A] sm:text-4xl">
                Foundations of institutional governance
              </h2>

              <p className="mt-5 max-w-2xl text-base leading-8 text-[#6A645D]">
                Effective governance depends on clear organisational
                structures, defined responsibilities, and access to relevant
                institutional information.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 border-y border-[#D8D1C7] md:grid-cols-3">
              {governanceAreas.map((area, index) => {
                const Icon = area.icon;

                return (
                  <article
                    key={area.number}
                    className={`group px-6 py-8 transition-colors duration-300 hover:bg-[#FAF7F2] sm:px-8 sm:py-9 ${index !== 0
                      ? "border-t border-[#D8D1C7] md:border-l md:border-t-0"
                      : ""
                      }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-display text-3xl text-[#D2B87C]">
                        {area.number}
                      </span>

                      <Icon
                        size={24}
                        strokeWidth={1.5}
                        className="text-[#8F7746] transition-transform duration-300 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </div>

                    <h3 className="mt-7 font-display text-xl font-semibold text-[#20235A]">
                      {area.title}
                    </h3>

                    <p className="mt-4 text-sm leading-7 text-[#6A645D]">
                      {area.description}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Governance Document */}
        <section id="governance-document" className="bg-[#FAF7F2]">
          <div className="mx-auto max-w-[1280px] px-6 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-20">
            <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
              <div>
                <div className="flex items-center gap-3">
                  <span className="h-px w-8 bg-[#8F7746]" />
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8F7746]">
                    Official Document
                  </p>
                </div>

                <h2 className="mt-5 font-display text-3xl font-semibold tracking-tight text-[#20235A] sm:text-4xl">
                  Governance and
                  <span className="block italic text-[#8F7746]">
                    Council Composition.
                  </span>
                </h2>

                <p className="mt-5 text-base leading-8 text-[#6A645D]">
                  Refer to the governing council composition document for
                  the published institutional information. Open the file to
                  review its contents and save a copy for future reference.
                </p>

                <div className="mt-7 flex items-start gap-3 border-l-2 border-[#D2B87C] bg-white px-5 py-4">
                  <FileCheck2
                    size={20}
                    className="mt-0.5 shrink-0 text-[#8F7746]"
                    aria-hidden="true"
                  />
                  <p className="text-sm leading-6 text-[#6A645D]">
                    Refer to the document itself for the official names,
                    composition, and other details stated in the file.
                  </p>
                </div>
              </div>

              <div>
                <a
                  href={asset("/images/aboutus/governingcouncilcomposition.docx")}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open Governing Council Composition document in a new tab"
                  className="group block border border-[#D8D1C7] bg-white transition-colors duration-300 hover:border-[#8F7746] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8F7746] focus-visible:ring-offset-2"
                >
                  <div className="h-1 w-full bg-[#D2B87C]" />

                  <div className="p-6 sm:p-8">
                    <div className="flex items-start justify-between gap-5">
                      <div className="flex h-14 w-14 shrink-0 items-center justify-center border border-[#E0D9CF] bg-[#FAF7F2] text-[#20235A] transition-colors duration-300 group-hover:border-[#D2B87C] group-hover:bg-[#F2EFE8]">
                        <Building2
                          size={26}
                          strokeWidth={1.5}
                          aria-hidden="true"
                        />
                      </div>

                      <span className="border border-[#E0D9CF] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8F7746]">
                        DOCX
                      </span>
                    </div>

                    <p className="mt-7 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8F7746]">
                      Governance Document
                    </p>

                    <h3 className="mt-2 font-display text-2xl font-semibold leading-tight text-[#20235A] transition-colors duration-300 group-hover:text-[#8F7746] sm:text-3xl">
                      Governing Council Composition
                    </h3>

                    <p className="mt-4 text-sm leading-7 text-[#77716A]">
                      Open the published document containing the governing
                      council composition details.
                    </p>

                    <div className="mt-7 flex items-center justify-between border-t border-[#E0D9CF] pt-5">
                      <span className="text-sm font-semibold text-[#20235A]">
                        Open Document
                      </span>

                      <span className="flex h-11 w-11 items-center justify-center border border-[#D8D1C7] text-[#20235A] transition-all duration-300 group-hover:border-[#20235A] group-hover:bg-[#20235A] group-hover:text-white">
                        <ArrowRight
                          size={19}
                          strokeWidth={1.7}
                          aria-hidden="true"
                        />
                      </span>
                    </div>
                  </div>
                </a>

                <p className="mt-3 text-xs leading-6 text-[#77716A]">
                  The document opens in a new browser tab. Depending on your
                  browser, the DOCX file may download automatically instead.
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