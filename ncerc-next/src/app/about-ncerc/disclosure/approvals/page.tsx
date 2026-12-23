
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Download,
  FileText,
  ShieldCheck,
  Award,
  ExternalLink,
} from "lucide-react";

import SiteHeader from "@/components/header/SiteHeader";
import FooterSection from "@/components/home/FooterSection";
import { asset } from "@/lib/asset";
import AICTEImage from "@/../public/images/aboutus/aicte.png";
import KTUImage from "@/../public/images/aboutus/ktu.png";

type ApprovalDocument = {
  label: string;
  href: string;
  moreHref?: string;
  category: string;
};

const approvalDocs: ApprovalDocument[] = [
  {
    label:
      "All India Council for Technical Educational Approval (AICTE) 2026 - 27",
    href: asset("/images/aboutus/EOAReport2026-2027NCERC.pdf"),
    moreHref: "/about/disclosure/approvals/approval-details",
    category: "AICTE Approval",
  },
  {
    label: "Provisional Affiliation Order (KTU) 2026 - 2027",
    href: asset("/images/aboutus/Provisionalorder_2026_27_ncerc.pdf"),
    moreHref: "/about/disclosure/approvals/ktu-details",
    category: "University Affiliation",
  },
  {
    label: "UGC 2F Status",
    href: asset("/images/aboutus/NCERC2(F)Status.pdf"),
    category: "UGC Recognition",
  },
  {
    label: "UGC Autonomous",
    href: asset("/images/aboutus/NCERC-AUTONOMOUS.pdf"),
    category: "Autonomous Status",
  },
  {
    label: "Autonomous",
    href: asset("/images/aboutus/Autonmous-Nehrumodified.pdf"),
    category: "Institutional Recognition",
  },
];

const recognitionItems = [
  "AICTE Approved Institution",
  "Affiliated to APJ Abdul Kalam Technological University",
  "NAAC Accredited Institution",
  "ISO 9001:2015 Certified",
];

export default function ApprovalsPage() {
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
                    About Us
                  </span>
                </div>

                <h1
                  id="page-title"
                  className="m-0 mt-5 max-w-4xl font-display text-[44px] font-semibold leading-[1.03] tracking-[-0.025em] text-white sm:text-[56px] lg:text-[66px]"
                >
                  Approvals &
                  <span className="block text-[#D2B87C]">
                    Affiliations.
                  </span>
                </h1>

                <div
                  aria-hidden="true"
                  className="mt-6 h-px w-20 bg-[#D2B87C]"
                />

                <p className="m-0 mt-6 max-w-2xl text-base leading-8 text-white/70 sm:text-lg">
                  Explore the statutory approvals, academic affiliations
                  and recognitions that establish our commitment to
                  quality education and institutional excellence.
                </p>
              </div>

              {/* Hero statement */}
              <div className="max-w-sm border-l-2 border-[#D2B87C] py-2 pl-6">
                <p className="m-0 text-xs font-semibold uppercase tracking-[0.16em] text-[#D2B87C]">
                  Institutional Recognition
                </p>

                <h2 className="m-0 mt-4 font-serif text-[30px] font-normal leading-tight text-white">
                  Standards. Quality.
                  <br />
                  <span className="italic text-[#D2B87C]">
                    Excellence.
                  </span>
                </h2>

                <p className="m-0 mt-4 max-w-[260px] text-sm leading-[1.9] text-white/70">
                  Building trust through recognised standards,
                  regulatory compliance and academic excellence.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* RECOGNITION INTRODUCTION */}
        <section className="relative bg-[#FAF7F2]">
          <div className="mx-auto max-w-[1280px] px-6 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
            <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">

              {/* Introduction */}
              <div>
                <div className="mb-5 flex items-center gap-3">
                  <span className="h-px w-9 bg-[#A88B50]" />
                  <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8F7746]">
                    Recognition &amp; Accreditation
                  </span>
                </div>

                <h2 className="max-w-2xl font-display text-[32px] font-semibold leading-[1.15] tracking-[-0.025em] text-[#20235A] sm:text-[40px] lg:text-[46px]">
                  A Foundation Built on
                  <span className="block text-[#A88B50]">
                    Trust &amp; Recognition.
                  </span>
                </h2>

                <div className="mt-6 h-px w-16 bg-[#D2B87C]" />

                <p className="mt-7 max-w-3xl text-[14px] leading-8 text-[#625F5A] sm:text-[15px] sm:leading-[2]">
                  Nehru College of Engineering and Research Centre
                  (NCERC) is an ISO 9001:2015 certified institution,
                  approved by the All India Council for Technical
                  Education (AICTE) and accredited by the National
                  Assessment and Accreditation Council (NAAC) with an
                  &apos;A&apos; Grade. It is affiliated to APJ Abdul
                  Kalam Technological University. The institution has
                  been recognized with Advanced Infosys Campus Connect
                  status since 2014.
                </p>

                {/* Recognition points */}
                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  {recognitionItems.map((item) => (
                    <div key={item} className="flex items-start gap-3">
                      <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#20235A]/[0.07]">
                        <ShieldCheck
                          size={14}
                          className="text-[#A88B50]"
                        />
                      </div>

                      <p className="m-0 text-[13px] font-medium leading-6 text-[#45413B]">
                        {item}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Accreditation logos */}
              <div className="relative">
                <div
                  aria-hidden="true"
                  className="absolute -right-5 -top-5 h-24 w-24 border-r border-t border-[#D2B87C]/60"
                />

                <div className="relative grid grid-cols-2 gap-4 sm:gap-6">
                  {/* AICTE */}
                  <div className="group flex min-w-0 flex-col items-center justify-center border border-[#20235A]/10 bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#D2B87C] hover:shadow-xl sm:p-8">
                    <div className="flex h-28 w-full items-center justify-center sm:h-36">
                      <Image
                        src={AICTEImage}
                        alt="All India Council for Technical Education logo"
                        width={150}
                        height={150}
                        sizes="(max-width: 640px) 100px, 130px"
                        className="h-full w-full object-contain"
                      />
                    </div>

                    <div className="mt-5 h-px w-10 bg-[#D2B87C] transition-all duration-300 group-hover:w-16" />

                    <p className="mt-4 text-center text-xs font-semibold uppercase tracking-[0.15em] text-[#20235A]">
                      AICTE
                    </p>
                  </div>

                  {/* KTU */}
                  <div className="group flex min-w-0 flex-col items-center justify-center border border-[#20235A]/10 bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#D2B87C] hover:shadow-xl sm:p-8">
                    <div className="flex h-28 w-full items-center justify-center sm:h-36">
                      <Image
                        src={KTUImage}
                        alt="APJ Abdul Kalam Technological University logo"
                        width={130}
                        height={130}
                        sizes="(max-width: 640px) 100px, 130px"
                        className="h-full w-full object-contain"
                      />
                    </div>

                    <div className="mt-5 h-px w-10 bg-[#D2B87C] transition-all duration-300 group-hover:w-16" />

                    <p className="mt-4 text-center text-xs font-semibold uppercase tracking-[0.15em] text-[#20235A]">
                      KTU
                    </p>
                  </div>
                </div>

                <div className="relative mt-5 flex items-center gap-3 bg-[#20235A] px-5 py-4 text-white">
                  <Award
                    size={22}
                    className="shrink-0 text-[#D2B87C]"
                  />

                  <p className="m-0 text-xs leading-6 text-white/80 sm:text-sm">
                    Committed to recognised academic standards and
                    institutional excellence.
                  </p>
                </div>

                <div
                  aria-hidden="true"
                  className="absolute -bottom-5 -left-5 h-20 w-20 border-b border-l border-[#D2B87C]/60"
                />
              </div>
            </div>
          </div>
        </section>

        {/* DOCUMENTS SECTION */}
        <section
          className="relative overflow-hidden border-t border-[#20235A]/10 bg-[#F1EEE7]"
          aria-labelledby="approval-documents-heading"
        >
          {/* Background decoration */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full border border-[#20235A]/[0.05]"
          />

          <div className="relative mx-auto max-w-[1280px] px-6 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">

            {/* Section heading */}
            <div className="mb-10 flex flex-col justify-between gap-6 sm:mb-12 lg:flex-row lg:items-end">
              <div>
                <div className="mb-5 flex items-center gap-3">
                  <span className="h-px w-9 bg-[#A88B50]" />

                  <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8F7746]">
                    Official Documents
                  </span>
                </div>

                <h2
                  id="approval-documents-heading"
                  className="font-display text-[32px] font-semibold leading-tight tracking-[-0.025em] text-[#20235A] sm:text-[40px] lg:text-[46px]"
                >
                  Approval Documents
                </h2>

                <p className="mt-4 max-w-2xl text-sm leading-7 text-[#6B6862] sm:text-[15px]">
                  Access and download the official institutional
                  approvals, affiliation orders and recognition
                  documents.
                </p>
              </div>

              {/* Document count */}
              <div className="flex w-fit items-center gap-4 border border-[#20235A]/10 bg-[#FAF7F2] px-5 py-3">
                <div className="flex h-10 w-10 items-center justify-center bg-[#20235A] text-[#D2B87C]">
                  <FileText size={19} />
                </div>

                <div>
                  <p className="text-[22px] font-semibold leading-none text-[#20235A]">
                    {approvalDocs.length.toString().padStart(2, "0")}
                  </p>
                  <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.13em] text-[#8B857A]">
                    Documents
                  </p>
                </div>
              </div>
            </div>

            {/* Document cards */}
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {approvalDocs.map((doc, index) => (
                <article
                  key={doc.href}
                  className="group flex min-w-0 flex-col border border-[#20235A]/10 bg-[#FAF7F2] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#D2B87C] hover:shadow-[0_18px_45px_rgba(32,35,90,0.08)] sm:p-7"
                >
                  {/* Card header */}
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-[#20235A] text-[#D2B87C] transition-colors duration-300 group-hover:bg-[#D2B87C] group-hover:text-[#20235A]">
                      <FileText size={21} strokeWidth={1.6} />
                    </div>

                    <span className="font-serif text-[26px] leading-none text-[#20235A]/15">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  {/* Card content */}
                  <div className="mt-7 flex-1">
                    <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#A88B50]">
                      {doc.category}
                    </p>

                    <h3 className="font-display text-[20px] font-semibold leading-[1.4] text-[#20235A] sm:text-[22px]">
                      {doc.label}
                    </h3>

                    <div className="mt-6 h-px w-10 bg-[#D2B87C] transition-all duration-300 group-hover:w-16" />
                  </div>

                  {/* Card actions */}
                  <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-[#20235A]/10 pt-5">
                    {doc.moreHref ? (
                      <Link
                        href={doc.href}
                        target="_blank"
                        className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 bg-[#20235A] px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.08em] text-white transition-colors duration-300 hover:bg-[#343879]"
                      >
                        View Pdf
                        <ArrowRight size={15} />
                      </Link>
                    ) : (
                      <a
                        href={doc.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 bg-[#20235A] px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.08em] text-white transition-colors duration-300 hover:bg-[#343879]"
                      >
                        View PDF
                        <ExternalLink size={14} />
                      </a>
                    )}

                    <a
                      href={doc.href}
                      download
                      className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 border border-[#20235A]/15 px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#20235A] transition-all duration-300 hover:border-[#D2B87C] hover:bg-[#D2B87C]/15"
                    >
                      <Download size={15} />
                      Download
                    </a>
                  </div>
                </article>
              ))}
            </div>

            {/* Bottom note */}
            <div className="mt-10 flex flex-col gap-4 border-l-2 border-[#D2B87C] bg-[#FAF7F2] px-5 py-5 sm:flex-row sm:items-center sm:px-7">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-[#20235A]/[0.06] text-[#A88B50]">
                <ShieldCheck size={21} />
              </div>

              <div>
                <h3 className="text-sm font-semibold text-[#20235A]">
                  Institutional Transparency
                </h3>

                <p className="mt-1 text-xs leading-6 text-[#777168] sm:text-sm">
                  These documents are provided for public reference
                  and institutional information. Please refer to the
                  respective documents for official details.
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
