
"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { asset } from "@/lib/asset";

type Facility = {
  src: string;
  label: string;
};

const facilities: Facility[] = [
  {
    src: asset("/images/dpt/mba/facilities/board-room.png"),
    label: "Board Room",
  },
  {
    src: asset("/images/dpt/mba/facilities/canteen2.png"),
    label: "Canteen",
  },
  {
    src: asset("/images/dpt/mba/facilities/g-hostel-2.jpeg"),
    label: "Girl's Hostel",
  },
  {
    src: asset("/images/dpt/mba/facilities/gym.jpeg"),
    label: "Gym",
  },
  {
    src: asset("/images/dpt/mba/facilities/indoor.jpeg"),
    label: "Indoor Games",
  },
  {
    src: asset("/images/dpt/mba/facilities/outdoor.png"),
    label: "Outdoor Games",
  },
  {
    src: asset("/images/dpt/mba/facilities/management.png"),
    label: "Management Games",
  },
  {
    src: asset("/images/dpt/mba/facilities/placement-cell.jpeg"),
    label: "Placement Cell",
  },
  {
    src: asset("/images/dpt/mba/facilities/Principal-room-1.jpeg"),
    label: "Principal Room",
  },
  {
    src: asset("/images/dpt/mba/facilities/pre_sports_room.jpeg"),
    label: "Sports Room",
  },
  {
    src: asset("/images/dpt/mba/facilities/pre_yoga.jpeg"),
    label: "Yoga Room",
  },
  {
    src: asset("/images/dpt/mba/facilities/TRANSPORT-(2).jpeg"),
    label: "Transport",
  },
];

export default function FacilitiesGallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const close = useCallback(() => {
    setActiveIndex(null);
  }, []);

  const showPrev = useCallback(() => {
    setActiveIndex((current) =>
      current === null
        ? null
        : (current - 1 + facilities.length) % facilities.length
    );
  }, []);

  const showNext = useCallback(() => {
    setActiveIndex((current) =>
      current === null ? null : (current + 1) % facilities.length
    );
  }, []);

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowLeft") showPrev();
      if (event.key === "ArrowRight") showNext();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeIndex, close, showPrev, showNext]);

  const activeItem =
    activeIndex !== null ? facilities[activeIndex] : null;

  return (
    <>
      {/* Facilities Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {facilities.map((item, index) => (
          <button
            key={item.label}
            type="button"
            onClick={() => setActiveIndex(index)}
            aria-label={`View ${item.label}`}
            className="group relative block aspect-[16/9] overflow-hidden border border-slate-200 bg-slate-100 shadow-sm transition-shadow hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
          >
            <Image
              src={item.src}
              alt={item.label}
              fill
              unoptimized
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />

            <span className="absolute inset-x-0 bottom-0 border-t-4 border-gold-500 bg-navy-950/85 px-4 py-3 text-left font-display text-base font-bold uppercase text-white">
              {item.label}
            </span>
          </button>
        ))}
      </div>

      {/* Image Lightbox */}
      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.label}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-navy-950/95 p-4 sm:p-8"
          onClick={close}
        >
          {/* Close Button */}
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              close();
            }}
            aria-label="Close image viewer"
            className="absolute right-4 top-4 z-30 flex h-11 w-11 items-center justify-center bg-white/10 text-white transition-colors hover:bg-gold-500 hover:text-navy-950"
          >
            <X size={24} />
          </button>

          {/* Previous Button */}
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              showPrev();
            }}
            aria-label="Previous image"
            className="absolute left-3 top-1/2 z-30 flex h-11 w-11 -translate-y-1/2 items-center justify-center bg-white/10 text-white transition-colors hover:bg-gold-500 hover:text-navy-950 sm:left-6"
          >
            <ChevronLeft size={26} />
          </button>

          {/* Active Image */}
          <figure
            className="relative z-20 flex w-full max-w-5xl flex-col items-center"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="relative h-[65vh] w-full sm:h-[75vh]">
              <Image
                src={activeItem.src}
                alt={activeItem.label}
                fill
                unoptimized
                priority
                sizes="100vw"
                className="object-contain"
              />
            </div>

            <figcaption className="mt-4 text-center text-sm font-medium text-slate-300">
              {activeItem.label}
              <span className="ml-3 text-gold-400">
                {(activeIndex ?? 0) + 1} / {facilities.length}
              </span>
            </figcaption>
          </figure>

          {/* Next Button */}
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              showNext();
            }}
            aria-label="Next image"
            className="absolute right-3 top-1/2 z-30 flex h-11 w-11 -translate-y-1/2 items-center justify-center bg-white/10 text-white transition-colors hover:bg-gold-500 hover:text-navy-950 sm:right-6"
          >
            <ChevronRight size={26} />
          </button>
        </div>
      )}
    </>
  );
}