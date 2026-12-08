"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  ChevronDown,
  ExternalLink,
  GraduationCap,
} from "lucide-react";
import type { NavItem } from "./navigation";

function isMegaMenu(item: NavItem) {
  return Boolean(item.children?.some((child) => child.children?.length));
}

function SimpleLink({
  item,
  className,
  showArrow = false,
  onClick,
}: {
  item: NavItem;
  className: string;
  showArrow?: boolean;
  onClick?: () => void;
}) {
  const href = item.href ?? "#";

  const content = (
    <>
      <span className="leading-snug">{item.label}</span>

      {showArrow &&
        (item.external ? (
          <ExternalLink
            size={13}
            strokeWidth={1.8}
            className="shrink-0 text-slate-400 transition-colors duration-200 group-hover/link:text-gold-500"
          />
        ) : (
          <ArrowUpRight
            size={14}
            strokeWidth={1.8}
            className="shrink-0 -translate-x-1 opacity-0 transition-all duration-200 group-hover/link:translate-x-0 group-hover/link:opacity-100"
          />
        ))}
    </>
  );

  if (item.external) {
    return (
      <a
        href={href}
        target={item.target ?? "_blank"}
        rel="noopener noreferrer"
        onClick={onClick}
        className={className}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={href} onClick={onClick} className={className}>
      {content}
    </Link>
  );
}

/* ============================================================
   RESPONSIVE SCROLLABLE DROPDOWN (About Us, Academics, etc.)
============================================================ */

function DropdownMenu({
  item,
  isOpen,
  onClose,
}: {
  item: NavItem;
  isOpen: boolean;
  onClose: () => void;
}) {
  const count = item.children?.length ?? 0;

  return (
    <div
      className={`
        absolute left-1/2 top-[calc(100%+14px)] z-50
        w-[min(340px,calc(100vw-2rem))]
        -translate-x-1/2
        overflow-hidden rounded-2xl
        border border-slate-200/80
        bg-white
        shadow-2xl shadow-navy-950/15
        ring-1 ring-black/[0.03]
        transition-all duration-200 ease-out
        ${isOpen
          ? "visible translate-y-0 opacity-100"
          : "invisible translate-y-2 opacity-0 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100"
        }
      `}
    >
      {/* Top Gold Bar */}
      <div className="h-[3px] w-full bg-gold-500" />

      {/* Fixed Header */}
      <div className="flex items-center justify-between border-b border-slate-100 bg-white px-5 pb-3 pt-3.5">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-gold-500">
            Explore
          </p>
          <p className="mt-0.5 text-sm font-semibold text-navy-950">
            {item.label}
          </p>
        </div>
      </div>

      {/* Scrollable Vertical Container */}
      <div
        className="
          max-h-[min(380px,calc(100vh-190px))]
          overflow-y-auto
          overscroll-contain
          p-2
          scrollbar-thin
          [&::-webkit-scrollbar]:w-1.5
          [&::-webkit-scrollbar-track]:rounded-full
          [&::-webkit-scrollbar-track]:bg-slate-100/80
          [&::-webkit-scrollbar-thumb]:rounded-full
          [&::-webkit-scrollbar-thumb]:bg-slate-300
          hover:[&::-webkit-scrollbar-thumb]:bg-gold-500
        "
      >
        <div className="space-y-0.5">
          {item.children?.map((child) => (
            <div key={child.label} className="group/link">
              <SimpleLink
                item={child}
                showArrow
                onClick={onClose}
                className="
                  flex items-center justify-between gap-3
                  rounded-xl px-3 py-2.5
                  text-[13px] font-medium
                  text-slate-700
                  transition-all duration-200
                  hover:bg-slate-50
                  hover:pl-4
                  hover:text-navy-950
                "
              />
            </div>
          ))}
        </div>
      </div>

      {/* Scroll Hint Footer when list is long */}
      {count > 8 && (
        <div className="border-t border-slate-200/80 bg-slate-100/90 px-4 py-2 text-center">
          <p className="text-[10px] font-semibold text-navy-950">
            Scroll to view all {count} sections
          </p>
        </div>
      )}
    </div>
  );
}

/* ============================================================
   DEPARTMENTS MEGA MENU (Responsive width + vertical scroll)
============================================================ */

function MegaMenu({
  item,
  isOpen,
  onClose,
}: {
  item: NavItem;
  isOpen: boolean;
  onClose: () => void;
}) {
  const columns = item.children ?? [];
  const btech = columns.find((column) => column.label === "B.Tech");
  const mtech = columns.find((column) => column.label === "M.Tech");
  const otherPrograms = columns.filter(
    (column) => column.label !== "B.Tech" && column.label !== "M.Tech"
  );

  return (
    <div
      className={`
        fixed left-1/2 top-[96px] z-50
        w-[min(920px,calc(100vw-2rem))]
        -translate-x-1/2
        overflow-hidden
        rounded-[22px]
        border border-slate-200/80
        bg-white
        shadow-[0_25px_70px_rgba(15,47,132,0.16)]
        ring-1 ring-black/[0.02]
        transition-all duration-250 ease-out
        ${isOpen
          ? "visible translate-y-0 opacity-100"
          : "invisible translate-y-2 opacity-0 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100"
        }
      `}
    >
      <div className="h-[3px] w-full bg-gold-500" />

      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
        <div className="flex items-center gap-3.5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy-950 text-white shadow-lg shadow-navy-950/10">
            <GraduationCap size={20} strokeWidth={1.7} />
          </div>
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-500">
              Academic Programmes
            </p>
            <h3 className="mt-0.5 text-base font-semibold text-navy-950">
              Departments & Programmes
            </h3>
          </div>
        </div>
      </div>

      {/* Scrollable Body for smaller laptop screens */}
      <div
        className="
          max-h-[calc(100vh-210px)]
          overflow-y-auto
          overscroll-contain
          p-5
          [&::-webkit-scrollbar]:w-1.5
          [&::-webkit-scrollbar-track]:bg-slate-100
          [&::-webkit-scrollbar-thumb]:rounded-full
          [&::-webkit-scrollbar-thumb]:bg-slate-300
        "
      >
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1fr_1fr_200px]">
          {/* B.TECH */}
          {btech && (
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
              <div className="border-b border-slate-100 bg-slate-50/80 px-4 py-3.5">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold text-navy-950">
                      {btech.label}
                    </p>
                    <p className="mt-0.5 text-[10px] text-slate-400">
                      Undergraduate Programmes
                    </p>
                  </div>
                  <span className="flex h-6 min-w-6 items-center justify-center rounded-full bg-navy-950 px-2 text-[10px] font-semibold text-white">
                    {btech.children?.length ?? 0}
                  </span>
                </div>
              </div>

              <div className="p-2">
                {btech.children?.map((program) => (
                  <div key={program.label} className="group/link">
                    <SimpleLink
                      item={program}
                      showArrow
                      onClick={onClose}
                      className="flex min-h-[36px] items-center justify-between gap-2 rounded-lg px-3 py-2 text-[11.5px] leading-4 text-slate-600 transition-all duration-200 hover:bg-slate-50 hover:pl-3.5 hover:text-navy-950"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* M.TECH */}
          {mtech && (
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
              <div className="border-b border-slate-100 bg-slate-50/80 px-4 py-3.5">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold text-navy-950">
                      {mtech.label}
                    </p>
                    <p className="mt-0.5 text-[10px] text-slate-400">
                      Postgraduate Programmes
                    </p>
                  </div>
                  <span className="flex h-6 min-w-6 items-center justify-center rounded-full bg-navy-950 px-2 text-[10px] font-semibold text-white">
                    {mtech.children?.length ?? 0}
                  </span>
                </div>
              </div>

              <div className="p-2">
                {mtech.children?.map((program) => (
                  <div key={program.label} className="group/link">
                    <SimpleLink
                      item={program}
                      showArrow
                      onClick={onClose}
                      className="flex min-h-[36px] items-center justify-between gap-2 rounded-lg px-3 py-2 text-[11.5px] leading-4 text-slate-600 transition-all duration-200 hover:bg-slate-50 hover:pl-3.5 hover:text-navy-950"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* OTHER PROGRAMMES */}
          <div className="flex flex-col rounded-2xl bg-navy-950 p-4 text-white">
            <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-gold-400">
              Other Programmes
            </p>
            <p className="mt-1.5 text-sm font-semibold leading-5">
              Specialised programmes
            </p>

            <div className="mt-4 space-y-2">
              {otherPrograms.map((program) => (
                <div key={program.label}>
                  <SimpleLink
                    item={program}
                    onClick={onClose}
                    className="flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2.5 text-[12px] font-medium text-white/90 transition-all duration-200 hover:border-gold-400/30 hover:bg-white/[0.09] hover:text-gold-400"
                  />
                  <p className="px-2 pt-1 text-[9px] text-white/40">
                    {program.label === "MCA"
                      ? "Master of Computer Applications"
                      : "Master of Business Administration"}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="flex items-center justify-between border-t border-slate-100 bg-slate-50/60 px-6 py-2.5">
        <p className="text-[10px] text-slate-400">
          Undergraduate & postgraduate education
        </p>
        <div className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-gold-500" />
          <span className="text-[10px] font-medium text-slate-500">
            NCERC Academic Community
          </span>
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   DESKTOP MENU ITEM
============================================================ */

function DesktopMenuItem({
  item,
  isOpen,
  onToggle,
  onClose,
}: {
  item: NavItem;
  isOpen: boolean;
  onToggle: () => void;
  onClose: () => void;
}) {
  const hasChildren = Boolean(item.children?.length);

  if (!hasChildren) {
    return (
      <div className="group relative">
        <SimpleLink
          item={item}
          onClick={onClose}
          className="relative flex items-center whitespace-nowrap px-2.5 py-2 text-[13px] font-medium text-white drop-shadow-sm transition-colors duration-200 hover:text-gold-400 xl:px-3 xl:text-sm"
        />
        <span className="absolute bottom-0 left-3 right-3 h-px origin-left scale-x-0 bg-gold-400 transition-transform duration-200 group-hover:scale-x-100" />
      </div>
    );
  }

  return (
    <div className="group relative">
      <button
        type="button"
        onClick={onToggle}
        className="relative flex items-center gap-1 whitespace-nowrap px-2.5 py-2 text-[13px] font-medium text-white drop-shadow-sm transition-colors duration-200 hover:text-gold-400 xl:gap-1.5 xl:px-3 xl:text-sm"
        aria-haspopup="true"
        aria-expanded={isOpen}
      >
        <span>{item.label}</span>

        <ChevronDown
          size={14}
          strokeWidth={1.8}
          className={`transition-transform duration-250 group-hover:rotate-180 ${isOpen ? "rotate-180 text-gold-400" : ""
            }`}
        />

        <span className="absolute bottom-0 left-3 right-3 h-px origin-left scale-x-0 bg-gold-400 transition-transform duration-200 group-hover:scale-x-100" />
      </button>

      {isMegaMenu(item) ? (
        <MegaMenu item={item} isOpen={isOpen} onClose={onClose} />
      ) : (
        <DropdownMenu item={item} isOpen={isOpen} onClose={onClose} />
      )}
    </div>
  );
}

/* ============================================================
   DESKTOP NAVIGATION
============================================================ */

export default function DesktopNavigation({
  items,
}: {
  items: NavItem[];
}) {
  const [openLabel, setOpenLabel] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenLabel(null);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenLabel(null);
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <nav
      ref={navRef}
      aria-label="Primary"
      className="hidden items-center lg:flex"
    >
      {items.map((item) => (
        <DesktopMenuItem
          key={item.label}
          item={item}
          isOpen={openLabel === item.label}
          onToggle={() =>
            setOpenLabel((prev) => (prev === item.label ? null : item.label))
          }
          onClose={() => setOpenLabel(null)}
        />
      ))}
    </nav>
  );
}