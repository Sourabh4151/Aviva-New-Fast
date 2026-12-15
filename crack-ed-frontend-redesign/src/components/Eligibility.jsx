import React from "react";

const FONT =
  "Montserrat, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";

const ORANGE = "#FF681F";
const INK = "#1E1E1E";

const REQUIREMENTS = [
  "Minimum 50% in graduation.",
  "Minimum 1 year of lending experience (mandatory).",
  "Experience letter and salary slip (mandatory).",
  "Candidates aged between 25 to 35 years",
  "CIBIL score of 650 and above",
];

export default function Eligibility() {
  return (
    <section
      id="eligibility"
      className="relative text-[#1E1E1E] scroll-mt-24 overflow-hidden"
      style={{
        background:
          "linear-gradient(180deg, rgba(151, 20, 77, 0) 0%, rgba(151, 20, 77, 0.1) 100%), #FAFAFA",
      }}
    >
      <div className="relative z-10 mx-auto px-section py-section lg:px-[120px] lg:py-[60px]">
        <div className="mx-auto flex max-w-[1040px] flex-col items-start justify-between gap-6 lg:flex-row lg:gap-10">
          <div className="flex w-full min-w-0 flex-1 flex-col items-start text-left">
            <div
              className="inline-flex items-center justify-center rounded-full border"
              style={{
                fontFamily: FONT,
                fontWeight: 500,
                fontSize: 14,
                lineHeight: "27px",
                color: ORANGE,
                borderColor: ORANGE,
                padding: "4px 24px",
              }}
            >
              Eligibility
            </div>

            <p
              className="mt-4 max-w-[420px]"
              style={{
                fontFamily: FONT,
                fontWeight: 500,
                fontSize: 24,
                lineHeight: "31.2px",
                letterSpacing: "0%",
                color: ORANGE,
              }}
            >
              Is this the Right Program for You?
            </p>
          </div>

          <div className="flex w-full flex-1 justify-start lg:justify-end">
            <div
              className="flex w-full max-w-[422px] flex-col"
              style={{
                borderRadius: 10,
                padding: 24,
                gap: 12,
                background: "#FFFFFF",
                boxShadow: "0 8px 24px rgba(30, 30, 30, 0.06)",
              }}
            >
              <p
                style={{
                  fontFamily: FONT,
                  fontWeight: 600,
                  fontSize: 12,
                  lineHeight: "21px",
                  letterSpacing: "0.04em",
                  color: "#97144D",
                  textTransform: "uppercase",
                }}
              >
                Requirements
              </p>

              <div className="flex flex-col" style={{ gap: 10 }}>
                {REQUIREMENTS.map((item) => (
                  <div key={item} className="flex items-start" style={{ gap: 10 }}>
                    <span
                      className="mt-0.5 inline-flex h-4 w-4 flex-shrink-0 items-center justify-center rounded-full"
                      style={{ backgroundColor: ORANGE }}
                      aria-hidden="true"
                    >
                      <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                        <path
                          d="M1 4.1L3.4 6.5L9 1"
                          stroke="white"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                    <p
                      style={{
                        fontFamily: FONT,
                        fontWeight: 400,
                        fontSize: 14,
                        lineHeight: "21px",
                        color: INK,
                      }}
                    >
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
