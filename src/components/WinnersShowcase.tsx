"use client";

import React, { useEffect, useRef } from "react";

export interface WinnerTeam {
  rankBadge: string;
  rankNumber: string;
  name: string;
  len: number;
  projectTitle: string;
  description: string;
  teamId?: string;
  leader?: string;
  members: string;
  award: string;
  techStack?: string[];
  highlightMetric?: string;
  panelBg: string;
  image?: string;
  pptUrl?: string;
  pptDownloadName?: string;
  repoUrl?: string;
  zipUrl?: string;
  liveUrl?: string;
}

export const winnersData: WinnerTeam[] = [
  {
    rankBadge: "1st Place Champion",
    rankNumber: "01",
    name: "GRIND",
    len: 5,
    projectTitle:
      "Franchise Micro-Cold Storage Network & Crate-Level Booking Platform",
    description:
      "A franchise micro-cold-storage network and app letting small vegetable farmers (1–5 acres) book crate space by the hour or day with an instant QR pass, compare live mandi trends against storage cost, and sell pre-cooled batches directly to verified wholesalers.",
    teamId: "SIB-033",
    members: "Kalmesh · Arahad · Sagar · Akshit · Darshan",
    award: "1st Place",
    techStack: [
      "React.js",
      "Tailwind CSS",
      "Supabase (PostgreSQL)",
      "Live Mandi Price Engine",
      "QR Gate Pass API",
    ],
    highlightMetric: "₹15–₹20 / crate / day",
    panelBg: "#0d0d0d",
    pptUrl: "/winners/1st_rank.pptx",
    pptDownloadName: "1st_Rank_Grind_SIB-033.pptx",
  },
  {
    rankBadge: "1st Runner Up",
    rankNumber: "02",
    name: "WE-NNOVATE",
    len: 10,
    projectTitle:
      "LifeLine LoRaVo — Off-Grid LoRa Push-to-Talk Emergency Voice Device",
    description:
      "A portable, low-cost, LoRa-based push-to-talk emergency voice communication device that lets people exchange short voice messages directly device-to-device — without SIM cards, cellular towers, Wi-Fi, or internet. Built with an emergency SOS broadcast button and ultra-low-power multi-day battery life.",
    teamId: "SIB-016",
    members: "Sharawil · Amruta · Atharva · Ashwini · Shreeya",
    award: "2nd Place",
    techStack: [
      "ESP32",
      "SX1278 LoRa",
      "C/C++ (Arduino IDE)",
      "I2S Audio",
    ],
    highlightMetric: "Zero-network voice SOS",
    panelBg: "#171717",
    pptUrl: "/winners/2nd_rank.pptx",
    pptDownloadName: "2nd_Rank_We-nnovate_SIB-016.pptx",
  },
  {
    rankBadge: "2nd Runner Up",
    rankNumber: "03",
    name: "GESTURE CONTROL",
    len: 15,
    projectTitle: "Wireless Finger Gesture Controlled Device",
    description:
      "A compact, lightweight, and rechargeable wearable controller using an ESP32-C3 Super Mini and MPU-6050 3-axis accelerometer/gyroscope to translate hand movements into wireless Bluetooth HID cursor control with tactile left- and right-click buttons for presentations and media.",
    members:
      "Swati Teradale (2KD25EC046) · Prajwal Narute (2KD25EC021) · Bhagyashree Gumate (2KD25EC013) · Ashish Patil (2KD25EC010)",
    award: "3rd Place",
    techStack: [
      "ESP32-C3 Super Mini",
      "MPU-6050 Sensor",
      "Bluetooth HID",
      "Tactile Buttons",
      "Li-Po Battery",
    ],
    highlightMetric: "₹700 prototype cost",
    panelBg: "#000000",
    pptUrl: "/winners/3rd_rank.pptx",
    pptDownloadName: "3rd_Rank_Gesture_Control_Device.pptx",
  },
];

interface WinnersShowcaseProps {
  isStandalone?: boolean;
}

const WinnerVisual: React.FC<{ winner: WinnerTeam }> = ({ winner }) => (
  <figure className="winner-visual relative aspect-[4/5] lg:max-h-[76svh] w-full overflow-hidden rounded-2xl border border-white/10 bg-neutral-950 will-change-transform">
    {winner.image ? (
      <img
        src={winner.image}
        alt={`${winner.name} winning team project`}
        width={1200}
        height={1500}
        loading="lazy"
        draggable={false}
        className="winner-img w-full h-full object-cover will-change-transform"
      />
    ) : (
      <div className="winner-img w-full h-full flex flex-col justify-between p-7 sm:p-9 bg-gradient-to-br from-neutral-900 via-neutral-950 to-black relative overflow-hidden will-change-transform">
        {/* Subtle editorial grid */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)",
            backgroundSize: "36px 36px",
          }}
        />
        <div className="relative z-10 flex items-center justify-between gap-2">
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-neutral-400">
            {winner.rankBadge}
          </span>
          <span className="font-mono text-[10px] uppercase tracking-widest text-neutral-500">
            {winner.teamId || "SIAB 2026"}
          </span>
        </div>

        <div className="relative z-10 my-auto">
          <span
            className="block font-light leading-none tracking-tighter text-white/95 select-none"
            style={{
              fontFamily: "'Instrument Sans', sans-serif",
              fontSize: "clamp(108px, 14vw, 210px)",
            }}
          >
            {winner.rankNumber}
          </span>
          <span className="block font-display text-lg sm:text-2xl uppercase tracking-[0.14em] text-neutral-300 mt-3">
            {winner.name}
          </span>
          {winner.highlightMetric && (
            <span className="inline-block mt-4 px-3 py-1 rounded-full border border-white/15 bg-white/5 font-mono text-[10px] uppercase tracking-widest text-neutral-300">
              {winner.highlightMetric}
            </span>
          )}
        </div>

        <div className="relative z-10 flex items-center justify-between border-t border-white/10 pt-3.5">
          <span className="font-mono text-[10px] text-neutral-500 uppercase tracking-wider">
            Startup in a Box 2026
          </span>
          <span className="font-mono text-[10px] text-neutral-300 uppercase tracking-wider">
            PPTX
          </span>
        </div>
      </div>
    )}
  </figure>
);

const WinnerActions: React.FC<{ winner: WinnerTeam }> = ({ winner }) => (
  <div className="flex flex-wrap items-center gap-2.5 pt-2">
    {winner.pptUrl && (
      <a
        href={winner.pptUrl}
        download={
          winner.pptDownloadName || `${winner.name.replace(/\s+/g, "_")}.pptx`
        }
        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-none bg-white hover:bg-neutral-200 text-black font-mono text-[11px] font-bold uppercase tracking-widest transition-all duration-200"
        title="Download Presentation PPT"
      >
        <i className="fa-solid fa-file-powerpoint text-xs" />
        <span>Download PPT</span>
        <i className="fa-solid fa-download text-[9px]" />
      </a>
    )}
    {winner.repoUrl && (
      <a
        href={winner.repoUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-none bg-transparent hover:bg-white hover:text-black text-white border border-white/25 font-mono text-[11px] font-semibold uppercase tracking-widest transition-all duration-200"
      >
        <i className="fa-brands fa-github text-xs" />
        <span>Git Repo</span>
      </a>
    )}
    {winner.zipUrl && (
      <a
        href={winner.zipUrl}
        download={`${winner.name.replace(/\s+/g, "_")}_Project.zip`}
        className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-none bg-transparent hover:bg-white hover:text-black text-white border border-white/25 font-mono text-[11px] font-semibold uppercase tracking-widest transition-all duration-200"
      >
        <i className="fa-solid fa-file-zipper text-xs" />
        <span>Project Zip</span>
      </a>
    )}
    {winner.liveUrl && (
      <a
        href={winner.liveUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-none bg-white hover:bg-neutral-200 text-black font-mono text-[11px] font-bold uppercase tracking-widest transition-all duration-200"
      >
        <i className="fa-solid fa-bolt text-xs" />
        <span>Live Demo</span>
      </a>
    )}
  </div>
);

export default function WinnersShowcase({
  isStandalone = false,
}: WinnersShowcaseProps) {
  const runRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLOListElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const run = runRef.current;
    const track = trackRef.current;
    const progressEl = progressRef.current;
    if (!run || !track) return;

    const panels = Array.from(track.querySelectorAll<HTMLElement>(".winner-panel"));
    // Cache child refs once to avoid querySelector thrashing on every scroll frame
    const panelItems = panels.map((panel) => ({
      rank: panel.querySelector<HTMLElement>(".winner-rank"),
      img: panel.querySelector<HTMLElement>(".winner-img"),
    }));
    let rafId = 0;
    let lastRaw = -1;

    const update = () => {
      if (window.innerWidth < 1024) {
        track.style.transform = "";
        return;
      }

      const rect = run.getBoundingClientRect();
      const vh = window.innerHeight;
      // Skip work completely when offscreen
      if (rect.bottom < -vh || rect.top > vh * 2) return;

      const scrollable = rect.height - vh;
      if (scrollable <= 0) return;

      const raw = Math.min(1, Math.max(0, -rect.top / scrollable));
      if (Math.abs(raw - lastRaw) < 0.0005) return;
      lastRaw = raw;

      const maxX = (panels.length - 1) * 100; // 200vw for 3 panels
      track.style.transform = `translate3d(${(-raw * maxX).toFixed(3)}vw, 0, 0)`;

      if (progressEl) {
        progressEl.style.transform = `scaleX(${raw.toFixed(4)})`;
      }

      // GPU-light translate3d parallax on rank numeral (no expensive scale rasterization hitch)
      panelItems.forEach(({ rank, img }, i) => {
        if (i === 0) return;
        const localProgress = Math.min(
          1,
          Math.max(0, raw * (panels.length - 1) - (i - 1))
        );
        if (rank) {
          rank.style.transform = `translate3d(${((1 - localProgress) * 20).toFixed(2)}%, 0, 0)`;
        }
        if (img) {
          img.style.transform = `translate3d(${((1 - localProgress) * -6).toFixed(2)}%, 0, 0)`;
        }
      });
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
    <div className={`w-full text-white ${isStandalone ? "pt-10" : "pt-4"}`}>
      {/* Winners Section Header */}
      <header className="w-full max-w-7xl mx-auto px-6 md:px-12 lg:px-16 pb-12 sm:pb-16 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-10 items-end">
        <p className="lg:col-span-12 font-mono text-[11px] uppercase tracking-[0.22em] text-neutral-400">
          [ Champions of STARTUP IN A BOX ]
        </p>
        {isStandalone ? (
          <h1 className="lg:col-span-7 font-display text-3xl sm:text-5xl lg:text-6xl uppercase tracking-wider leading-[0.98] text-white">
            Three teams, one standard of innovation.
          </h1>
        ) : (
          <h2 className="lg:col-span-7 font-display text-3xl sm:text-5xl lg:text-6xl uppercase tracking-wider leading-[0.98] text-white">
            Three teams, one standard of innovation.
          </h2>
        )}
        <p className="lg:col-span-5 font-body text-xs sm:text-sm md:text-base text-neutral-400 leading-relaxed max-w-md lg:justify-self-end">
          Meet the top 3 winning teams of STARTUP IN A BOX 2026. Scroll to move horizontally through each winner&apos;s idea, stack, and presentation deck.
        </p>
      </header>

      {/* Desktop: Pinned Horizontal Winners Track (3 full-viewport panels, each a shade darker) */}
      <div
        ref={runRef}
        className="hidden lg:block relative w-full"
        style={{ height: `calc(100svh + ${(winnersData.length - 1) * 85}svh)` }}
      >
        <div className="sticky top-0 h-[100svh] w-full overflow-hidden">
          <ol
            ref={trackRef}
            className="flex h-full list-none p-0 m-0 will-change-transform"
            style={{
              width: `${winnersData.length * 100}vw`,
              transform: "translate3d(0vw, 0, 0)",
            }}
          >
            {winnersData.map((winner) => (
              <li
                key={`${winner.rankNumber}-${winner.name}`}
                className="winner-panel w-screen min-w-[100vw] shrink-0 h-full grid grid-cols-12 gap-10 xl:gap-14 items-center px-12 xl:px-20 py-14 border-l border-white/5 first:border-l-0"
                style={{ backgroundColor: winner.panelBg }}
              >
                {/* Left Column: Giant Rank Numeral (top) + Team Copy (bottom) */}
                <div className="col-span-7 h-full flex flex-col justify-between py-4 min-w-0">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <span className="px-2.5 py-0.5 bg-white text-black font-mono text-[10px] font-black uppercase tracking-widest">
                        {winner.rankBadge}
                      </span>
                      {winner.teamId && (
                        <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-neutral-400">
                          {winner.teamId}
                        </span>
                      )}
                    </div>
                    <p
                      className="winner-rank font-light leading-[0.88] tracking-tighter text-white select-none will-change-transform"
                      style={{
                        fontFamily: "'Instrument Sans', sans-serif",
                        fontSize: "clamp(84px, 12vw, 190px)",
                      }}
                    >
                      {winner.rankNumber}
                    </p>
                  </div>

                  <div className="space-y-4 max-w-xl">
                    <h3 className="font-display text-3xl xl:text-4xl uppercase tracking-wider text-white leading-tight">
                      {winner.name}
                    </h3>
                    <p className="font-body text-base xl:text-lg font-medium text-neutral-200 leading-snug">
                      {winner.projectTitle}
                    </p>
                    <p className="font-body text-xs xl:text-sm text-neutral-400 leading-relaxed">
                      {winner.description}
                    </p>
                    <div className="pt-2 border-t border-white/10">
                      <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500 mb-1">
                        Team Members
                      </span>
                      <p className="font-body text-xs text-neutral-300">
                        {winner.members}
                      </p>
                    </div>
                    {winner.techStack && winner.techStack.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {winner.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-1 bg-white/[0.06] border border-white/10 font-mono text-[10px] text-neutral-300 tracking-wide"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}
                    <WinnerActions winner={winner} />
                  </div>
                </div>

                {/* Right Column: Full-height Visual Poster */}
                <div className="col-span-5 flex items-center justify-center">
                  <WinnerVisual winner={winner} />
                </div>
              </li>
            ))}
          </ol>

          {/* Minimal Scroll Progress Rail */}
          <div className="pointer-events-none absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-4 z-30">
            <span className="font-mono text-[10px] font-bold tracking-[0.2em] text-neutral-400">
              01
            </span>
            <div className="w-32 h-[1px] bg-white/20 overflow-hidden">
              <div
                ref={progressRef}
                className="h-full w-full bg-white origin-left scale-x-0"
              />
            </div>
            <span className="font-mono text-[10px] font-bold tracking-[0.2em] text-neutral-400">
              03
            </span>
          </div>
        </div>
      </div>

      {/* Mobile / Tablet: Full-Screen Editorial Sticky Deck (60fps pure CSS stacking, zero lag) */}
      <ol className="lg:hidden relative list-none p-0 m-0">
        {winnersData.map((winner, idx) => (
          <li
            key={`mobile-${winner.rankNumber}-${winner.name}`}
            className={`sticky top-0 min-h-[100dvh] px-5 pt-7 pb-10 flex flex-col justify-between overflow-hidden ${
              idx > 0
                ? "rounded-t-[32px] border-t border-white/25 shadow-[0_-24px_60px_rgba(0,0,0,0.92)]"
                : "border-t border-white/10"
            }`}
            style={{
              backgroundColor: idx === 1 ? "#111111" : idx === 2 ? "#000000" : "#070707",
              zIndex: idx + 1,
            }}
          >
            {/* Giant Subtle Watermark Rank Numeral for Editorial Depth */}
            <span
              aria-hidden="true"
              className="pointer-events-none select-none absolute -right-4 top-8 font-light leading-none tracking-tighter text-white/[0.045]"
              style={{
                fontFamily: "'Instrument Sans', sans-serif",
                fontSize: "13rem",
              }}
            >
              {winner.rankNumber}
            </span>

            {/* Top Segmented Rank Progress Header */}
            <div className="relative z-10 space-y-4">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-1 bg-white text-black font-mono text-[10px] font-black uppercase tracking-widest rounded-full">
                    {winner.rankNumber} &bull; {winner.rankBadge}
                  </span>
                  {winner.teamId && (
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-400">
                      {winner.teamId}
                    </span>
                  )}
                </div>
                <span className="font-mono text-[10px] font-bold tracking-[0.2em] text-neutral-500">
                  {winner.rankNumber} / 0{winnersData.length}
                </span>
              </div>

              {/* 3-segment progress bar */}
              <div className="grid grid-cols-3 gap-1.5">
                {winnersData.map((seg, sIdx) => (
                  <div
                    key={seg.rankNumber}
                    className={`h-[2px] rounded-full ${
                      sIdx <= idx ? "bg-white" : "bg-white/20"
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Center Editorial Hero Content */}
            <div className="relative z-10 my-auto py-6 space-y-4">
              <div>
                <h3
                  className="font-display text-4xl sm:text-5xl uppercase tracking-wider text-white leading-[0.95]"
                >
                  {winner.name}
                </h3>
                {winner.highlightMetric && (
                  <div className="inline-flex items-center gap-2 mt-3 px-3 py-1 rounded-full bg-white/[0.08] border border-white/20 font-mono text-[10px] uppercase tracking-[0.18em] text-white">
                    <span className="w-1.5 h-1.5 rounded-full bg-white" />
                    <span>{winner.highlightMetric}</span>
                  </div>
                )}
              </div>

              <div className="p-4 rounded-2xl bg-white/[0.04] border border-white/12 space-y-2.5">
                <p className="font-body text-sm sm:text-base font-semibold text-white leading-snug">
                  {winner.projectTitle}
                </p>
                <p className="font-body text-xs sm:text-sm text-neutral-300 leading-relaxed">
                  {winner.description}
                </p>
              </div>

              {/* Team Members */}
              <div className="pt-2 border-t border-white/10">
                <span className="block font-mono text-[9px] uppercase tracking-[0.22em] text-neutral-500 mb-1">
                  Team Members
                </span>
                <p className="font-body text-xs text-neutral-200 leading-relaxed">
                  {winner.members}
                </p>
              </div>

              {/* Tech Stack Chips */}
              {winner.techStack && winner.techStack.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {winner.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-md bg-white/[0.06] border border-white/12 font-mono text-[10px] text-neutral-200 tracking-wide"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Bottom Full-Width Action Bar */}
            <div className="relative z-10 pt-3 border-t border-white/10">
              {winner.pptUrl && (
                <a
                  href={winner.pptUrl}
                  download={
                    winner.pptDownloadName ||
                    `${winner.name.replace(/\s+/g, "_")}.pptx`
                  }
                  className="w-full inline-flex items-center justify-center gap-2.5 px-5 py-3.5 rounded-xl bg-white text-black font-mono text-xs font-black uppercase tracking-widest active:scale-[0.98] transition-transform"
                  title="Download Presentation PPT"
                >
                  <i className="fa-solid fa-file-powerpoint text-sm" />
                  <span>Download Presentation Deck</span>
                  <i className="fa-solid fa-download text-[10px]" />
                </a>
              )}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
