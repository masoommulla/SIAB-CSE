"use client";

import React, { useEffect, useRef } from "react";

interface EventDetailsSectionProps {
  onExploreDomains?: () => void;
  onRegister?: (e?: React.MouseEvent) => void;
}

interface EventPanel {
  index: string;
  eyebrow: string;
  word: string;
  title: string;
  desc: string;
  pills: string[];
  bg: string;
  fg: string;
  accent: string;
  pillBg: string;
  pillBorder: string;
  image: string;
  imageAlt: string;
  imageClass: string;
  statLabel: string;
  statValue: string;
  ctaLabel: string;
  ctaHref: string;
  ctaExternal?: boolean;
  ctaScrollTarget?: string;
}

const EVENT_PANELS: EventPanel[] = [
  {
    index: "01",
    eyebrow: "ARENA VENUE",
    word: "VENUE",
    title: "KLECET Campus Arena",
    desc: "Department of Computer Science & Engineering, KLE College of Engineering & Technology, Chikodi. Event runs from 9:00 AM to 7:00 PM on 26th November 2026.",
    pills: [
      "Gigabit LAN & Wi-Fi",
      "Mentorship & Jury Pitch",
      "24/7 Power Backup",
    ],
    bg: "#0a0a0a",
    fg: "#ffffff",
    accent: "#a3a3a3",
    pillBg: "rgba(255,255,255,0.08)",
    pillBorder: "rgba(255,255,255,0.14)",
    image: "/images/location.avif",
    imageAlt: "KLECET Campus Arena Map",
    imageClass: "object-cover",
    statLabel: "Coordinates",
    statValue: "16.4258° N, 74.5986° E",
    ctaLabel: "Open in Google Maps",
    ctaHref: "https://maps.app.goo.gl/CdUfT6EThXswZaRCA",
    ctaExternal: true,
  },
  {
    index: "02",
    eyebrow: "RULEBOOK & DOCS",
    word: "RULES",
    title: "Rules & Guidelines",
    desc: "One-day event (9:00 AM – 7:00 PM). Teams of 3–5 members, live problem reveal on event day, AI tools allowed, and ₹150 registration fee per team across all branches.",
    pills: [
      "9:00 AM – 7:00 PM",
      "3–5 Members",
      "AI Tools Allowed",
      "All Branches Eligible",
    ],
    bg: "#ffffff",
    fg: "#0a0a0a",
    accent: "#525252",
    pillBg: "rgba(0,0,0,0.06)",
    pillBorder: "rgba(0,0,0,0.12)",
    image: "/images/H-B2.png",
    imageAlt: "STARTUP IN A BOX Guidelines Graphic",
    imageClass: "object-contain p-4 sm:p-6 bg-neutral-950",
    statLabel: "Event Window",
    statValue: "Nov 26 · 9AM–7PM",
    ctaLabel: "View Guidelines",
    ctaHref: "#guidelines",
    ctaScrollTarget: "guidelines",
  },
];

const HeadingSlidePanel: React.FC = () => (
  <div className="w-screen min-w-[100vw] shrink-0 h-full flex flex-col items-center justify-center px-6 md:px-14 lg:px-20 bg-white text-black relative">
    <div className="max-w-5xl mx-auto text-center">
      <span className="font-mono text-[11px] sm:text-xs md:text-sm uppercase tracking-[0.25em] text-neutral-500 font-bold block mb-3 sm:mb-4">
        [ Resources &amp; Location ]
      </span>
      <h2
        id="events-details-heading"
        className="font-display text-4xl sm:text-6xl lg:text-[6.5rem] text-black uppercase tracking-wider leading-[0.95] select-none mb-4 sm:mb-6"
      >
        Event Details
        <br />
        &amp; Venue
      </h2>
      <p className="font-body text-neutral-600 text-sm sm:text-base lg:text-lg leading-relaxed max-w-2xl mx-auto mb-8 sm:mb-10">
        Essential directives, venue coordinates, and official rules for STARTUP IN A BOX 2026. Scroll down to explore horizontally.
      </p>
      <div className="inline-flex items-center gap-3 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-neutral-500 border border-black/15 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full">
        <span>Scroll to explore</span>
        <span aria-hidden="true">&rarr;</span>
      </div>
    </div>
  </div>
);

const EventSlidePanel: React.FC<{ panel: EventPanel }> = ({ panel }) => {
  const isDark = panel.bg !== "#ffffff";

  return (
    <div
      className="w-screen min-w-[100vw] shrink-0 h-[100dvh] flex flex-col justify-center px-5 sm:px-10 md:px-14 lg:px-20 py-14 sm:py-16"
      style={{ backgroundColor: panel.bg, color: panel.fg }}
    >
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 lg:gap-14 items-center">
        {/* Left Editorial Text Column */}
        <div className="lg:col-span-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3 mb-2 sm:mb-4">
              <span
                className="font-mono text-[10px] sm:text-xs font-bold uppercase tracking-[0.22em]"
                style={{ color: panel.accent }}
              >
                {panel.index} · {panel.eyebrow}
              </span>
            </div>
            <h3
              className="font-display text-4xl sm:text-6xl lg:text-[5.75rem] uppercase leading-[0.9] tracking-tight mb-2 sm:mb-5"
              style={{ color: panel.fg }}
            >
              {panel.word}
            </h3>
            <h4 className="font-display text-base sm:text-xl lg:text-2xl font-medium mb-2 sm:mb-4 opacity-95 tracking-wide">
              {panel.title}
            </h4>
            <p className="font-body text-xs sm:text-sm lg:text-base leading-relaxed opacity-75 max-w-xl mb-4 sm:mb-6">
              {panel.desc}
            </p>
          </div>

          {/* Pills */}
          <div className="flex flex-wrap gap-1.5 sm:gap-2.5 mb-4 sm:mb-7">
            {panel.pills.map((pill) => (
              <span
                key={pill}
                className="rounded-full px-2.5 sm:px-3.5 py-1 sm:py-1.5 font-mono text-[10px] sm:text-xs font-medium tracking-wide border"
                style={{
                  backgroundColor: panel.pillBg,
                  borderColor: panel.pillBorder,
                }}
              >
                {pill}
              </span>
            ))}
          </div>

          {/* Action Link/Button */}
          <div>
            {panel.ctaExternal ? (
              <a
                href={panel.ctaHref}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2.5 px-5 sm:px-6 py-2.5 sm:py-3 font-mono text-[10px] sm:text-xs font-bold uppercase tracking-widest border transition-colors duration-200 ${
                  isDark
                    ? "bg-white text-black border-white hover:bg-neutral-200"
                    : "bg-black text-white border-black hover:bg-neutral-800"
                }`}
              >
                <span>{panel.ctaLabel}</span>
                <i className="fa-solid fa-arrow-up-right-from-square text-[10px]" />
              </a>
            ) : (
              <a
                href={panel.ctaHref}
                onClick={(e) => {
                  e.preventDefault();
                  const el =
                    document.getElementById(
                      panel.ctaScrollTarget || "guidelines"
                    ) || document.getElementById("opening");
                  el?.scrollIntoView({ behavior: "smooth" });
                }}
                className={`inline-flex items-center gap-2.5 px-5 sm:px-6 py-2.5 sm:py-3 font-mono text-[10px] sm:text-xs font-bold uppercase tracking-widest border transition-colors duration-200 ${
                  isDark
                    ? "bg-white text-black border-white hover:bg-neutral-200"
                    : "bg-black text-white border-black hover:bg-neutral-800"
                }`}
              >
                <span>{panel.ctaLabel}</span>
                <i className="fa-solid fa-arrow-down text-[10px]" />
              </a>
            )}
          </div>
        </div>

      {/* Right Visual Card Column */}
        <div className="lg:col-span-6 w-full">
          <div
            className={`relative rounded-2xl sm:rounded-[28px] overflow-hidden shadow-xl aspect-[4/3] max-h-[38dvh] sm:max-h-[44dvh] lg:max-h-[62vh] w-full border ${
              isDark ? "border-white/15" : "border-black/10"
            }`}
          >
            <img
              src={panel.image}
              alt={panel.imageAlt}
              draggable={false}
              onContextMenu={(e) => e.preventDefault()}
              className={`h-full w-full ${panel.imageClass} select-none pointer-events-none`}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
            <div className="absolute bottom-3 left-3 right-3 sm:bottom-5 sm:left-5 sm:right-5 flex items-center justify-between rounded-xl sm:rounded-2xl bg-black/65 px-3.5 py-2 sm:px-5 sm:py-3.5 text-white border border-white/15">
              <span className="font-mono text-[9px] sm:text-[11px] uppercase tracking-widest text-white/75">
                {panel.statLabel}
              </span>
              <span className="font-mono text-[10px] sm:text-xs lg:text-sm font-semibold text-white">
                {panel.statValue}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default function EventDetailsSection({
  onExploreDomains: _onExploreDomains,
  onRegister: _onRegister,
}: EventDetailsSectionProps) {
  const trackWrapRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const trackWrap = trackWrapRef.current;
    const rail = railRef.current;
    const progress = progressRef.current;
    if (!trackWrap || !rail) return;

    let rafId = 0;
    let lastHoriz = -1;

    const update = () => {
      const rect = trackWrap.getBoundingClientRect();
      const vh = window.innerHeight;
      if (rect.bottom < -vh || rect.top > vh * 2) return;

      const scrollable = rect.height - vh;
      if (scrollable <= 0) return;

      const raw = Math.min(1, Math.max(0, -rect.top / scrollable));

      // On desktop (>=1024px): slide 0 -> 0.65 then hold Rules fixed while Why Participate overlaps
      // On mobile (<1024px): slide cleanly 0 -> 1.0 horizontally with zero section overlapping
      const isDesktop = window.innerWidth >= 1024;
      const horiz = isDesktop ? Math.min(1, raw / 0.65) : raw;

      if (Math.abs(horiz - lastHoriz) < 0.0005) return;
      lastHoriz = horiz;

      rail.style.transform = `translate3d(${(-horiz * 200).toFixed(3)}vw, 0, 0)`;
      if (progress) {
        progress.style.transform = `scaleX(${horiz.toFixed(4)})`;
      }
    };

    const schedule = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });

    const lenis = (window as any).__lenis;
    if (lenis && typeof lenis.on === "function") {
      lenis.on("scroll", update);
    }

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (lenis && typeof lenis.off === "function") {
        lenis.off("scroll", update);
      }
    };
  }, []);

  return (
    <section
      id="overview"
      className="relative z-10 w-full bg-white"
      aria-labelledby="events-details-heading"
    >
      {/* Unified Pinned Horizontal Scroll Track on BOTH Desktop & Mobile (Full dynamic height 100dvh, zero air gap) */}
      <div
        ref={trackWrapRef}
        className="relative h-[300dvh] lg:h-[360vh]"
      >
        <div className="sticky top-0 h-[100dvh] w-full overflow-hidden">
          <div
            ref={railRef}
            className="flex h-full will-change-transform"
            style={{ width: "300vw", transform: "translate3d(0vw, 0, 0)" }}
          >
            <HeadingSlidePanel />
            {EVENT_PANELS.map((panel) => (
              <EventSlidePanel key={panel.index} panel={panel} />
            ))}
          </div>

          {/* Minimal Scroll Progress Rail */}
          <div className="pointer-events-none absolute bottom-5 sm:bottom-7 left-1/2 -translate-x-1/2 flex items-center gap-3 sm:gap-4 z-30">
            <span className="font-mono text-[10px] font-bold tracking-[0.2em] uppercase text-neutral-500 bg-white/90 px-2 py-0.5 rounded">
              00
            </span>
            <div className="w-24 sm:w-32 h-[2px] bg-neutral-400/35 overflow-hidden rounded-full">
              <div
                ref={progressRef}
                className="h-full w-full bg-neutral-600 origin-left scale-x-0"
              />
            </div>
            <span className="font-mono text-[10px] font-bold tracking-[0.2em] uppercase text-neutral-500 bg-white/90 px-2 py-0.5 rounded">
              02
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
