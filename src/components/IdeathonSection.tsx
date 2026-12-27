"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { WebShotButton } from "./WebShotButton";

interface IdeathonSectionProps {
  onRegister?: (e?: React.MouseEvent) => void;
}

interface JourneyStage {
  number: string;
  tag: string;
  title: string;
  content: React.ReactNode;
  meta: string;
}

const stages: JourneyStage[] = [
  {
    number: "01",
    tag: "Problem Reveal",
    title: "Live Problem Statement Reveal",
    content: (
      <p className="text-sm sm:text-base leading-relaxed text-neutral-600 max-w-[48ch]">
        Problem statements are revealed <strong className="text-black">ONLY on the event day</strong> (26th November). Branch-specific challenges cover{" "}
        <strong className="text-black">CSE, AI &amp; DS, ECE, Mechanical, Civil, MBA, MCA</strong>, ensuring opportunities for every department. You can also join under{" "}
        <strong className="text-black">Open Innovation</strong> with your own idea.
      </p>
    ),
    meta: "EVENT DAY • BRANCH-SPECIFIC & OPEN INNOVATION",
  },
  {
    number: "02",
    tag: "Idea Development",
    title: "Brainstorm & Build Your Startup",
    content: (
      <p className="text-sm sm:text-base leading-relaxed text-neutral-600 max-w-[48ch]">
        Teams of <strong className="text-black">3–5 members</strong> brainstorm solutions, develop a concept or prototype, and create a business model. No advanced coding required — the focus is on{" "}
        <strong className="text-black">creativity, innovation, and entrepreneurial thinking</strong>. AI tools are allowed!
      </p>
    ),
    meta: "3–5 MEMBERS • AI TOOLS PERMITTED",
  },
  {
    number: "03",
    tag: "Evaluation Criteria",
    title: "Judging Rubric",
    content: (
      <div className="text-xs sm:text-sm text-neutral-600 space-y-1.5 max-w-[48ch]">
        <div>
          <strong className="text-black font-mono uppercase tracking-wider text-xs">Innovation</strong> &amp; Novelty of Idea
        </div>
        <div>
          <strong className="text-black font-mono uppercase tracking-wider text-xs">Feasibility</strong> &amp; Practical Solution
        </div>
        <div>
          <strong className="text-black font-mono uppercase tracking-wider text-xs">Problem-Solving</strong> Approach
        </div>
        <div>
          <strong className="text-black font-mono uppercase tracking-wider text-xs">Prototype</strong> Quality &amp; Demo
        </div>
        <div>
          <strong className="text-black font-mono uppercase tracking-wider text-xs">Business Potential</strong> &amp; Presentation
        </div>
      </div>
    ),
    meta: "5-POINT JURY EVALUATION RUBRIC",
  },
  {
    number: "04",
    tag: "Rules & Guidelines",
    title: "Event Rules",
    content: (
      <p className="text-sm sm:text-base leading-relaxed text-neutral-600 max-w-[48ch]">
        Each team must have <strong className="text-black">3–5 members</strong>. Every participant can be part of only one team. Plagiarism and unethical practices are{" "}
        <strong className="text-black">strictly prohibited</strong>. All teams must follow the event timeline. Registration fee:{" "}
        <strong className="text-black">₹150 per team</strong>.
      </p>
    ),
    meta: "ZERO PLAGIARISM • ₹150 PER TEAM",
  },
  {
    number: "05",
    tag: "Final Pitch",
    title: "Pitch Before the Jury",
    content: (
      <p className="text-sm sm:text-base leading-relaxed text-neutral-600 max-w-[48ch]">
        Teams present their startup ideas, prototypes, models, applications, or conceptual demonstrations before a panel of judges. Compete for the{" "}
        <strong className="text-black">₹15,000+ prize pool</strong> and earn participation certificates!
      </p>
    ),
    meta: "₹15,000+ PRIZE POOL • CERTIFICATES",
  },
];

export default function IdeathonSection({
  onRegister,
}: IdeathonSectionProps = {}) {
  const listTrackRef = useRef<HTMLDivElement>(null);
  const laneRef = useRef<HTMLDivElement>(null);
  const discRef = useRef<HTMLDivElement>(null);
  const trailRef = useRef<HTMLDivElement>(null);
  const rowRefs = useRef<(HTMLLIElement | null)[]>([]);
  const [activeCount, setActiveCount] = useState(1);

  // Scroll-driven vertical pulse disc & inking phases
  useEffect(() => {
    const listTrack = listTrackRef.current;
    const lane = laneRef.current;
    const disc = discRef.current;
    const trail = trailRef.current;
    if (!listTrack || !lane) return;

    let rafId = 0;

    const update = () => {
      const laneRect = lane.getBoundingClientRect();
      const trackRect = listTrack.getBoundingClientRect();
      const vh = window.innerHeight;
      const discSize = window.innerWidth < 640 ? 34 : 42;
      const maxTravel = Math.max(0, laneRect.height - discSize);

      // Start when track top reaches 68% of viewport, end when track bottom reaches 58%
      const startY = vh * 0.68;
      const endY = vh * 0.58;
      const totalDist = trackRect.height + (startY - endY);
      const progress =
        totalDist > 0
          ? Math.min(1, Math.max(0, (startY - trackRect.top) / totalDist))
          : 0;

      const discY = progress * maxTravel;
      if (disc) {
        disc.style.width = `${discSize}px`;
        disc.style.height = `${discSize}px`;
        disc.style.transform = `translate3d(0, ${discY.toFixed(1)}px, 0)`;
      }
      if (trail) {
        trail.style.height = `${(discY + discSize * 0.5).toFixed(1)}px`;
      }

      const currentY = discY + discSize * 0.5;
      let passed = 1;
      rowRefs.current.forEach((row, idx) => {
        if (!row) return;
        const r = row.getBoundingClientRect();
        const center = r.top - laneRect.top + Math.min(r.height * 0.35, 52);
        if (currentY >= center - 12) {
          passed = Math.max(passed, idx + 1);
        }
      });

      setActiveCount((prev) => (prev !== passed ? passed : prev));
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
      id="ideathon-page"
      className="relative z-20 bg-white text-black py-20 sm:py-28 lg:py-32 font-body"
      aria-labelledby="ns-title"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Sticky Copy & Halftone Visual Frame (MindOverMatterSection style) */}
          <div className="lg:col-span-5 lg:sticky lg:top-12 space-y-5">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-black/[0.05] border border-black/15 text-black font-mono text-[10px] sm:text-[11px] tracking-[0.18em] uppercase font-bold">
              <span className="w-1.5 h-1.5 rounded-full bg-black" />
              <span>5 Phases of the Challenge</span>
            </div>

            <h2
              id="ns-title"
              className="font-display text-4xl sm:text-5xl md:text-6xl text-black uppercase font-normal leading-[0.96] tracking-wider"
            >
              The Journey.
              <br />
              <span className="text-neutral-500">Idea to Startup.</span>
            </h2>

            <p className="font-body text-sm sm:text-base md:text-lg text-neutral-600 leading-relaxed max-w-[42ch]">
              Five structured phases taking your real-world problem from initial reveal to a startup pitch before the jury.
            </p>

            {/* Editorial Visual with Subtle Halftone Dot Overlay */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="relative aspect-[16/10] rounded-[2rem] overflow-hidden border border-black/15 bg-neutral-100 shadow-xl mt-4"
            >
              <img
                src="/images/page1img.png"
                alt="STARTUP IN A BOX Innovation Journey"
                loading="lazy"
                draggable={false}
                className="w-full h-full object-cover select-none pointer-events-none"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 opacity-20 pointer-events-none"
                style={{
                  backgroundImage:
                    "radial-gradient(#000000 1px, transparent 1px)",
                  backgroundSize: "8px 8px",
                }}
              />
              <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 bg-gradient-to-t from-black/85 via-black/35 to-transparent flex items-center justify-between">
                <span className="font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.16em] text-white/90">
                  5 Structured Phases
                </span>
                <span className="px-3 py-1 rounded-full bg-white text-black font-mono text-[10px] font-extrabold uppercase tracking-[0.12em]">
                  Nov 26 · 9AM–7PM
                </span>
              </div>
            </motion.div>
          </div>

          {/* Right Track: Scroll-Driven Vertical Lane + Inking Phases */}
          <div
            ref={listTrackRef}
            className="lg:col-span-7 grid grid-cols-[36px_minmax(0,1fr)] sm:grid-cols-[44px_minmax(0,1fr)] gap-x-5 sm:gap-x-8"
          >
            {/* Vertical Traveling Pulse Disc Lane */}
            <div ref={laneRef} className="relative h-full">
              <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-[2px] bg-black/15 rounded-full" />

              {/* Halftone dot trail growing behind disc */}
              <div
                ref={trailRef}
                aria-hidden="true"
                className="absolute top-0 left-1/2 -translate-x-1/2 w-5 rounded-b-full pointer-events-none opacity-65"
                style={{ height: "21px" }}
              >
                <div
                  className="w-full h-full rounded-b-full"
                  style={{
                    backgroundImage:
                      "radial-gradient(#000000 1.6px, transparent 1.6px)",
                    backgroundSize: "6px 6px",
                  }}
                />
              </div>

              {/* Traveling circular disc */}
              <div
                ref={discRef}
                aria-hidden="true"
                className="relative z-10 mx-auto rounded-full bg-black border-2 border-black shadow-lg flex items-center justify-center will-change-transform"
                style={{ width: "42px", height: "42px" }}
              >
                <div className="w-2.5 h-2.5 rounded-full bg-white" />
              </div>
            </div>

            {/* Phase Rows */}
            <ol className="flex flex-col border-b border-black/15 list-none p-0 m-0">
              {stages.map((stage, idx) => {
                const isInked = idx < activeCount;

                return (
                  <li
                    key={stage.number}
                    ref={(el) => {
                      rowRefs.current[idx] = el;
                    }}
                    className="py-8 sm:py-10 border-t border-black/15 grid grid-cols-1 sm:grid-cols-[auto_minmax(0,1fr)] gap-x-6 gap-y-4 items-start"
                  >
                    <span
                      className={`inline-flex items-center justify-center px-4 py-2 rounded-full border-2 font-mono text-[11px] font-extrabold tracking-[0.14em] uppercase transition-all duration-300 whitespace-nowrap ${
                        isInked
                          ? "bg-black border-black text-white shadow-md scale-[1.03]"
                          : "bg-transparent border-black/35 text-black"
                      }`}
                    >
                      Phase {stage.number}
                    </span>

                    <div className="space-y-2.5">
                      <span className="block font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-neutral-500">
                        {stage.tag}
                      </span>
                      <h3 className="font-display text-xl sm:text-2xl md:text-3xl text-black uppercase tracking-wide leading-tight">
                        {stage.title}
                      </h3>
                      {stage.content}
                      <p className="pt-1 font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.14em] text-neutral-500">
                        {stage.meta}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>

        {/* Bottom Event Summary Ledger & Action */}
        <div className="w-full max-w-4xl mx-auto mt-16 sm:mt-20">
          <div className="border-y border-black/20 bg-white px-5 py-6 sm:px-8 sm:py-6 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="grid grid-cols-3 gap-4 sm:gap-8 text-left">
              <div>
                <span className="block font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.18em] text-neutral-500">
                  Deadline
                </span>
                <span className="block font-display text-xs sm:text-sm font-bold text-black uppercase mt-1">
                  24 Nov 2026
                </span>
              </div>
              <div className="border-l border-black/15 pl-4 sm:pl-6">
                <span className="block font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.18em] text-neutral-500">
                  Team Fee
                </span>
                <span className="block font-display text-xs sm:text-sm font-bold text-black uppercase mt-1">
                  ₹150 / Team
                </span>
              </div>
              <div className="border-l border-black/15 pl-4 sm:pl-6">
                <span className="block font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.18em] text-neutral-500">
                  Eligibility
                </span>
                <span className="block font-display text-xs sm:text-sm font-bold text-black uppercase mt-1">
                  All Branches
                </span>
              </div>
            </div>

            <div className="w-full md:w-auto shrink-0">
              <WebShotButton
                size="md"
                shape="square"
                color="#000000"
                inkColor="#000000"
                onClick={
                  onRegister
                    ? onRegister
                    : () => {
                        window.location.href = "/closed";
                      }
                }
                className="font-mono text-xs sm:text-sm font-bold uppercase tracking-wider h-12 px-8 cursor-pointer rounded-none border border-black bg-black text-white w-full md:w-auto flex items-center justify-center"
              >
                <span>Registration Closed</span>
              </WebShotButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
