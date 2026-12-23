
"use client";

import { ArrowRight, Play } from "lucide-react";

import SiteHeader from "@/components/header/SiteHeader";
import AboutSection from "@/components/home/AboutSection";
import ExploreCampus from "@/components/home/ExploreCampus";
import CourseSection from "@/components/home/CourseSection";
import HighlightsSection from "@/components/home/HighlightsSection";
import NcpirSection from "@/components/home/NcpirSection";
import NewsEventsSection from "@/components/home/NewsEventsSection";
// import UpcomingEventsSection from "@/components/home/UpcomingEventsSection";
import FaqSection from "@/components/home/FaqSection";
import PlacementSection from "@/components/home/PlacementSection";
import CampusFacilitieSection from "@/components/home/CampusFacilitieSection";
// import CommunitySection from "@/components/home/CommunitySection";
import AnnouncementBar from "@/components/header/AnnouncementBar";
// import AluminiSection from "@/components/home/AluminiSection";
import CollegeInteractionSection from "@/components/home/CollegeInteractionSection";
import FooterSection from "@/components/home/FooterSection";

import collegeHorizontalImage from "../../public/images/college_horizontal.webp";
import highlightsImage from "../../public/images/campus_walk.png";
import ncpirImage from "../../public/images/ncpir_handshake.png";
import { asset } from "@/lib/asset";

const accreditationLogos = [
  {
    name: "NAAC",
    image: asset("/images/accreditation-logos/Naac-ncerc.webp"),
  },
  {
    name: "KTU Affiliated",
     image: asset("/images/accreditation-logos/ktu.webp "),
  },
  {
    name: "AICTE",
     image: asset("/images/accreditation-logos/aicte.webp "),
  },
  {
    name: "ISO Certified",
    image: asset("/images/accreditation-logos/iso.webp "),
  },
  {
    name: "NBA",
     image: asset("/images/accreditation-logos/nba.webp "),
  },
  {
    name: "KIRF",
     image: asset("/images/accreditation-logos/kirf.webp "),
  },
  {
    name: "Autonomous",
     image: asset("/images/accreditation-logos/Autonomous blk-01.webp "),
  },
];

export default function Home() {
  return (
    <main className="flex flex-col bg-white">

      {/* =========================================================
          PREMIUM CINEMATIC ENGINEERING HERO
      ========================================================= */}
      <section className="relative isolate h-[100svh] min-h-[620px] w-full overflow-hidden bg-[#101629] md:h-[100dvh] md:min-h-[680px]">

        {/* Full-bleed campus video */}
        <div className="absolute inset-0 z-0 overflow-hidden bg-[#101629]">
          <video
            autoPlay
            muted
            playsInline
            loop
            preload="auto"
            className="absolute left-1/2 top-1/2 h-full w-full -translate-x-1/2 -translate-y-1/2 object-cover"
          >
            <source
              src="https://ngi-group-bucket.s3.ap-southeast-2.amazonaws.com/videos/hero-video/NCERC+2021+RE++EDIT+2+1.webm"
              type="video/webm"
            />
            Your browser does not support HTML5 video.
          </video>
        </div>

        {/* A restrained, even black shade only; no gradients or decorative overlays. */}
        <div className="pointer-events-none absolute inset-0 z-10 bg-black/25" />

        {/* Header */}
        <div className="absolute inset-x-0 top-0 z-40">
          <SiteHeader />
        </div>

        {/* Main hero content */}
        <div className="relative z-20 mx-auto flex h-full max-w-[1440px] items-center px-6 pb-24 pt-28 sm:px-10 md:px-14 lg:px-20">
          <div className="max-w-[690px]">
            <div className="mb-6 flex items-center gap-3">
              <span className="h-px w-10 bg-[#D2B87C]" />
              <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-white/90 sm:text-[11px]">
                Nehru College of Engineering &amp; Research Centre
              </p>
            </div>

            <h1 className="max-w-[650px] font-serif text-[clamp(2.65rem,5.3vw,4.65rem)] font-medium leading-[1.08] tracking-[-0.035em] text-white">
              Engineering
              <span className="mt-1 block text-[#E3C98F]">the Future.</span>
            </h1>

            <p className="mt-5 max-w-[440px] text-sm font-normal leading-7 text-white/90 sm:text-[15px]">
              Discover ideas. Build skills. Create impact.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="https://admissions.nehrucolleges.com/application-form"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-12 items-center justify-center gap-3 rounded-sm bg-[#D2B87C] px-6 py-3 text-[10px] font-bold uppercase tracking-[0.16em] text-[#20235A] shadow-[0_8px_28px_rgba(0,0,0,0.16)] transition duration-300 hover:bg-white"
              >
                Apply for Admission
                <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1" />
              </a>

              <a
                href="/courses"
                className="group inline-flex min-h-12 items-center justify-center gap-3 rounded-sm border border-white/65 bg-black/10 px-6 py-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-white transition duration-300 hover:border-white hover:bg-white hover:text-[#20235A]"
              >
                Explore Programs
                <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </div>
          </div>
        </div>

        {/* Compact campus tour link */}
        <a
          href="https://newdemo.ncerc.ac.in/360/"
          target="_blank"
          rel="noopener noreferrer"
          className="absolute right-5 top-1/2 z-30 inline-flex -translate-y-1/2 items-center gap-2 rounded-full border border-white/60 bg-black/20 px-3.5 py-2.5 text-[9px] font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-[2px] transition duration-300 hover:border-[#D2B87C] hover:bg-[#D2B87C] hover:text-[#20235A] sm:right-8 sm:px-4 sm:text-[10px]"
          aria-label="Explore the 360 degree campus tour"
        >
          <Play size={12} />
          <span className="hidden sm:inline">Explore Campus</span>
          <span className="sm:hidden">360Â°</span>
        </a>

        {/* Minimal scroll cue */}
        <div className="absolute bottom-7 left-6 z-20 flex items-center gap-3 sm:left-10 md:left-14 lg:left-20">
          <span className="relative block h-9 w-px overflow-hidden bg-white/35">
            <span className="absolute left-0 top-0 h-3 w-px bg-[#D2B87C]" />
          </span>
          <span className="text-[9px] font-medium uppercase tracking-[0.25em] text-white/85">
            Scroll to explore
          </span>
        </div>

        {/* =========================================================
            ACCREDITATION & AFFILIATION LOGOS
        ========================================================= */}
        <div className="absolute inset-x-0 bottom-0 z-30 border-t border-white/15 bg-[#FFFFFF] px-5 py-4 backdrop-blur-md sm:px-10 sm:py-5 md:px-14 lg:px-20">
          <div className="mx-auto grid max-w-[1440px] grid-cols-4 items-center justify-items-center gap-x-5 gap-y-4 sm:grid-cols-7 sm:gap-x-6">
            {accreditationLogos.map((logo) => (
              <div
                key={logo.name}
                className="flex h-10 w-full max-w-[125px] items-center justify-center sm:h-12"
              >
                <img
                  src={logo.image}
                  alt={logo.name}
                  loading="lazy"
                  className="max-h-full max-w-full object-contain   transition duration-300 hover:opacity-100"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Small brand accent */}
        <div className="absolute bottom-0 right-0 z-40 h-1 w-28 bg-[#D2B87C] sm:w-40" />
      </section>

      {/* =========================================================
          ANNOUNCEMENT BAR
      ========================================================= */}
      <div className="w-full">
        <AnnouncementBar />
      </div>

      {/* =========================================================
          PAGE CONTENT SECTIONS
      ========================================================= */}
      <div className="flex flex-col">
        <AboutSection image={collegeHorizontalImage} />

        <ExploreCampus />

        <CourseSection />

        <HighlightsSection image={highlightsImage} />

        <NcpirSection image={ncpirImage} />

        <NewsEventsSection />

        {/* <UpcomingEventsSection /> */}

        <PlacementSection />

        <CampusFacilitieSection />

        {/* <CommunitySection /> */}

        {/* <AluminiSection /> */}

        {/* <CollegeInteractionSection /> */}

        <FaqSection />

        <FooterSection />
      </div>
    </main>
  );
}
