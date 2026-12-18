import React, { useState } from "react";
import axisLogo from "../assets/figma/axis-logo.png";

// Left block. Most of the drop is a straight 57.8° edge, with a small
// round at each end so it still meets the bar and the base smoothly.
const HEADER_CURVE =
  "M0 0H211.44V36A14 14 0 0 0 199.60 42.54L179.85 73.90A14 14 0 0 1 168 80.44H0Z";

const LINKS = [
  { href: "#about", label: "About Program" },
  { href: "#classroom-training", label: "Training" },
  { href: "#enrollment-process", label: "Enrollment Process" },
  { href: "#program-fee", label: "Program Fee" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeMobile = () => setMobileOpen(false);

  const handleLogoClick = (e) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    closeMobile();
    window.scrollTo({ top: 0, behavior: "smooth" });
    document.body.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <header className="fixed inset-x-0 top-0 z-[100] h-[56px] bg-white min-[1100px]:h-[100.44px]">
      <svg
        viewBox="0 0 211.44 80.44"
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 h-[44.85px] w-[117.9px] min-[1100px]:h-[80.44px] min-[1100px]:w-[211.44px]"
      >
        <path fill="#971b4f" d={HEADER_CURVE} />
      </svg>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[117px] right-0 top-0 h-[20px] bg-[#971b4f] min-[1100px]:left-[210px] min-[1100px]:h-[36px]"
      />
      <nav className="relative flex h-full items-center">
        <a
          href="#hero"
          onClick={handleLogoClick}
          className="flex h-full items-center"
          aria-label="Go to top"
        >
          <img
            src={axisLogo}
            alt="Axis Bank"
            className="absolute left-[16px] top-[22.4px] h-[17.4px] w-[73px] -translate-y-1/2 object-contain min-[1100px]:left-[28px] min-[1100px]:top-[40.22px] min-[1100px]:h-[31.28px] min-[1100px]:w-[131px]"
          />
        </a>

        <div className="absolute right-0 top-0 hidden h-[36px] items-center justify-end gap-6 pr-[120px] min-[1100px]:flex">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap text-[14px] font-normal leading-[normal] text-[#fafafa] hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((open) => !open)}
          className="absolute right-3 top-[28px] flex h-4 w-6 items-center justify-center text-[#231f20] min-[1100px]:hidden"
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
        >
          {mobileOpen ? (
            <span className="text-[20px] leading-none">×</span>
          ) : (
            <svg className="h-4 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 16" aria-hidden>
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2 2h20M2 8h20M2 14h20" />
            </svg>
          )}
        </button>
      </nav>

      {mobileOpen && (
        <div className="absolute left-0 right-0 top-[56px] flex flex-col gap-3 border-t border-black/10 bg-white px-6 py-4 shadow-md min-[1100px]:hidden">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={closeMobile}
              className="text-[16px] text-[rgba(34,31,32,0.8)]"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
