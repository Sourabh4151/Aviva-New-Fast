import React, { useState } from "react";
import axisLogo from "../assets/figma/axis-logo.png";

// Left block for a 1440 header. The bar stays 36px thick until the curve,
// whose steepest tangent is 57.8°. The flat tail is a separate bar so the
// extra width beyond the 1280 design extends on the right without stretching the curve.
const HEADER_CURVE =
  "M0 0H206.99V36C198.99 36 179 80.44 171 80.44H0Z";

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
    <header className="fixed inset-x-0 top-0 z-[100] h-[80.44px] bg-[#971b4f] min-[1100px]:h-[100.44px] min-[1100px]:bg-white">
      <svg
        viewBox="0 0 206.99 80.44"
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 hidden h-[80.44px] w-[206.99px] min-[1100px]:block"
      >
        <path fill="#971b4f" d={HEADER_CURVE} />
      </svg>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[206px] right-0 top-0 hidden h-[36px] bg-[#971b4f] min-[1100px]:block"
      />
      <nav className="relative flex h-full items-center">
        <a
          href="#hero"
          onClick={handleLogoClick}
          className="flex h-full items-center pl-4 sm:pl-6 min-[1100px]:pl-0"
          aria-label="Go to top"
        >
          <img
            src={axisLogo}
            alt="Axis Bank"
            className="h-[24px] w-auto object-contain min-[1100px]:absolute min-[1100px]:left-[28px] min-[1100px]:top-[40.22px] min-[1100px]:h-[31.28px] min-[1100px]:w-[131px] min-[1100px]:-translate-y-1/2"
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
          className="ml-auto flex h-full w-14 items-center justify-center text-white min-[1100px]:hidden"
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
        >
          {mobileOpen ? (
            <span className="text-3xl leading-none">×</span>
          ) : (
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </nav>

      {mobileOpen && (
        <div className="flex flex-col gap-3 border-t border-black/10 bg-white px-6 py-4 min-[1100px]:hidden">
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
