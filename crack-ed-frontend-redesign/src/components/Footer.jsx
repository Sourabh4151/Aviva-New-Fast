import React, { useEffect, useState } from "react";
import { withUtmParams } from "../utils/utm";
const policyLinks = [
  { label: "Refund Policy", href: "https://crack-ed.com/refund-policy" },
  { label: "Privacy Policy", href: "https://crack-ed.com/privacy-policy" },
  { label: "Terms & Conditions", href: "https://crack-ed.com/terms-conditions" },
];

export default function Footer() {
  const [links, setLinks] = useState(policyLinks);

  useEffect(() => {
    setLinks(
      policyLinks.map((link) => ({
        ...link,
        href: withUtmParams(link.href),
      }))
    );
  }, []);

  return (
    <footer className="bg-[#F6F6F6]">
      <div className="mx-auto w-full max-w-[1280px] px-6 py-8 lg:px-[120px] lg:py-[48px]">
        <div className="hidden w-full border-t border-[#1E1E1E]/10 lg:block" />
        <div className="flex flex-col gap-3 pt-0 lg:flex-row lg:items-center lg:justify-between lg:pt-6">
          <nav className="order-1 flex flex-col items-start gap-2 lg:order-2 lg:flex-row lg:items-center lg:gap-x-8 lg:gap-y-2">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[12px] font-semibold leading-[24px] tracking-normal text-[rgba(35,31,32,0.8)] transition-colors hover:opacity-70"
                style={{ fontFamily: "Source Sans 3, sans-serif" }}
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="order-2 h-px w-full bg-[#1E1E1E]/10 lg:hidden" />
          <p
            className="order-3 text-[12px] font-semibold leading-[24px] tracking-normal text-[rgba(35,31,32,0.8)] lg:order-1"
            style={{ fontFamily: "Source Sans 3, sans-serif" }}
          >
            © 2026 Crack-ED. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
