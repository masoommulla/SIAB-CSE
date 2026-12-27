"use client";

import React, { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import TextEffect from "@/components/ui/text-effect";
import { KidnapText } from "@/components/ui/KidnapText";
import AppleSectionDivider from "@/components/ui/AppleSectionDivider";

interface FooterProps {
  onNavigate: (page: string) => void;
  onRegister: (e?: React.MouseEvent) => void;
}

const navLinks = [
  { label: "Home", target: "home" },
  { label: "About", target: "about" },
  { label: "Schedule", target: "dates" },
  { label: "Domains", target: "domains" },
  { label: "Contact", target: "contact" },
];

export default function Footer({ onNavigate }: FooterProps) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("");

  const footerRef = useRef<HTMLElement>(null);
  const codingClubTitleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const footer = footerRef.current;
    const title = codingClubTitleRef.current;

    if (!footer || !title) return;

    // CODING CLUB title rises up smoothly from behind the wall when footer enters view
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: footer,
        start: "top 95%",
        toggleActions: "play none none none",
      },
    });

    tl.fromTo(
      title,
      { yPercent: 100, opacity: 0 },
      {
        yPercent: 0,
        opacity: 1,
        duration: 1.2,
        ease: "power3.out",
        onComplete: () => {
          if (title.parentElement) {
            title.parentElement.style.overflow = "visible";
          }
        },
      }
    );

    return () => {
      tl.kill();
    };
  }, []);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes("@")) {
      setStatus("Please enter a valid email address.");
      return;
    }
    setStatus("You're subscribed for Coding Club & STARTUP IN A BOX updates!");
    setEmail("");
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="w-full bg-white">
      {/* Apple-style Curved Border — Top only */}
      <AppleSectionDivider direction="top" bgWhite className="-mb-1" />

      <footer
        id="footer"
        ref={footerRef}
        data-8b-section="footer"
        className="font-body bg-black text-white pt-8 sm:pt-10 pb-8 px-4 sm:px-8 relative overflow-hidden"
      >
        {/* =========================================================================
            1. CODING CLUB DISPLAY WORDMARK (CODING / CLUB stacked left, logo + MASOOM right)
           ========================================================================= */}
        <div className="max-w-7xl mx-auto overflow-hidden py-4 mb-8 w-full flex flex-col sm:flex-row items-center justify-between gap-8 sm:gap-12">
          {/* Left: CODING with CLUB directly below it */}
          <h2
            ref={codingClubTitleRef}
            className="font-display flex flex-col items-center sm:items-start gap-2 sm:gap-3 text-5xl sm:text-7xl md:text-8xl lg:text-9xl text-white tracking-wider uppercase leading-[0.92] select-none text-center sm:text-left will-change-transform"
          >
            <KidnapText text="CODING" />
            <KidnapText text="CLUB" />
          </h2>

          {/* Right: Bare Coding Club logo (no round white bg) + MASOOM below it */}
          <div className="flex flex-col items-center justify-center shrink-0">
            <img
              src="/images/cclublogo.png"
              alt="Coding Club Logo"
              className="h-24 sm:h-32 md:h-40 lg:h-44 w-auto object-contain select-none pointer-events-none"
              draggable={false}
            />
            <div className="mt-4 flex items-center justify-center gap-2 font-bold text-neutral-300 text-xs sm:text-sm tracking-wide">
              <span>Crafted by</span>
              <a
                href="https://www.linkedin.com/in/masoom-mulla-5a85062a4?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
                target="_blank"
                rel="noopener noreferrer"
                className="batman-hover-link"
                title="Masoom Mulla on LinkedIn"
              >
                <span>MASOOM</span>
              </a>
            </div>
          </div>
        </div>

        {/* =========================================================================
            2. FOOTER CONTENT GRID (Original Structure, Inverted Colors)
           ========================================================================= */}
        <div className="ft__grid">
          {/* Cell 1: Quick Navigation Links with Left-to-Right Expanding TextEffect */}
          <nav className="ft__cell ft__links" aria-label="Footer Navigation">
            <span className="font-mono text-xs uppercase tracking-widest text-neutral-400 font-bold block mb-4">
              Navigation
            </span>
            <ul className="grid grid-cols-2 gap-y-3 gap-x-6">
              {navLinks.map((link, idx) => (
                <li key={link.label}>
                  <button
                    type="button"
                    onClick={() => onNavigate(link.target)}
                    className="m-link text-left group"
                  >
                    <TextEffect per="char" delay={0.04 * idx} preset="slide">
                      {link.label}
                    </TextEffect>
                  </button>
                </li>
              ))}
              <li>
                <span className="font-mono text-xs uppercase tracking-wider text-neutral-400 font-semibold">
                  Registrations Closed
                </span>
              </li>
            </ul>
          </nav>

          {/* Cell 2: Hackathon Campus & Updates Card */}
          <div className="ft__cell ft__club">
            <h3 className="m-text-4 font-display text-lg font-bold uppercase tracking-wide text-white flex items-center gap-2">
              <span>STARTUP IN A BOX 2026</span>
            </h3>
            <p className="m-text ft__note text-sm text-neutral-300 mt-2 leading-relaxed">
              <a
                href="https://maps.app.goo.gl/CdUfT6EThXswZaRCA"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline"
              >
                Banantikodi Road, Chikodi, Belgaum, Karnataka 591201.
              </a>
            </p>

            <form onSubmit={handleSubscribe} className="ft__field mt-4" noValidate>
              <label className="sr-only" htmlFor="club-email">
                Email
              </label>
              <input
                className="m-field"
                type="email"
                id="club-email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email for updates"
                required
              />
              <button
                className="m-iconbtn"
                type="submit"
                aria-label="Subscribe to Updates"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true" width="20" height="20">
                  <path
                    d="M4 12h15M13 6l6 6-6 6"
                    stroke="currentColor"
                    strokeWidth="2"
                    fill="none"
                  />
                </svg>
              </button>
            </form>
            {status && (
              <p className="m-text-5 ft__status text-xs font-semibold text-white mt-2">
                {status}
              </p>
            )}
          </div>

          {/* Cell 3: Social Outlets */}
          <div className="ft__cell ft__social" aria-label="Social Links">
            <a
              className="m-iconbtn"
              href="https://www.instagram.com/cse_klecet_official?exln=aXM3bWhxZ2VjMW4="
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
            >
              <i className="fa-brands fa-instagram text-xl"></i>
            </a>
            <a
              className="m-iconbtn"
              href="https://chat.whatsapp.com/I3N142ORmFOBE6acIFkP3D"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp Community"
            >
              <i className="fa-brands fa-whatsapp text-xl"></i>
            </a>
            <a
              className="m-iconbtn"
              href="https://in.linkedin.com/school/klecet/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <i className="fa-brands fa-linkedin text-xl"></i>
            </a>
          </div>
        </div>

        {/* =========================================================================
            3. FOOTER BOTTOM BASE: Copyright on left, Back to Top on right
           ========================================================================= */}
        <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-white/15 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-sm text-neutral-300 text-center sm:text-left">
            <p>
              &copy; 2026 STARTUP IN A BOX &bull; C-TEC &amp; Coding Club{" "}
              <a
                href="https://www.klecet.edu.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold underline text-white"
              >
                KLECET
              </a>
            </p>
          </div>

          {/* Right side: Back to Top Button */}
          <div className="flex items-center justify-center sm:justify-end">
            <button
              type="button"
              onClick={scrollToTop}
              className="back-to-top-btn !bg-white !text-black hover:!bg-neutral-200"
              aria-label="Back to Top"
            >
              <svg className="svgIcon" viewBox="0 0 384 512" aria-hidden="true">
                <path d="M214.6 41.4c-12.5-12.5-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L160 141.2V448c0 17.7 14.3 32 32 32s32-14.3 32-32V141.2L329.4 246.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-160-160z" />
              </svg>
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
