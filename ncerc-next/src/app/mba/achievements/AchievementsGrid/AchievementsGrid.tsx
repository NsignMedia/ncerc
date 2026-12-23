
"use client";

import { useCallback, useEffect, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  X,
  ZoomIn,
} from "lucide-react";
import Image from "next/image";

export type Achievement = {
  number: string;
  title?: string;
  text: string;
  image: string;
  alt: string;
};

type AchievementsGridProps = {
  items: Achievement[];
};

export default function AchievementsGrid({
  items,
}: AchievementsGridProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const close = useCallback(() => {
    setActiveIndex(null);
  }, []);

  const showPrev = useCallback(() => {
    setActiveIndex((current) =>
      current === null
        ? null
        : (current - 1 + items.length) % items.length
    );
  }, [items.length]);

  const showNext = useCallback(() => {
    setActiveIndex((current) =>
      current === null
        ? null
        : (current + 1) % items.length
    );
  }, [items.length]);

  useEffect(() => {
    if (activeIndex === null) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowLeft") showPrev();
      if (event.key === "ArrowRight") showNext();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIndex, close, showPrev, showNext]);

  const activeItem =
    activeIndex !== null ? items[activeIndex] : null;

  return (
    <>
      {/* ACHIEVEMENTS GRID */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item, index) => (
          <article
            key={item.number}
            className="group flex flex-col overflow-hidden border border-[#20235A]/10 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#20235A]/20 hover:shadow-xl"
          >
            {/* IMAGE */}
            <button
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`View larger image: ${item.alt}`}
              className="relative block aspect-[4/3] w-full overflow-hidden border-b border-[#20235A]/10 bg-[#F2EFE8] focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#D2B87C]"
            >
              <Image
                src={item.image}
                alt={item.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-contain p-2 transition-transform duration-500 group-hover:scale-[1.03]"
              />

              {/* ZOOM ICON */}
              <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center bg-[#20235A]/85 text-[#D2B87C] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <ZoomIn className="h-4 w-4" />
              </span>
            </button>

            {/* CONTENT */}
            <div className="flex flex-1 flex-col p-6 sm:p-7">
              <span className="font-serif text-sm text-[#8F7746]">
                {item.number}
              </span>

              {item.title && (
                <h3 className="mt-5 font-serif text-[23px] leading-tight text-[#20235A]">
                  {item.title}
                </h3>
              )}

              <p
                className={`text-sm leading-7 text-[#1E1917]/70 ${item.title ? "mt-4" : "mt-5"
                  }`}
              >
                {item.text}
              </p>

              <div className="mt-auto pt-7">
                <div className="h-px w-8 bg-[#D2B87C] transition-all duration-300 group-hover:w-14" />
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* IMAGE LIGHTBOX */}
      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.alt}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#10152D]/95 p-3 backdrop-blur-sm sm:p-6"
          onClick={close}
        >
          {/* CLOSE BUTTON */}
          <button
            type="button"
            onClick={close}
            aria-label="Close image viewer"
            className="absolute right-4 top-4 z-30 flex h-11 w-11 items-center justify-center border border-white/20 bg-white/5 text-white transition-colors hover:bg-[#D2B87C] hover:text-[#20235A] sm:right-7 sm:top-7"
          >
            <X className="h-5 w-5" />
          </button>

          {/* PREVIOUS BUTTON */}
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              showPrev();
            }}
            aria-label="Previous image"
            className="absolute left-2 top-1/2 z-30 flex h-10 w-10 -translate-y-1/2 items-center justify-center border border-white/20 bg-[#20235A]/70 text-white transition-colors hover:bg-[#D2B87C] hover:text-[#20235A] sm:left-6 sm:h-12 sm:w-12"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>

          {/* IMAGE AND CAPTION */}
          <figure
            className="relative z-10 flex w-full max-w-5xl flex-col items-center px-10 sm:px-14"
            onClick={(event) => event.stopPropagation()}
          >
            {/* IMPORTANT: IMAGE CONTAINER HAS DEFINED HEIGHT */}
            <div className="relative h-[65vh] min-h-[250px] w-full sm:h-[75vh]">
              <Image
                src={activeItem.image}
                alt={activeItem.alt}
                fill
                priority
                sizes="(max-width: 640px) 90vw, (max-width: 1024px) 85vw, 1000px"
                className="object-contain"
              />
            </div>

            {/* CAPTION */}
            <figcaption className="mt-4 max-h-[15vh] max-w-3xl overflow-y-auto text-center text-sm leading-6 text-white/75">
              {activeItem.text}

              <span className="ml-3 whitespace-nowrap font-serif text-[#D2B87C]">
                {(activeIndex ?? 0) + 1} / {items.length}
              </span>
            </figcaption>
          </figure>

          {/* NEXT BUTTON */}
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              showNext();
            }}
            aria-label="Next image"
            className="absolute right-2 top-1/2 z-30 flex h-10 w-10 -translate-y-1/2 items-center justify-center border border-white/20 bg-[#20235A]/70 text-white transition-colors hover:bg-[#D2B87C] hover:text-[#20235A] sm:right-6 sm:h-12 sm:w-12"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </div>
      )}
    </>
  );
}