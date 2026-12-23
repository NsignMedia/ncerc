
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpenCheck,
  CheckCircle2,
  FileCheck2,
  FileText,
  GraduationCap,
  ShieldCheck,
} from "lucide-react";
import { asset } from "@/lib/asset";
import SiteHeader from "@/components/header/SiteHeader";
import FooterSection from "@/components/home/FooterSection";

const accreditationDocs = [
  {
    label: "NAAC Certificate",
    category: "Institutional Accreditation",
    description:
      "View the available National Assessment and Accreditation Council certificate for the institution.",
    href: asset("/images/aboutus/CERTIFICATE_NAAC_A.pdf"),
  },
  {
    label: "NBA Certificate of CSE and MTR",
    category: "Programme Accreditation",
    description:
      "Access the available NBA certificate relating to the Computer Science and Engineering and MTR programmes, as identified by the document title.",
    href: asset("/images/aboutus/NBACertificateofCSEandMTR.pdf"),
  },
  {
    label: "NBA Accreditations",
    category: "Accreditation Status",
    description:
      "Review the published NBA accreditation status information available in the institutional document.",
    href: asset("/images/aboutus/NBA_ACCREDITATIONSTATUS.pdf"),
  },
];

const qualityAreas = [
  {
    number: "01",
    title: "Institutional Quality",
    description:
      "Institutional accreditation provides a framework for evaluating educational quality, academic processes, governance and the learning environment.",
    icon: ShieldCheck,
  },
  {
    number: "02",
    title: "Programme Quality",
    description:
      "Programme accreditation focuses on the quality of specific academic programmes, including curriculum delivery, learning outcomes and continuous improvement.",
    icon: GraduationCap,
  },
  {
    number: "03",
    title: "Transparency & Review",
    description:
      "Published certificates and accreditation records help students, parents and other stakeholders review the official information made available by the institution.",
    icon: FileCheck2,
  },
];

export default function AccreditationsPage() {
  return (
    <>
      <SiteHeader />

      <main className="overflow-hidden bg-[#FAF7F2] text-[#1E1917]">

        {/* HERO SECTION */}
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
                    About Us / Quality &amp; Recognition
                  </span>
                </div>

                <h1
                  id="page-title"
                  className="m-0 mt-5 max-w-4xl font-display text-[44px] font-semibold leading-[1.03] tracking-[-0.025em] text-white sm:text-[56px] lg:text-[66px]"
                >
                  Accreditations
                  <span className="block text-[#D2B87C]">
                    &amp; Recognitions.
                  </span>
                </h1>

                <div
                  aria-hidden="true"
                  className="mt-6 h-px w-20 bg-[#D2B87C]"
                />

                <p className="m-0 mt-6 max-w-2xl text-base leading-8 text-white/70 sm:text-lg">
                  Explore the available institutional and programme
                  accreditation documents of NCERC. This section brings
                  together published certificates and accreditation
                  records to support transparency and informed academic
                  decisions.
                </p>
              </div>

              {/* Hero statement */}
              <div className="max-w-sm border-l-2 border-[#D2B87C] py-2 pl-6">
                <p className="m-0 text-xs font-semibold uppercase tracking-[0.16em] text-[#D2B87C]">
                  Commitment to Quality
                </p>

                <h2 className="m-0 mt-4 font-serif text-[30px] font-normal leading-tight text-white">
                  Quality. Standards.
                  <br />
                  <span className="italic text-[#D2B87C]">
                    Recognition.
                  </span>
                </h2>

                <p className="m-0 mt-4 max-w-[260px] text-sm leading-[1.9] text-white/70">
                  Supporting academic excellence through quality
                  assurance, programme evaluation and institutional
                  transparency.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* INTRODUCTION SECTION */}
        <section className="relative bg-[#FAF7F2]">
          <div className="mx-auto max-w-[1280px] px-6 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
            <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">

              {/* Introduction heading */}
              <div>
                <div className="mb-5 flex items-center gap-3">
                  <span className="h-px w-9 bg-[#A88B50]" />

                  <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8F7746]">
                    Commitment to Quality
                  </span>
                </div>

                <h2 className="max-w-md font-display text-[32px] font-semibold leading-[1.15] tracking-[-0.025em] text-[#20235A] sm:text-[40px] lg:text-[46px]">
                  Recognising quality in
                  <span className="block text-[#A88B50]">
                    education.
                  </span>
                </h2>

                <div className="mt-6 h-px w-16 bg-[#D2B87C]" />

                <p className="mt-6 max-w-md text-sm leading-8 text-[#6A645D] sm:text-[15px]">
                  Accreditation is an important part of quality
                  assurance in higher education, providing structured
                  evaluation of institutional practices and academic
                  programmes.
                </p>
              </div>

              {/* Introduction content */}
              <div className="space-y-5 text-[14px] leading-8 text-[#625F5A] sm:text-[15px] sm:leading-[2]">
                <p>
                  At NCERC, the accreditations and recognitions section
                  serves as a central place to access the institutional
                  and programme documents published on the college
                  website. These records help visitors identify the
                  certificates and accreditation information available
                  for review.
                </p>

                <p>
                  Institutional accreditation and programme
                  accreditation address different aspects of
                  educational quality. Institutional assessment
                  considers broader academic and organisational
                  processes, while programme-level assessment focuses
                  on the quality and outcomes of particular academic
                  programmes.
                </p>

                <p>
                  The certificates and records listed below include
                  documentation associated with NAAC and NBA.
                  Visitors can open each document to review its
                  contents, including the applicable scope, programme
                  details, dates and status stated in the original
                  record.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* QUALITY AREAS SECTION */}
        <section className="border-y border-[#E0D9CF] bg-white">
          <div className="mx-auto max-w-[1280px] px-6 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">

            {/* Section heading */}
            <div className="max-w-2xl">
              <div className="mb-5 flex items-center gap-3">
                <span className="h-px w-9 bg-[#A88B50]" />

                <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8F7746]">
                  Understanding Accreditation
                </span>
              </div>

              <h2 className="font-display text-[32px] font-semibold leading-[1.15] tracking-[-0.025em] text-[#20235A] sm:text-[40px]">
                Different dimensions of
                <span className="block text-[#A88B50]">
                  academic quality.
                </span>
              </h2>

              <p className="mt-5 max-w-2xl text-sm leading-8 text-[#6A645D] sm:text-[15px]">
                Accreditation documents can address institutional
                practices, individual programmes and the formal
                status recorded by the relevant accrediting body.
              </p>
            </div>

            {/* Quality cards */}
            <div className="mt-12 grid gap-5 md:grid-cols-3">
              {qualityAreas.map((area) => {
                const Icon = area.icon;

                return (
                  <article
                    key={area.number}
                    className="group relative flex min-w-0 flex-col border border-[#E0D9CF] bg-[#FAF7F2] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#D2B87C] hover:shadow-[0_18px_45px_rgba(32,35,90,0.07)] sm:p-8"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-display text-[30px] font-semibold leading-none text-[#D2B87C]">
                        {area.number}
                      </span>

                      <div className="flex h-12 w-12 items-center justify-center border border-[#D8D1C7] bg-white text-[#20235A] transition-colors duration-300 group-hover:border-[#20235A] group-hover:bg-[#20235A] group-hover:text-[#D2B87C]">
                        <Icon size={22} strokeWidth={1.6} />
                      </div>
                    </div>

                    <h3 className="mt-8 font-display text-[21px] font-semibold leading-snug text-[#20235A]">
                      {area.title}
                    </h3>

                    <div className="mt-5 h-px w-10 bg-[#D2B87C] transition-all duration-300 group-hover:w-16" />

                    <p className="mt-5 text-[13px] leading-7 text-[#6A645D] sm:text-sm sm:leading-8">
                      {area.description}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* ACCREDITATION DOCUMENTS */}
        <section className="relative overflow-hidden bg-[#F1EEE7]">
          {/* Background decoration */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full border border-[#20235A]/[0.05]"
          />

          <div className="relative mx-auto max-w-[1280px] px-6 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">

            {/* Document section heading */}
            <div className="mb-10 flex flex-col justify-between gap-6 sm:mb-12 lg:flex-row lg:items-end">
              <div>
                <div className="mb-5 flex items-center gap-3">
                  <span className="h-px w-9 bg-[#A88B50]" />

                  <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8F7746]">
                    Official Document Library
                  </span>
                </div>

                <h2 className="font-display text-[32px] font-semibold leading-[1.15] tracking-[-0.025em] text-[#20235A] sm:text-[40px] lg:text-[46px]">
                  Certificates &amp;
                  <span className="block text-[#A88B50]">
                    Accreditation Records.
                  </span>
                </h2>

                <p className="mt-5 max-w-2xl text-sm leading-8 text-[#6A645D] sm:text-[15px]">
                  Select a document to view the corresponding
                  certificate or accreditation information published
                  by the college.
                </p>
              </div>

              {/* Document count */}
              <div className="flex w-fit shrink-0 items-center gap-4 border border-[#20235A]/10 bg-[#FAF7F2] px-5 py-3">
                <div className="flex h-11 w-11 items-center justify-center bg-[#20235A] text-[#D2B87C]">
                  <FileText size={20} />
                </div>

                <div>
                  <p className="font-display text-[23px] font-semibold leading-none text-[#20235A]">
                    {String(accreditationDocs.length).padStart(2, "0")}
                  </p>

                  <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#77716A]">
                    Listed Documents
                  </p>
                </div>
              </div>
            </div>

            {/* Document cards */}
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {accreditationDocs.map((doc, index) => (
                <article
                  key={doc.href}
                  className="group flex min-w-0 flex-col border border-[#20235A]/10 bg-[#FAF7F2] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#D2B87C] hover:shadow-[0_18px_45px_rgba(32,35,90,0.08)] sm:p-7"
                >
                  {/* Card header */}
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-[#20235A] text-[#D2B87C] transition-colors duration-300 group-hover:bg-[#D2B87C] group-hover:text-[#20235A]">
                      <FileCheck2 size={21} strokeWidth={1.6} />
                    </div>

                    <span className="font-serif text-[27px] leading-none text-[#20235A]/15">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  {/* Card content */}
                  <div className="mt-7 flex-1">
                    <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#A88B50]">
                      {doc.category}
                    </p>

                    <h3 className="font-display text-[21px] font-semibold leading-[1.4] text-[#20235A]">
                      {doc.label}
                    </h3>

                    <p className="mt-4 text-[13px] leading-7 text-[#777168] sm:text-sm sm:leading-8">
                      {doc.description}
                    </p>

                    <div className="mt-6 h-px w-10 bg-[#D2B87C] transition-all duration-300 group-hover:w-16" />
                  </div>

                  {/* Document action */}
                  <div className="mt-7 border-t border-[#20235A]/10 pt-5">
                    <a
                      href={doc.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${doc.label} PDF in a new tab`}
                      className="inline-flex min-h-12 w-full items-center justify-center gap-3 bg-[#20235A] px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.1em] text-white transition-colors duration-300 hover:bg-[#343879] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A88B50] focus-visible:ring-offset-2"
                    >
                      View Document
                      <ArrowUpRight size={16} />
                    </a>
                  </div>
                </article>
              ))}
            </div>

            {/* Document guidance */}
            <div className="mt-10 flex flex-col gap-4 border-l-2 border-[#D2B87C] bg-[#FAF7F2] px-5 py-5 sm:flex-row sm:items-start sm:px-7">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-[#20235A]/[0.06] text-[#A88B50]">
                <CheckCircle2 size={21} />
              </div>

              <div>
                <h3 className="text-sm font-semibold text-[#20235A]">
                  Reviewing Accreditation Information
                </h3>

                <p className="mt-2 text-[13px] leading-7 text-[#777168] sm:text-sm sm:leading-8">
                  Accreditation scope and status can vary by
                  institution, programme and period. Please refer to
                  the original certificate or status document to
                  verify the accrediting body, programmes covered,
                  validity dates and other applicable conditions.
                  The listed documents should not be interpreted as
                  confirming a current status beyond what each
                  document explicitly states.
                </p>
              </div>
            </div>

            {/* Closing statement */}
            <div className="relative isolate mt-16 overflow-hidden bg-[#20235A] px-6 py-10 sm:px-10 sm:py-12 lg:px-14 lg:py-14">
              {/* Decorative circles */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-24 -z-10 h-64 w-64 rounded-full border border-[#D2B87C]/15"
              />

              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-4 -top-12 -z-10 h-40 w-40 rounded-full border border-[#D2B87C]/15"
              />

              <div className="grid gap-7 md:grid-cols-[minmax(0,1fr)_auto] md:items-center">
                <div>
                  <div className="flex items-center gap-3">
                    <span className="h-px w-9 bg-[#D2B87C]" />

                    <p className="m-0 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D2B87C]">
                      Quality &amp; Transparency
                    </p>
                  </div>

                  <h2 className="mt-5 max-w-2xl font-display text-[25px] font-semibold leading-tight text-white sm:text-[32px]">
                    Access the records. Review the details.
                  </h2>

                  <p className="mt-4 max-w-2xl text-sm leading-7 text-white/70 sm:text-[15px] sm:leading-8">
                    Use the published certificates and accreditation
                    records to understand the scope and status
                    documented by the relevant accrediting bodies.
                  </p>
                </div>

                <div className="flex h-16 w-16 shrink-0 items-center justify-center border border-[#D2B87C]/40 text-[#D2B87C]">
                  <Award size={29} strokeWidth={1.5} />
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
