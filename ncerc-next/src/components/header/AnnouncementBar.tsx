"use client";

type Announcement = {
  text: string;
  href: string;
  external?: boolean;
  label?: string;
};

const announcements: Announcement[] = [
  {
    text: "Study in India",
    href: "/study-in-india",
    external: false,
    label: "Important",
  },
  {
    text: "New Admissions Open 2027",
    href: "https://admissions.nehrucolleges.com/application-form",
    external: true,
    label: "New",
  },
];

export default function AnnouncementBar() {
  return (
    <section className="border-t border-white/10 bg-navy-950 text-white">
      <div className="mx-auto flex max-w-8xl items-stretch">
        <div className="hidden shrink-0 items-center bg-gold-500 px-5 py-2.5 text-xs font-semibold tracking-wide text-navy-950 sm:flex">
          Announcements
        </div>

        <div className="relative flex min-w-0 flex-1 items-center overflow-hidden py-3">
          <div className="announcement-track flex w-max items-center">
            {[0, 1].map((group) => (
              <div
                key={group}
                className="flex shrink-0 items-center"
                aria-hidden={group === 1}
              >
                {announcements.map((item, index) => (
                  <a
                    key={`${group}-${index}`}
                    href={item.href}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noopener noreferrer" : undefined}
                    className="mx-8 inline-flex shrink-0 items-center gap-2 whitespace-nowrap text-sm text-white/85 hover:text-gold-400"
                  >
                    {item.label && (
                      <span className="rounded-sm bg-red-500 px-1.5 py-0.5 text-[10px] font-semibold uppercase text-white">
                        {item.label}
                      </span>
                    )}
                    {item.text}
                  </a>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        .announcement-track {
          animation: marquee 30s linear infinite;
          will-change: transform;
        }

        .announcement-track:hover {
          animation-play-state: paused;
        }

        @keyframes marquee {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .announcement-track {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
}