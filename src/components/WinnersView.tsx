"use client";

import React from "react";
import WinnersShowcase from "./WinnersShowcase";

interface WinnersViewProps {
  onBackToHome: () => void;
}

export default function WinnersView({ onBackToHome }: WinnersViewProps) {
  return (
    <div className="min-h-screen bg-black text-white flex flex-col justify-between selection:bg-white selection:text-black relative overflow-x-clip">
      {/* Top Minimal Navigation Bar (matching /closed and /domains page) */}
      <header className="w-full px-4 sm:px-8 py-3.5 border-b border-neutral-800 bg-black/90 backdrop-blur-md sticky top-0 z-50 flex items-center justify-between">
        <button
          type="button"
          onClick={onBackToHome}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-neutral-900 hover:bg-white hover:text-black text-neutral-200 font-mono text-xs font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer group active:scale-95 border border-neutral-700"
        >
          <span className="group-hover:-translate-x-1 transition-transform">&larr;</span>
          <span>Back to Home</span>
        </button>

        <div className="flex items-center gap-3">
          <div className="text-right leading-tight">
            <span className="font-display text-xs font-bold tracking-wider text-white block">
              STARTUP IN A BOX
            </span>
            <span className="font-mono text-[9px] text-neutral-400 uppercase tracking-widest block">
              CHAMPIONS &bull; 2026
            </span>
          </div>
        </div>
      </header>

      {/* Main Content Area — Full-width edge-to-edge so 100vw horizontal panels align perfectly */}
      <main className="flex-1 w-full bg-black">
        <WinnersShowcase isStandalone />
      </main>

      {/* Footer Minimal */}
      <footer className="w-full px-4 py-4 text-center border-t border-neutral-800 bg-neutral-950 text-neutral-400 font-mono text-[10px]">
        <span>Startup in a Box 2026 &bull; Department of CSE, KLE CET Chikodi</span>
      </footer>
    </div>
  );
}
