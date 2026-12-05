"use client";

import { useEffect, useRef, useState } from "react";
import { SITE_LINKS } from "@/lib/links";
import { OrnamentalFrame } from "./OrnamentalFrame";

export function FooterSection() {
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
    <footer
      id="contact"
      ref={sectionRef}
      className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-black pt-20 sm:pt-24 lg:pt-32"
    >
      {/* Background image zooming out cleanly on reveal (Home 5 -> Home 4) */}
      <img
        src="/images/bg-front.png"
        alt=""
        aria-hidden="true"
        data-reveal
        className={`pointer-events-none absolute inset-0 h-full w-full object-cover transition-transform duration-1000 ease-out will-change-transform ${
          revealed ? "scale-100" : "scale-[1.35]"
        }`}
      />

      {/* Top & bottom dark gradients */}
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

      {/* Ornamental frame contracting into place */}
      <OrnamentalFrame
        data-reveal
        className={`z-10 transition-transform duration-1000 ease-out will-change-transform ${
          revealed ? "scale-100" : "scale-[1.16]"
        }`}
      />

      {/* Center Closing Quote */}
      <div
        data-reveal
        className={`relative z-10 mx-auto max-w-5xl px-8 text-center transition-all duration-1000 ease-out sm:px-14 ${
          revealed
            ? "translate-y-0 opacity-100"
            : "-translate-y-14 opacity-0"
        }`}
      >
        <blockquote className="font-display text-[clamp(2.25rem,5vw,6rem)] leading-[1.05] text-white drop-shadow-[0_6px_24px_rgba(0,0,0,0.75)]">
          “May thy journey be filled with wonder and valor.”
        </blockquote>
        <p className="mx-auto mt-5 max-w-4xl font-display text-[clamp(1.1rem,1.9vw,2.25rem)] text-white/95 drop-shadow-[0_4px_16px_rgba(0,0,0,0.75)]">
          May your adventure be joyous, and forget not to choose your guide
          along the way.
        </p>
      </div>

      {/* Footer Navigation & Social Columns */}
      <div className="relative z-10 mx-auto mt-16 flex w-full max-w-[1415px] flex-col justify-between gap-12 px-8 pb-14 font-sans text-white sm:px-14 md:flex-row lg:px-20">
        {/* Left: Get in touch */}
        <div
          data-reveal
          className={`max-w-[439px] transition-all duration-1000 ease-out delay-150 ${
            revealed
              ? "translate-x-0 opacity-100"
              : "-translate-x-14 opacity-0"
          }`}
        >
          <h3 className="text-xl font-black">Get in touch</h3>
          <p className="mt-4 text-base leading-relaxed text-white/90 sm:text-xl">
            If you want to do a project together, you can contact me via this
            social media.
          </p>
          <div className="mt-6 flex items-center gap-12 sm:gap-16">
            {SITE_LINKS.socials.map((social) => (
              <a
                key={social.name}
                href={social.href}
                aria-label={social.name}
                className="transition-transform duration-200 hover:scale-110 hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                <img
                  src={social.icon}
                  alt={social.name}
                  className="h-8 w-8 object-contain"
                />
              </a>
            ))}
          </div>
        </div>

        {/* Right: Website info & Features */}
        <div
          data-reveal
          className={`flex flex-wrap gap-12 transition-all duration-1000 ease-out delay-150 sm:gap-20 ${
            revealed ? "translate-x-0 opacity-100" : "translate-x-14 opacity-0"
          }`}
        >
          <div>
            <h3 className="text-xl font-black">Website info</h3>
            <ul className="mt-4 flex flex-col gap-4 text-base sm:text-xl">
              {SITE_LINKS.websiteInfo.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="text-white/90 transition-colors duration-200 hover:text-white hover:underline"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-black">Features</h3>
            <ul className="mt-4 flex flex-col gap-4 text-base sm:text-xl">
              {SITE_LINKS.features.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="text-white/90 transition-colors duration-200 hover:text-white hover:underline"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div
        data-reveal
        className={`relative z-20 w-full bg-black py-8 text-center font-sans text-sm text-white transition-all duration-1000 ease-out delay-200 sm:py-11 sm:text-xl ${
          revealed ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
        }`}
      >
        Designed by Amerta 2026. All Rights Reserved
      </div>
    </footer>
  );
}
