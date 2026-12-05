"use client";

import { useEffect, useRef, useState } from "react";
import { SITE_LINKS } from "@/lib/links";
import { OrnamentalFrame } from "./OrnamentalFrame";

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const el = sectionRef.current;
      if (!el) return;
      const height = el.offsetHeight || window.innerHeight;
      const next = Math.min(1, Math.max(0, window.scrollY / height));
      setProgress(next);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-screen flex-col items-center justify-between overflow-hidden bg-black px-6 pb-16 sm:px-10"
    >
      {/* Background illustration with continuous scroll zoom (Desktop - 1 -> Desktop - 4) */}
      <img
        src="/images/bg-front.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover will-change-transform"
        style={{ transform: `scale(${1 + progress * 0.45})` }}
      />

      {/* Top & bottom dark vignettes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[30%]"
        style={{
          background:
            "linear-gradient(180deg, rgba(0, 0, 0, 0.75) 0%, rgba(0, 0, 0, 0) 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[30%]"
        style={{
          background:
            "linear-gradient(0deg, rgba(0, 0, 0, 0.75) 0%, rgba(0, 0, 0, 0) 100%)",
        }}
      />

      {/* Double white ornamental frame expanding on scroll */}
      <OrnamentalFrame
        className="z-10 will-change-transform"
        style={{
          transform: `scale(${1 + progress * 0.22})`,
          opacity: Math.max(0.25, 1 - progress * 0.75),
        }}
      />

      {/* Navbar integrated inside Hero only, matching Figma */}
      <nav
        aria-label="Primary"
        className="relative z-20 flex items-center gap-8 pt-[7.5vh] font-display text-2xl text-white sm:gap-16 sm:text-3xl lg:gap-28 lg:text-5xl"
      >
        <a
          href={SITE_LINKS.nav.home}
          className="transition-opacity duration-200 hover:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          Home
        </a>
        <img
          src="/images/stamp-logo-17fc1a.png"
          alt="Amerta Kingdom wax seal logo"
          className="h-12 w-12 object-contain drop-shadow-[0_4px_12px_rgba(0,0,0,0.65)] sm:h-16 sm:w-16 lg:h-[77px] lg:w-20"
        />
        <a
          href={SITE_LINKS.nav.about}
          className="transition-opacity duration-200 hover:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          About
        </a>
      </nav>

      {/* Center Display Title & Subtitle */}
      <div
        className="relative z-10 my-auto flex flex-col items-center py-8 will-change-transform"
        style={{ transform: `translateY(${-progress * 140}px)` }}
      >
        <h1 className="font-display text-center leading-[0.94] text-white drop-shadow-[0_6px_24px_rgba(0,0,0,0.65)]">
          <span className="block text-[clamp(2.8rem,9.5vw,13rem)]">
            welcome to
          </span>
          <span className="block text-[clamp(3.2rem,11.5vw,15rem)]">
            Amerta Kingdom
          </span>
        </h1>
        <p className="mt-4 text-center font-display text-[clamp(1.25rem,2.5vw,3rem)] text-white drop-shadow-[0_4px_16px_rgba(0,0,0,0.65)] lg:mt-6">
          Fachrian’s Portfolio
        </p>
      </div>

      {/* Bottom spacer for optical centering */}
      <div aria-hidden="true" className="h-[6vh]" />
    </section>
  );
}
