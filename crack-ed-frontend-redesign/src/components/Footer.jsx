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
    <footer className="bg-[rgba(5,5,5,1)]">
      <div className="mx-auto w-full max-w-[1280px] px-6 py-8 lg:px-[120px] lg:py-[48px]">
        <div className="hidden w-full border-t border-[rgba(250,250,250,0.1)] lg:block" />
        <p
          className="w-full max-w-[1040px] pt-6 text-justify text-[12px] font-semibold leading-[24px] tracking-[0em] text-[rgba(250,250,245,1)]"
          style={{ fontFamily: "Montserrat, sans-serif" }}
        >
          <span className="text-white">Disclaimer:</span> The information provided in this job training
          and promotion is intended for general informational purposes only.
          Employment opportunities are subject to candidate qualifications,
          experience, background verification, and the Kotak Mahindra Prime
          Limited (KMPL)&apos;s hiring policies. Neither publication of this
          advertisement nor submission of an application constitutes a guarantee
          of employment with KMPL. Final hiring decisions are made solely by the
          KMPL based on its evaluation process, eligibility requirements, and
          business needs. The KMPL reserves the sole right to amend, postpone,
          or cancel the training and / or recruitment process at any time
          without prior notice. T&amp;C apply.
        </p>
        <div className="flex flex-col gap-3 pt-4 lg:flex-row lg:items-center lg:justify-between lg:pt-4">
          <nav className="order-1 flex flex-col items-start gap-2 lg:order-2 lg:flex-row lg:items-center lg:gap-x-8 lg:gap-y-2">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[12px] leading-[24px] font-semibold text-[rgba(250,250,245,1)] hover:text-white transition-colors"
                style={{ fontFamily: "Montserrat, sans-serif" }}
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="order-2 h-px w-full bg-[rgba(250,250,250,0.1)] lg:hidden" />
          <p
            className="order-3 text-[12px] leading-[24px] font-semibold text-[rgba(250,250,245,1)] lg:order-1"
            style={{ fontFamily: "Montserrat, sans-serif" }}
          >
            © 2026 Crack-ED. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
