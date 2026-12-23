import Link from "next/link";
import {
  ArrowUpRight,
  ClipboardCheck,
  Download,
  FileText,
  Network,
  ShieldCheck,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

import SiteHeader from "@/components/header/SiteHeader";
import FooterSection from "@/components/home/FooterSection";
import OrganizationalChart from "../../../../public/images/NCERC-OC-chart.jpg";
import { asset } from "@/lib/asset";

type DisclosureItem = {
  title: string;
  description: string;
  type: string;
  href: string;
  icon: LucideIcon;
  /** true = internal Next.js route, false = PDF / external URL */
  internal: boolean;
  /** true = trigger browser file download */
  download?: boolean;
};

const disclosures: DisclosureItem[] = [
  {
    title: "Courses Applied for NBA",
    description:
      "List of programmes submitted for accreditation by the National Board of Accreditation (NBA).",
    type: "PDF Document",
    href: asset("/documents/about-us/mandatory_disclosure/Mandatory_Disclosure_NBA.pdf"),
    icon: FileText,
    internal: false,
  },
  {
    title: "Organizational Chart",
    description:
      "The administrative structure of the institution and how its offices and departments are organized.",
    type: "Image File",
    href: OrganizationalChart.src,
    icon: Network,
    internal: false,
    download: true,
  },
  {
    title: "Mandatory Disclosure",
    description:
      "Approvals and statutory information that the institution is required to publish.",
    type: "Approvals",
    href: "#",
    icon: ClipboardCheck,
    internal: false,
  },
];

const cardClassName =
  "group relative flex h-full min-w-0 flex-col justify-between gap-8 overflow-hidden rounded-2xl bg-white p-6 shadow-lg shadow-navy-950/5 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-navy-950/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-500 sm:p-8";

function DisclosureCard({
  item,
  index,
}: {
  item: DisclosureItem;
  index: number;
}) {
  const { icon: Icon, title, description, type, href, internal, download } = item;

  const content = (
    <>
      <span className="pointer-events-none absolute right-6 top-4 font-display text-5xl font-bold text-slate-100 sm:text-6xl">
        0{index + 1}
      </span>

      <div className="relative min-w-0">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-navy-950 transition-colors duration-300 group-hover:bg-gold-500">
          <Icon
            size={20}
            strokeWidth={1.5}
            className="text-gold-500 transition-colors duration-300 group-hover:text-navy-950"
          />
        </span>

        <span className="mt-6 block text-xs font-semibold uppercase tracking-wide text-gold-500">
          {type}
        </span>

        <h3 className="mt-2 break-words font-display text-xl font-semibold leading-snug text-navy-950 sm:text-2xl">
          {title}
        </h3>

        <p className="mt-3 break-words text-sm leading-relaxed text-slate-600">
          {description}
        </p>
      </div>

      <span className="relative inline-flex w-fit items-center gap-2 text-sm font-semibold uppercase tracking-wide text-navy-950 transition group-hover:text-gold-500">
        {download ? "Download Image" : internal ? "View Page" : "Open"}
        {download ? (
          <Download
            size={16}
            className="shrink-0 transition-transform duration-300 group-hover:translate-y-0.5"
          />
        ) : (
          <ArrowUpRight
            size={16}
            className="shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        )}
      </span>
    </>
  );

  if (internal) {
    return (
      <Link
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={cardClassName}
      >
        {content}
      </Link>
    );
  }

  return (
    <a
      href={href}
      download={download ? "NCERC-Organizational-Chart.jpg" : undefined}
      target={download ? undefined : "_blank"}
      rel={download ? undefined : "noopener noreferrer"}
      className={cardClassName}
    >
      {content}
    </a>
  );
}

export default function DisclosurePage() {
  return (
    <main className="w-full max-w-[100vw] overflow-x-clip bg-white">
      <SiteHeader />
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-[#20235A]">
        {/* Background */}
        <div className="absolute inset-0 -z-20">
          {/* Optional background image */}
          {/* <Image
      src="/images/management/pkdas.jpg"
      alt=""
      fill
      priority
      sizes="100vw"
      className="object-cover object-center opacity-[0.13] grayscale"
    /> */}
        </div>

        {/* Background gradient */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-[#20235A]/95 via-[#20235A]/90 to-[#15183f]/95" />

        {/* Decorative elements */}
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
                  Transparency &amp; Compliance
                </span>
              </div>

              <h1 className="m-0 mt-5 max-w-4xl font-display text-[44px] font-semibold leading-[1.03] tracking-[-0.025em] text-white sm:text-[56px] lg:text-[66px]">
                Mandatory
                <span className="block text-[#D2B87C]">Disclosure.</span>
              </h1>

              <div
                aria-hidden="true"
                className="mt-6 h-px w-20 bg-[#D2B87C]"
              />

              <p className="m-0 mt-6 max-w-2xl text-base leading-8 text-white/70 sm:text-lg">
                Access the official documents and information that NCERC
                publishes for students, parents, regulators and the public.
              </p>
            </div>

            {/* Hero statement */}
            <div className="max-w-sm border-l-2 border-[#D2B87C] py-2 pl-6">
              <p className="m-0 text-xs font-semibold uppercase tracking-[0.16em] text-[#D2B87C]">
                Institutional Transparency
              </p>

              <h2 className="m-0 mt-4 font-serif text-[30px] font-normal leading-tight text-white">
                Openness. Trust.
                <br />
                <span className="italic text-[#D2B87C]">
                  Accountability.
                </span>
              </h2>

              <p className="m-0 mt-4 max-w-[260px] text-sm leading-[1.9] text-white/70">
                Promoting transparency through accessible information,
                institutional disclosures and public documents.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Disclosure links */}
      <section className="w-full overflow-hidden bg-[#faf7f2] py-20">
        <div className="mx-auto w-full max-w-8xl px-6">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-3">
                <span className="h-px w-10 shrink-0 bg-gold-500" />
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-500">
                  Documents
                </span>
              </div>

              <h2 className="mt-4 font-display text-3xl font-semibold leading-tight text-navy-950 sm:text-4xl">
                Official records,
                <br />
                <span className="text-gold-500">available to everyone.</span>
              </h2>
            </div>

            <p className="max-w-md text-sm leading-relaxed text-slate-600 sm:text-base">
              Select a card below to view or download the relevant document.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {disclosures.map((item, index) => (
              <DisclosureCard key={item.title} item={item} index={index} />
            ))}
          </div>
        </div>
      </section>



      <FooterSection />
    </main>
  );
}