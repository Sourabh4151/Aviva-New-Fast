import React from "react";

const montserrat =
  "Source Sans 3, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
const poppins =
  "Source Sans 3, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
const anekLatin =
  "Source Sans 3, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";

const INCLUDES = [
  "Comprehensive training & placement support",
  "All learning materials and resources",
];

export default function ProgramFee() {
  return (
    <section
      id="program-fee"
      className="relative scroll-mt-24 overflow-hidden text-[#1E1E1E]"
      style={{ backgroundColor: "rgba(250, 250, 250, 1)" }}
    >
      <div className="relative z-10 mx-auto px-section py-12 lg:px-[120px] lg:py-[60px]">
        <div className="mx-auto flex w-full max-w-[1040px] flex-col items-start gap-8 lg:flex-row lg:items-center lg:gap-10">
          <div className="flex w-full min-w-0 flex-col items-start gap-4 lg:w-[530px] lg:max-w-[530px]">
            <div
              className="program-fee-pill inline-flex h-[35px] items-center justify-center gap-[10px] rounded-[100px] bg-[rgba(255,104,31,1)] px-[30px] py-1 text-center text-[14px] font-medium leading-[27px] tracking-normal text-white"
              style={{ fontFamily: poppins }}
            >
              Program Fee
            </div>

            <p
              className="program-fee-heading w-full text-justify text-[24px] font-semibold leading-[31.2px] tracking-normal text-[rgba(35,31,32,1)]"
              style={{ fontFamily: montserrat }}
            >
              An Investment in your Career.
            </p>

            <p
              className="program-fee-note w-full text-[12px] font-normal leading-[20px] tracking-normal text-[rgba(87,87,87,1)]"
              style={{ fontFamily: poppins }}
            >
              * Flexible EMI and Education Loan Financing Options available
              <br />
              • Candidates who clear initial screening are required to pay a{" "}
              <span style={{ fontWeight: 600 }}>
                non-refundable enrolment fee of ₹2,360
              </span>{" "}
              to proceed further in the selection process.
            </p>
          </div>

          <div className="flex w-full justify-center lg:w-[470px] lg:shrink-0 lg:justify-end">
            <div
              className="program-fee-card relative flex w-full flex-col lg:w-[470px]"
              style={{
                borderRadius: 10,
                padding: 24,
                gap: 10,
                backgroundColor: "rgba(254, 240, 245, 1)",
              }}
            >
              <div className="flex flex-col" style={{ gap: 4 }}>
                <p
                  className="program-fee-card-label"
                  style={{
                    fontFamily: montserrat,
                    fontWeight: 600,
                    fontSize: 14,
                    lineHeight: "21px",
                    letterSpacing: 0,
                    color: "rgba(151, 20, 77, 1)",
                    textTransform: "uppercase",
                    textAlign: "justify",
                  }}
                >
                  Program Fees
                </p>

                <p
                  className="program-fee-amount flex items-baseline"
                  style={{
                    height: 48,
                    gap: 8,
                    fontFamily: montserrat,
                    fontWeight: 600,
                    fontSize: 32,
                    lineHeight: "48px",
                    letterSpacing: 0,
                    color: "rgba(36, 36, 36, 1)",
                  }}
                >
                  <span style={{ fontFamily: montserrat, fontSize: 32, lineHeight: "48px", fontWeight: 600 }}>
                    ₹70,000
                  </span>
                  <span
                    style={{
                      fontFamily: montserrat,
                      fontSize: 18,
                      lineHeight: "48px",
                      fontWeight: 600,
                      color: "rgba(36, 36, 36, 1)",
                    }}
                  >
                    (Inclusive of all taxes)
                  </span>
                </p>
              </div>

              <div className="flex flex-col" style={{ gap: 10 }}>
                <p
                  className="program-fee-includes flex items-center"
                  style={{
                    fontFamily: poppins,
                    fontWeight: 400,
                    fontSize: 14,
                    lineHeight: "100%",
                    height: 21,
                    color: "rgba(35, 31, 32, 0.8)",
                  }}
                >
                  The program fees includes:
                </p>

                <div className="flex flex-col" style={{ gap: 10 }}>
                  {INCLUDES.map((item, index) => (
                    <div key={item} className="flex items-start" style={{ gap: 10 }}>
                      {index === 1 ? (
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
                      ) : (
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
                      )}
                      <p
                        className="program-fee-list-text flex min-w-0 flex-1 items-center"
                        style={{
                          fontFamily: poppins,
                          fontWeight: 400,
                          fontSize: 14,
                          lineHeight: "100%",
                          height: 21,
                          color: "#575757",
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
                  boxSizing: "border-box",
                  width: "fit-content",
                  height: 50,
                  padding: "16px 24px",
                  gap: 8,
                  borderRadius: 10,
                  border: "1px solid rgba(255, 166, 117, 1)",
                  fontFamily: anekLatin,
                  fontWeight: 600,
                  fontSize: 14,
                  lineHeight: "100%",
                  letterSpacing: 0,
                  color: "rgba(250, 250, 250, 1)",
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
                    stroke="rgba(250, 250, 250, 1)"
                    strokeWidth="1.5"
                  />
                  <rect x="0.75" y="3.5" width="16.5" height="2.5" fill="rgba(250, 250, 250, 1)" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
