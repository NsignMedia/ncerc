"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  ChevronDown,
  ExternalLink,
} from "lucide-react";

import type { NavItem } from "./navigation";
import { utilityNavigation } from "./navigation";

/* =========================================================
   MOBILE LEAF
========================================================= */

function MobileLeaf({
  item,
  onNavigate,
  depth = 0,
}: {
  item: NavItem;
  onNavigate: () => void;
  depth?: number;
}) {
  const href = item.href ?? "#";

  const className = `
    group flex items-center justify-between gap-2.5
    rounded-lg
    px-3
    py-2.5
    text-[13px]
    transition-all duration-200
    active:scale-[0.99]
    ${depth > 0
      ? "text-slate-700 hover:bg-white hover:text-navy-950"
      : "text-slate-800 hover:bg-slate-50 hover:text-navy-950"
    }
  `;

  const content = (
    <>
      <span className="leading-snug">{item.label}</span>

      {item.external ? (
        <ExternalLink
          size={13}
          strokeWidth={1.8}
          className="shrink-0 text-slate-400 transition-colors duration-200 group-hover:text-gold-500"
        />
      ) : (
        <ArrowUpRight
          size={14}
          strokeWidth={1.8}
          className="shrink-0 text-slate-400 transition-all duration-200 group-hover:translate-x-0.5 group-hover:text-gold-500"
        />
      )}
    </>
  );

  if (item.external) {
    return (
      <a
        href={href}
        target={item.target ?? "_blank"}
        rel="noopener noreferrer"
        onClick={onNavigate}
        className={className}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={href} onClick={onNavigate} className={className}>
      {content}
    </Link>
  );
}

/* =========================================================
   MOBILE ACCORDION GROUP WITH VERTICAL SCROLLBAR
========================================================= */

function MobileGroup({
  item,
  depth = 0,
  onNavigate,
}: {
  item: NavItem;
  depth?: number;
  onNavigate: () => void;
}) {
  const [open, setOpen] = useState(false);

  const children = item.children ?? [];
  const hasChildren = children.length > 0;

  if (!hasChildren) {
    return (
      <MobileLeaf
        item={item}
        onNavigate={onNavigate}
        depth={depth}
      />
    );
  }

  const isNested = depth > 0;
  const isLongList = children.length > 6;
  const hasSubGroups = children.some((c) => Boolean(c.children?.length));

  return (
    <div
      className={
        isNested
          ? "border-b border-slate-200/70 last:border-none"
          : "border-b border-slate-100 last:border-none"
      }
    >
      {/* ACCORDION BUTTON */}
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls={`mobile-menu-${item.label
          .toLowerCase()
          .replace(/\s+/g, "-")}`}
        className={`
          group flex w-full items-center justify-between
          gap-3
          text-left
          transition-all duration-200
          ${isNested
            ? "px-3 py-3 text-[13px] font-semibold"
            : "px-3.5 py-3.5 text-sm font-semibold"
          }
          ${open ? "text-gold-500" : "text-navy-950"}
        `}
      >
        <span className="flex min-w-0 items-center gap-2.5">
          {!isNested && (
            <span
              className={`
                h-1.5 w-1.5 shrink-0 rounded-full transition-all duration-200
                ${open ? "bg-gold-500" : "bg-slate-300"}
              `}
            />
          )}

          <span className="truncate">{item.label}</span>

          <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-medium text-slate-500">
            {children.length}
          </span>
        </span>

        <span
          className={`
            flex h-7 w-7 shrink-0 items-center justify-center
            rounded-full border transition-all duration-200
            ${open
              ? "border-gold-500 bg-gold-500 text-white"
              : "border-slate-200 bg-white text-slate-500"
            }
          `}
        >
          <ChevronDown
            size={14}
            strokeWidth={1.8}
            className={`transition-transform duration-250 ${open ? "rotate-180" : ""
              }`}
          />
        </span>
      </button>

      {/* ACCORDION CONTENT WITH DEDICATED VERTICAL SCROLL */}
      <div
        id={`mobile-menu-${item.label
          .toLowerCase()
          .replace(/\s+/g, "-")}`}
        className={`
          grid transition-[grid-template-rows,opacity] duration-300 ease-out
          ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}
        `}
      >
        <div className="min-h-0 overflow-hidden">
          <div
            className={`
              mx-2.5 mb-3
              rounded-xl
              border border-slate-200/80
              border-l-2
              bg-slate-50/90
              p-1.5
              ${isNested ? "border-l-gold-500/40" : "border-l-gold-500"}
            `}
          >
            {/* Scrollable inner list so all items stay accessible on phones & tablets */}
            <div
              className={`
                ${isLongList && !hasSubGroups
                  ? "max-h-[42dvh] overflow-y-auto overscroll-contain pr-1 sm:grid sm:grid-cols-2 sm:gap-1"
                  : "space-y-0.5"
                }
                [&::-webkit-scrollbar]:w-1.5
                [&::-webkit-scrollbar-track]:rounded-full
                [&::-webkit-scrollbar-track]:bg-slate-200/60
                [&::-webkit-scrollbar-thumb]:rounded-full
                [&::-webkit-scrollbar-thumb]:bg-slate-400/70
                hover:[&::-webkit-scrollbar-thumb]:bg-gold-500
              `}
            >
              {children.map((child) => (
                <MobileGroup
                  key={child.label}
                  item={child}
                  depth={depth + 1}
                  onNavigate={onNavigate}
                />
              ))}
            </div>

            {isLongList && !hasSubGroups && (
              <div className="mt-1.5 border-t border-slate-200/80 pt-1.5 text-center">
                <span className="text-[10px] font-semibold text-navy-950">
                  Scroll inside list to see all {children.length} options
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   MOBILE & TABLET NAVIGATION
========================================================= */

export default function MobileNavigation({
  items,
  onNavigate,
}: {
  items: NavItem[];
  onNavigate: () => void;
}) {
  return (
    <div
      className="
        absolute left-0 right-0 top-full z-[60]
        border-t border-white/10
        bg-white
        shadow-2xl shadow-black/25
        lg:hidden
      "
    >
      <div
        className="
          mx-auto
          max-h-[calc(100dvh-84px)]
          max-w-8xl
          overflow-y-auto
          overscroll-contain
          px-4 pb-8 pt-3
          sm:px-6
          [&::-webkit-scrollbar]:w-1.5
          [&::-webkit-scrollbar-track]:bg-slate-100
          [&::-webkit-scrollbar-thumb]:rounded-full
          [&::-webkit-scrollbar-thumb]:bg-slate-300
        "
      >
        {/* NAVIGATION HEADER */}
        <div className="mb-2 flex items-center justify-between px-1 py-2.5">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-500">
              Navigation
            </p>
            <p className="mt-0.5 text-sm font-semibold text-navy-950">
              Explore NCERC
            </p>
          </div>

          <div className="flex h-7 px-2.5 items-center justify-center rounded-full bg-slate-100 text-[11px] font-semibold text-slate-600">
            {items.length} Menus
          </div>
        </div>

        {/* PRIMARY NAVIGATION */}
        <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">
          {items.map((item) => (
            <MobileGroup
              key={item.label}
              item={item}
              onNavigate={onNavigate}
            />
          ))}
        </div>

        {/* QUICK ACCESS */}
        <div className="mt-5">
          <div className="mb-2 px-1">
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-400">
              Quick Access
            </p>
          </div>

          <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-50 p-1.5">
            {utilityNavigation.map((item) => (
              <MobileGroup
                key={item.label}
                item={item}
                onNavigate={onNavigate}
              />
            ))}
          </div>
        </div>

        {/* BOTTOM ACCENT */}
        <div className="mt-5 flex items-center justify-center gap-2">
          <span className="h-px flex-1 bg-slate-100" />
          <span className="h-1 w-1 rounded-full bg-gold-500" />
          <span className="h-px flex-1 bg-slate-100" />
        </div>
      </div>
    </div>
  );
}