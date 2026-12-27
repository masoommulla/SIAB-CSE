"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SITE_LAST_UPDATED, SITE_URL } from "@/lib/site";

export const siabFaqs = [
  {
    q: "What is SIAB KLECET (Startup in a Box / SIABCSE)?",
    a: "SIAB KLECET — also known as Startup in a Box 2026 or SIABCSE — is a one-day innovation and entrepreneurship challenge hosted by C-TEC and the Coding Club, Department of Computer Science & Engineering at KLE College of Engineering and Technology (KLECET), Chikodi, Karnataka. Student teams transform real-world problems into startup concepts, prototypes, and business pitches.",
  },
  {
    q: "Who won SIAB KLECET 2026?",
    a: "The top 3 winning teams of SIAB KLECET 2026 are: 1st Place — Grind (Team ID: SIB-033, Franchise Micro-Cold Storage Network by Kalmesh, Arahad, Sagar, Akshit, and Darshan); 2nd Place — We-nnovate (Team ID: SIB-016, LifeLine LoRaVo off-grid emergency voice device by Sharawil, Amruta, Atharva, Ashwini, and Shreeya); and 3rd Place — Wireless Finger Gesture Controlled Device (by Swati Teradale, Prajwal Narute, Bhagyashree Gumate, and Ashish Patil).",
  },
  {
    q: "Where and when was SIAB KLECET 2026 held?",
    a: "Startup in a Box 2026 took place on 26th November 2026 from 9:00 AM to 7:00 PM IST at the Department of Computer Science & Engineering, KLE College of Engineering and Technology (KLECET), Chikodi, Karnataka (16.4258° N, 74.5986° E).",
  },
  {
    q: "Who organizes SIAB KLECET?",
    a: "SIAB KLECET is jointly organized by C-TEC and the Coding Club of the Department of Computer Science & Engineering (CSE) at KLE College of Engineering and Technology (KLECET), Chikodi.",
  },
  {
    q: "Who was eligible to participate in Startup in a Box at KLECET?",
    a: "Students from all branches and departments — including CSE, AI & DS, ECE, Mechanical, Civil, MBA, and MCA — were eligible to participate under branch-specific problem statements or the Open Innovation track.",
  },
  {
    q: "What were the team size, registration fee, and prize pool?",
    a: "Each team consisted of 3 to 5 members with a registration fee of ₹150 per team. Teams competed for a ₹15,000+ prize pool, and participants received official participation certificates.",
  },
  {
    q: "Were AI tools allowed during SIAB KLECET 2026?",
    a: "Yes. AI tools were permitted during brainstorming, prototyping, and business model creation, while plagiarism and unethical practices were strictly prohibited.",
  },
  {
    q: "Where can I download the winning teams' presentation decks (PPTs)?",
    a: "All three winning teams' presentation decks (1st_rank.pptx, 2nd_rank.pptx, and 3rd_rank.pptx) are available for direct download on the official SIAB KLECET Winners page at /winners.",
  },
];

const summaryCards = [
  {
    label: "Event & Organizers",
    title: "SIAB KLECET 2026",
    body: "Startup in a Box 2026 (SIABCSE) is hosted by C-TEC & the Coding Club, Department of CSE at KLE College of Engineering & Technology (KLECET), Chikodi.",
  },
  {
    label: "Date, Venue & Format",
    title: "26 Nov · 9 AM – 7 PM",
    body: "One-day innovation & prototyping challenge at Chikodi campus (16.4258° N, 74.5986° E). Teams of 3–5 · ₹150 per team · All branches eligible.",
  },
  {
    label: "1st & 2nd Place",
    title: "Grind & We-nnovate",
    body: "1st Place: Grind (SIB-033) — Micro-Cold Storage Network. 2nd Place: We-nnovate (SIB-016) — LifeLine LoRaVo off-grid emergency voice device.",
  },
  {
    label: "3rd Place & Prize Pool",
    title: "₹15,000+ Prize Pool",
    body: "3rd Place: Wireless Finger Gesture Controlled Device (₹700 prototype). Participation certificates awarded to all competing teams.",
  },
];

export default function FaqSection() {
  const rulesSectionRef = useRef<HTMLElement>(null);
  const rulesBandRef = useRef<HTMLDivElement>(null);
  const rulesHemRef = useRef<HTMLDivElement>(null);
  const faqSectionRef = useRef<HTMLElement>(null);

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: siabFaqs.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const rulesBand = rulesBandRef.current;
    const rulesHem = rulesHemRef.current;
    const rulesSection = rulesSectionRef.current;
    const faqSection = faqSectionRef.current;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // 1. About SIAB Summary scalloped band reveal animation
      if (rulesSection && rulesBand && rulesHem) {
        const cards = Array.from(
          rulesBand.querySelectorAll<HTMLElement>(".siab-summary__card")
        );

        const rulesTl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            id: "siab-summary-scene",
            trigger: rulesBand,
            start: "top 78%",
            end: "bottom 96%",
            scrub: true,
            invalidateOnRefresh: true,
          },
        });

        rulesTl.fromTo(
          rulesBand,
          { clipPath: "inset(0% 0% 100% 0%)" },
          { clipPath: "inset(0% 0% 0% 0%)", duration: 1 },
          0
        );
        rulesTl.fromTo(
          rulesHem,
          { y: () => -rulesBand.offsetHeight },
          { y: 0, duration: 1 },
          0
        );

        cards.forEach((card, index) => {
          const at = Math.min(
            0.68,
            Math.max(0, card.offsetTop / Math.max(1, rulesBand.offsetHeight) - 0.04)
          );
          rulesTl.fromTo(
            card,
            { rotate: index % 2 ? 10 : -10 },
            { rotate: 0, duration: 0.32, ease: "back.out(2.6)" },
            at
          );
        });
      }

      // 2. FAQ items elastic swing reveal animation
      if (faqSection) {
        const swings = Array.from(
          faqSection.querySelectorAll<HTMLElement>(".siab-faq__item")
        );
        swings.forEach((el, index) => {
          ScrollTrigger.create({
            id: `siab-faq-swing-${index}`,
            trigger: el,
            start: "top 88%",
            once: true,
            animation: gsap.fromTo(
              el,
              {
                rotate: index % 2 ? 5 : -6,
                yPercent: 6,
                transformOrigin: "50% 0%",
              },
              {
                rotate: 0,
                yPercent: 0,
                duration: 1.3,
                ease: "elastic.out(1, .5)",
              }
            ),
          });
        });
      }
    });

    const refreshTimer = setTimeout(() => ScrollTrigger.refresh(), 250);

    return () => {
      clearTimeout(refreshTimer);
      mm.revert();
      ScrollTrigger.getById("siab-summary-scene")?.kill();
      siabFaqs.forEach((_, idx) => {
        ScrollTrigger.getById(`siab-faq-swing-${idx}`)?.kill();
      });
    };
  }, []);

  return (
    <div className="w-full bg-white text-black">
      {/* FAQPage JSON-LD for Answer Engines & Google Rich Results */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* =====================================================================
          1. ABOUT SIAB KLECET & QUICK ANSWERS (Scalloped Summary Band)
         ===================================================================== */}
      <section
        id="about-siab"
        ref={rulesSectionRef}
        className="siab-summary"
        aria-labelledby="siab-summary-title"
      >
        <div className="siab-summary__top" aria-hidden="true" />
        <div ref={rulesBandRef} className="siab-summary__band">
          <div className="max-w-6xl mx-auto text-center mb-10 sm:mb-14">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-neutral-600 font-semibold mb-3">
              [ Official Reference &bull; Last Updated {SITE_LAST_UPDATED} ]
            </p>
            <h2
              id="siab-summary-title"
              className="siab-summary__title font-display uppercase tracking-wider text-black"
            >
              About SIAB KLECET
              <br />
              <span className="text-neutral-600">&amp; Quick Answers</span>
            </h2>
            <p className="font-body text-sm sm:text-base text-neutral-700 max-w-2xl mx-auto mt-4 leading-relaxed">
              Verified event details, winning teams, and key facts for{" "}
              <strong className="text-black">SIAB KLECET</strong> (Startup in a Box 2026 / SIABCSE) —{" "}
              <span className="font-mono text-xs text-neutral-600">
                {SITE_URL.replace(/^https?:\/\//, "")}
              </span>
            </p>
          </div>

          <ul className="siab-summary__cards list-none p-0 m-0">
            {summaryCards.map((card) => (
              <li key={card.label} className="siab-summary__card">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500 font-bold">
                  {card.label}
                </span>
                <h3 className="font-display text-xl sm:text-2xl uppercase tracking-wide text-black leading-tight">
                  {card.title}
                </h3>
                <p className="font-body text-sm sm:text-[15px] text-neutral-700 leading-relaxed">
                  {card.body}
                </p>
              </li>
            ))}
          </ul>
        </div>
        <div ref={rulesHemRef} className="siab-summary__hem" aria-hidden="true" />
      </section>

      {/* =====================================================================
          2. FAQ SECTION (Sticky Header & Swing Accordion)
         ===================================================================== */}
      <section
        id="faq"
        ref={faqSectionRef}
        className="siab-faq"
        aria-labelledby="faq-heading"
      >
        <div className="siab-faq__panel">
          <div className="siab-faq__head">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-neutral-600 font-semibold">
              [ FAQ &bull; Verified Answers ]
            </p>
            <h2
              id="faq-heading"
              className="font-display text-4xl sm:text-5xl lg:text-6xl uppercase tracking-wider leading-[0.98] text-black"
            >
              Good questions
            </h2>
            <p className="font-body text-sm sm:text-base text-neutral-700 leading-relaxed max-w-sm">
              Quick verified answers about <strong className="text-black">SIAB KLECET 2026</strong>, winning teams, eligibility, rules, and presentation decks.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-4 font-mono text-[11px] uppercase tracking-[0.16em]">
              <Link
                href="/winners"
                className="text-black underline underline-offset-4 hover:text-neutral-600 transition-colors font-bold"
              >
                View Winners &amp; PPTs &rarr;
              </Link>
              <a
                href="/llms.txt"
                className="text-neutral-500 hover:text-black underline underline-offset-4 transition-colors"
              >
                llms.txt
              </a>
              <a
                href="#contact"
                className="text-neutral-500 hover:text-black underline underline-offset-4 transition-colors"
              >
                Contact
              </a>
            </div>
          </div>

          <div className="siab-faq__list">
            {siabFaqs.map((item, idx) => (
              <details
                key={item.q}
                className="siab-faq__item"
                open={idx === 0}
              >
                <summary className="font-display text-base sm:text-lg uppercase tracking-wide text-black">
                  <span>{item.q}</span>
                </summary>
                <p className="font-body text-sm sm:text-[15px] text-neutral-700 leading-relaxed">
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </div>

        {/* E-E-A-T Ownership & Source Verification Strip */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-8 pb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-left">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-black font-bold">
            Published &amp; Verified by C-TEC &amp; Coding Club &bull; Dept. of CSE, KLECET Chikodi
          </p>
          <p className="font-body text-xs text-neutral-500">
            Winner records sourced from original submitted presentation decks (26 Nov 2026) &bull; Last reviewed: {SITE_LAST_UPDATED}
          </p>
        </div>
      </section>
    </div>
  );
}
