import React from "react";

const montserrat =
  "Montserrat, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
const poppins =
  "Poppins, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";

const INCLUDES = [
  "Comprehensive training & placement support",
  "All learning materials and resources",
];

export default function ProgramFee() {
  return (
    <section
      id="program-fee"
      className="relative scroll-mt-24 overflow-hidden text-[#1E1E1E]"
      style={{
        backgroundColor: "#FAFAFA",
        backgroundImage:
          "linear-gradient(180deg, rgba(151, 20, 77, 0) 0%, rgba(151, 20, 77, 0.1) 100%)",
      }}
    >
      <div className="relative z-10 mx-auto px-section py-12 lg:px-[120px] lg:py-[60px]">
        <div className="mx-auto flex w-full max-w-[1040px] flex-col items-start justify-between gap-8 lg:flex-row lg:items-center lg:gap-12">
          <div className="flex w-full min-w-0 flex-1 flex-col items-start gap-[10px] text-left lg:max-w-[520px]">
            <div
              className="program-fee-pill inline-flex items-center justify-center rounded-full border"
              style={{
                fontFamily: montserrat,
                fontWeight: 500,
                fontSize: 14,
                lineHeight: "27px",
                color: "#FF681F",
                borderColor: "#FF681F",
                padding: "4px 24px",
              }}
            >
              Program Fee
            </div>

            <p
              className="program-fee-heading text-[24px] font-medium leading-[31.2px]"
              style={{ fontFamily: montserrat, color: "#FF681F" }}
            >
              An Investment in your Career.
            </p>

            <div className="mt-2 flex flex-col gap-3">
              <p
                className="program-fee-note text-[12px] font-normal leading-[20px]"
                style={{ fontFamily: poppins, color: "rgba(30, 30, 30, 0.8)" }}
              >
                * Flexible EMI and Education Loan Financing Options available
              </p>
              <p
                className="program-fee-note text-[12px] font-normal leading-[20px]"
                style={{ fontFamily: poppins, color: "rgba(30, 30, 30, 0.8)" }}
              >
                * Candidates who clear initial screening are required to pay a{" "}
                <strong style={{ fontWeight: 600, color: "#1E1E1E" }}>
                  non-refundable enrolment fee of ₹2,360
                </strong>{" "}
                to proceed further in the selection process.
              </p>
            </div>
          </div>

          <div className="flex w-full justify-center lg:w-auto lg:justify-end">
            <div
              className="program-fee-card relative flex w-full max-w-[420px] flex-col"
              style={{
                borderRadius: 12,
                padding: 24,
                gap: 16,
                background: "#FFFFFF",
                boxShadow: "0 8px 24px rgba(30, 30, 30, 0.06)",
              }}
            >
              <div className="flex flex-col" style={{ gap: 4 }}>
                <p
                  className="program-fee-card-label"
                  style={{
                    fontFamily: montserrat,
                    fontWeight: 600,
                    fontSize: 12,
                    lineHeight: "21px",
                    letterSpacing: "0.04em",
                    color: "#97144D",
                    textTransform: "uppercase",
                  }}
                >
                  Program Fees
                </p>

                <p
                  className="program-fee-amount flex flex-wrap items-baseline gap-2"
                  style={{
                    fontFamily: montserrat,
                    fontWeight: 500,
                    fontSize: 32,
                    lineHeight: "48px",
                    color: "#1E1E1E",
                    whiteSpace: "normal",
                  }}
                >
                  ₹1,20,000
                  <span
                    style={{
                      fontSize: 14,
                      lineHeight: "21px",
                      fontWeight: 400,
                      color: "#1E1E1E",
                    }}
                  >
                    (Inclusive of all taxes)
                  </span>
                </p>
              </div>

              <div className="flex flex-col" style={{ gap: 10 }}>
                <p
                  className="program-fee-includes"
                  style={{
                    fontFamily: poppins,
                    fontWeight: 400,
                    fontSize: 14,
                    lineHeight: "21px",
                    color: "#1E1E1E",
                  }}
                >
                  The program fees includes:
                </p>

                <div className="flex flex-col" style={{ gap: 10 }}>
                  {INCLUDES.map((item) => (
                    <div key={item} className="flex items-start" style={{ gap: 10 }}>
                      <span
                        className="flex shrink-0 items-center justify-center"
                        style={{
                          width: 16,
                          height: 16,
                          marginTop: 2,
                          borderRadius: 100,
                          backgroundColor: "#FF681F",
                        }}
                        aria-hidden="true"
                      >
                        <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                          <path
                            d="M1 4.1L3.4 6.5L9 1"
                            stroke="#FFFFFF"
                            strokeWidth="1.6"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>
                      <p
                        className="program-fee-list-text"
                        style={{
                          fontFamily: poppins,
                          fontWeight: 400,
                          fontSize: 14,
                          lineHeight: "21px",
                          color: "#1E1E1E",
                        }}
                      >
                        {item}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <a
                href="https://smartpay.easebuzz.in/234234/freecharge_gl_sm"
                target="_blank"
                rel="noopener noreferrer"
                className="program-fee-pay-btn self-start"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: "fit-content",
                  height: 48,
                  padding: "12px 20px",
                  gap: 10,
                  borderRadius: 8,
                  fontFamily: montserrat,
                  fontWeight: 600,
                  fontSize: 14,
                  lineHeight: "100%",
                  color: "#FFFFFF",
                  textDecoration: "none",
                  whiteSpace: "nowrap",
                }}
              >
                Enrol &amp; Pay Now
                <svg
                  width="18"
                  height="14"
                  viewBox="0 0 18 14"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <rect
                    x="0.75"
                    y="0.75"
                    width="16.5"
                    height="12.5"
                    rx="2.25"
                    stroke="white"
                    strokeWidth="1.5"
                  />
                  <rect x="0.75" y="3.5" width="16.5" height="2.5" fill="white" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
