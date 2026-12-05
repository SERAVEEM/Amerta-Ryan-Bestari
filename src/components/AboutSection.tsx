"use client";

import { useEffect, useRef, useState } from "react";
import { SITE_LINKS } from "@/lib/links";

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative flex min-h-screen items-center overflow-hidden bg-[#2C200B] px-5 py-16 sm:px-10 lg:px-16 lg:py-12"
    >
      {/* Layer 1: Base dark parchment backdrop */}
      <img
        src="/images/parchment-frame.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-55"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-black/50"
      />

      {/* Layer 2: Middle shadowed parchment layer */}
      <div
        aria-hidden="true"
        data-reveal
        className={`pointer-events-none absolute inset-[-4%] transition-transform duration-1000 ease-out lg:inset-[-6%] ${
          revealed ? "scale-100" : "scale-[1.12]"
        }`}
      >
        <img
          src="/images/parchment-frame.png"
          alt=""
          className="h-full w-full object-fill opacity-85 drop-shadow-[0_4px_80px_rgba(0,0,0,0.5)]"
        />
      </div>

      {/* Layer 3: Inner bright parchment sheet */}
      <div
        aria-hidden="true"
        data-reveal
        className={`pointer-events-none absolute inset-x-[2.5%] inset-y-[2%] transition-transform duration-1000 ease-out lg:inset-x-[10.5%] lg:inset-y-[1.5%] ${
          revealed ? "scale-100" : "scale-[1.18]"
        }`}
      >
        <img
          src="/images/parchment-frame.png"
          alt=""
          className="h-full w-full object-fill drop-shadow-[7px_24px_50px_rgba(0,0,0,0.5)]"
        />
      </div>

      {/* Main Content Grid constrained inside inner parchment */}
      <div className="relative z-10 mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-10 px-4 py-8 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:px-12">
        {/* Left Column: Portrait + Ornate Quote Scroll Card */}
        <div className="lg:col-span-6">
          <div className="relative mx-auto aspect-[787/1087] w-full max-w-[440px] sm:max-w-[500px] lg:max-w-[590px]">
            {/* Portrait rising from below into the frame window */}
            <div
              data-reveal
              className={`absolute left-[11%] top-[7.5%] z-0 w-[83%] transition-all duration-1000 ease-out delay-100 ${
                revealed
                  ? "translate-y-0 opacity-100"
                  : "translate-y-20 opacity-0"
              }`}
            >
              <img
                src="/images/amerta-portrait-50c8ab.png"
                alt="Portrait of Amerta (Fachrian)"
                className="h-auto w-full object-contain drop-shadow-[20px_12px_0_rgba(0,0,0,0.65)]"
              />
            </div>

            {/* Ornate Scroll Card + SVG Shadows sliding in from left */}
            <div
              data-reveal
              className={`relative z-10 h-full w-full transition-all duration-1000 ease-out ${
                revealed
                  ? "translate-x-0 opacity-100"
                  : "-translate-x-20 opacity-0"
              }`}
            >
              <img
                src="/images/card-shadow-main.svg"
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute left-[26%] top-[11%] h-[80.6%] w-[73.2%] opacity-75"
              />
              <img
                src="/images/card-shadow-top.svg"
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute left-[20%] top-[13.4%] h-[46.4%] w-[64.3%] opacity-75"
              />
              <img
                src="/images/card-frame.png"
                alt=""
                aria-hidden="true"
                className="pointer-events-none relative z-10 h-full w-full object-contain"
              />
              <p className="absolute inset-x-[17%] top-[61%] z-20 whitespace-pre-line text-center font-display text-[clamp(0.95rem,1.7vw,1.9rem)] leading-snug text-black">
                {
                  "“Live the life in the present moment,\nLearn from the past, and work for\nthe Future.”"
                }
              </p>
            </div>
          </div>
        </div>

        {/* Right Column: Introduction Text & CTA Button */}
        <div className="flex flex-col items-start lg:col-span-6 lg:pr-6">
          <div
            data-reveal
            className={`font-display text-[#966434] transition-all duration-1000 ease-out delay-150 ${
              revealed
                ? "translate-x-0 opacity-100"
                : "translate-x-16 opacity-0"
            }`}
          >
            <h2 className="text-[clamp(2.1rem,3.3vw,4rem)] leading-tight">
              Let me introduce myself
            </h2>
            <p className="mt-5 text-[clamp(1.05rem,1.65vw,1.95rem)] leading-relaxed">
              Hi! my name is Amerta, I am a student of Interactive Design and
              Technology at BINUS University with a strong interest in design
              and illustration. I have experience working on freelance projects
              for students and professionals, specializing in illustration and
              UI design. I am proficient in Figma and focus on creating
              user-centered and visually appealing designs.
            </p>
            <p className="mt-5 text-[clamp(1.05rem,1.65vw,1.95rem)] leading-relaxed">
              On this website, you’ll explore my portfolio, guided by one of
              the Four Horsemen. Enjoy the journey!
            </p>
          </div>

          <div
            data-reveal
            className={`mt-8 transition-all duration-1000 ease-out delay-300 lg:mt-10 ${
              revealed
                ? "translate-y-0 opacity-100"
                : "translate-y-14 opacity-0"
            }`}
          >
            <a
              href={SITE_LINKS.mainSession}
              className="inline-flex items-center justify-center rounded-[20px] bg-[linear-gradient(135deg,#C00000_0%,#5A0000_100%)] px-9 py-5 font-display text-[clamp(1.35rem,2.1vw,2.5rem)] text-white shadow-[12px_12px_0_rgba(0,0,0,0.75)] transition-all duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:brightness-110 active:translate-x-2 active:translate-y-2 active:bg-[linear-gradient(135deg,#777777_0%,#202020_100%)] active:shadow-[4px_4px_0_rgba(0,0,0,0.75)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#966434] lg:h-[142px] lg:w-[391px] lg:shadow-[15px_15px_0_rgba(0,0,0,0.75)]"
            >
              Go to Main Session
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
