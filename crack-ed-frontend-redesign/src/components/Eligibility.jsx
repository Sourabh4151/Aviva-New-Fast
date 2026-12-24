import React from "react";

const FONT =
  "Montserrat, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
const POPPINS = "Poppins, sans-serif";

const ORANGE = "rgba(255, 104, 31, 1)";

const REQUIREMENTS = [
  "Any full-time graduate from a recognized university",
  "Candidates aged between 18 to 35 years",
  "A valid driving license & a two-wheeler is mandatory",
  "CIBIL score of 650 and above",
];

export default function Eligibility() {
  return (
    <section
      id="eligibility"
      className="relative text-[#1E1E1E] scroll-mt-24 overflow-hidden"
      style={{ backgroundColor: "rgba(254, 240, 245, 1)" }}
    >
      <div className="relative z-10 mx-auto px-section py-section lg:px-[120px] lg:py-[60px]">
        <div className="mx-auto flex w-full max-w-[1040px] flex-col items-start gap-6 lg:flex-row lg:items-center lg:gap-0">
          <div className="flex w-full flex-col items-start gap-4 lg:w-[520px] lg:flex-none">
            <div
              className="inline-flex h-[35px] items-center justify-center gap-[10px] rounded-[100px] px-[30px] py-1 text-center text-[14px] font-medium leading-[27px] tracking-normal text-white"
              style={{ fontFamily: POPPINS, backgroundColor: ORANGE }}
            >
              Eligibility
            </div>

            <p
              className="w-full text-[24px] font-semibold leading-[31.2px] tracking-normal text-[rgba(35,31,32,1)]"
              style={{ fontFamily: FONT, textAlign: "justify" }}
            >
              Is this the Right Program for You?
            </p>
          </div>

          <div
            className="flex w-full flex-col lg:w-[520px] lg:flex-none"
            style={{
              borderRadius: 4,
              padding: 24,
              gap: 12,
              backgroundColor: "rgba(250, 250, 250, 1)",
            }}
          >
            <p
              style={{
                fontFamily: FONT,
                fontWeight: 600,
                fontSize: 14,
                lineHeight: "21px",
                letterSpacing: 0,
                color: "rgba(151, 20, 77, 1)",
                textTransform: "titlecase",
                textAlign: "justify",
              }}
            >
              Requirements
            </p>

            <div className="flex flex-col" style={{ gap: 12 }}>
              {REQUIREMENTS.map((item) => (
                <div key={item} className="flex items-center" style={{ gap: 10 }}>
                  <span
                    className="inline-flex h-[18px] w-[18px] flex-shrink-0 items-center justify-center rounded-full"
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
                    className="min-w-0 flex-1"
                    style={{
                      fontFamily: POPPINS,
                      fontWeight: 400,
                      fontSize: 14,
                      lineHeight: "21px",
                      letterSpacing: 0,
                      color: "rgba(35, 31, 32, 0.8)",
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
    </section>
  );
}
