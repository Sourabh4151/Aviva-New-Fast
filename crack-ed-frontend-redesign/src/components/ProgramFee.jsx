import React from "react";

export default function ProgramFee() {
  return (
    <section
      id="program-fee"
      className="relative bg-black text-white scroll-mt-24 overflow-hidden"
    >
      <div className="relative z-10 mx-auto px-section py-section lg:px-[120px] lg:py-20">
        <div className="mx-auto flex flex-col lg:flex-row items-start justify-between gap-8 lg:gap-10 max-w-[1040px]">
          {/* Left: badge, heading, note */}
          <div className="flex-1 flex flex-col items-start text-left min-w-0 w-full">
            <div
              className="inline-flex items-center justify-center tracking-normal rounded-full border border-white/30 py-1 px-4 sm:px-[30px] program-fee-pill"
              style={{
                fontFamily:
                  "Montserrat, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
                fontWeight: 500,
                fontSize: "14px",
                lineHeight: "27px",
                color: "rgba(250, 250, 250, 0.7)",
              }}
            >
              Program Fee
            </div>

            <div className="mt-4 flex flex-col gap-4 max-w-full lg:max-w-[498px]">
              <p
                className="program-fee-heading"
                style={{
                  fontFamily:
                    "Montserrat, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
                  fontWeight: 500,
                  fontSize: "24px",
                  lineHeight: "31.2px",
                  letterSpacing: "0%",
                  color: "rgba(250, 250, 250, 1)",
                }}
              >
                An investment in your skills, preparation, and career progression.
              </p>

              <div className="flex flex-col" style={{ gap: 4, maxWidth: 498 }}>
                {[
                  "*Flexible EMI and education financing partners available.",
                  "* Candidates who clear initial screening are required to pay a non-refundable enrolment fee of ₹2,360 to proceed further in the selection process.",
                ].map((note) => (
                  <p
                    key={note}
                    className="program-fee-note"
                    style={{
                      fontFamily:
                        "Poppins, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
                      fontWeight: 400,
                      fontSize: "12px",
                      lineHeight: "18px",
                      letterSpacing: "0%",
                      color: "rgba(175, 175, 175, 1)",
                      margin: 0,
                    }}
                  >
                    {note}
                  </p>
                ))}
              </div>
            </div>
          </div>

          {/* Right: fee card with side/bottom glow */}
          <div className="flex-1 flex justify-center lg:justify-end w-full lg:w-auto">
            <div className="relative w-full max-w-[364px]">
              {/* Blue glow around card – matches brand color rgba(10, 49, 82) */}
              <div
                className="pointer-events-none absolute -inset-[40px] sm:-inset-[60px]"
                style={{
                  background:
                    "radial-gradient(circle at 0% 50%, rgba(239, 65, 35, 0.28) 0, transparent 60%), radial-gradient(circle at 100% 50%, rgba(239, 65, 35, 0.28) 0, transparent 60%), radial-gradient(circle at 50% 0%, rgba(239, 65, 35, 0.28) 0, transparent 60%), radial-gradient(circle at 50% 100%, rgba(239, 65, 35, 0.28) 0, transparent 60%)",
                  filter: "blur(25px)",
                  opacity: 1,
                }}
              />

              <div
              className="relative flex flex-col shadow-2xl program-fee-card"
              style={{
                width: 364,
                maxWidth: "100%",
                borderRadius: 10,
                padding: 24,
                gap: 10,
                background: "rgba(0, 0, 0, 1)",
                flexDirection: "column",
              }}
              >
              {/* PROGRAM FEE + amount — 316 fill × 92 hug, gap 4 */}
              <div className="flex flex-col w-full" style={{ gap: 4 }}>
                <p
                  className="program-fee-card-label"
                  style={{
                    fontFamily:
                      "Montserrat, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
                    fontWeight: 600,
                    fontSize: "12px",
                    lineHeight: "21px",
                    letterSpacing: "0%",
                    color: "rgba(250, 250, 250, 0.8)",
                    textTransform: "uppercase",
                    margin: 0,
                  }}
                >
                  PROGRAM FEE
                </p>

                <p
                  className="program-fee-amount"
                  style={{
                    fontFamily:
                      "Montserrat, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
                    fontWeight: 500,
                    fontSize: "32px",
                    lineHeight: "48px",
                    letterSpacing: "0%",
                    color: "rgba(250, 250, 250, 1)",
                    whiteSpace: "nowrap",
                    margin: 0,
                  }}
                >
                  Rs 80,000
                </p>

                <p
                  className="program-fee-tax"
                  style={{
                    fontFamily:
                      "Poppins, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
                    fontWeight: 400,
                    fontSize: "10px",
                    lineHeight: "15px",
                    letterSpacing: "0%",
                    color: "rgba(250, 250, 250, 1)",
                    margin: 0,
                  }}
                >
                  *Inclusive of all Applicable Taxes
                </p>
              </div>

              {/* Includes — 316 fill × 66 hug, gap 10 */}
              <div className="flex flex-col w-full" style={{ gap: 10 }}>
                <p
                  className="program-fee-includes"
                  style={{
                    fontFamily:
                      "Poppins, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
                    fontWeight: 400,
                    fontSize: "12px",
                    lineHeight: "14px",
                    letterSpacing: "0%",
                    color: "rgba(250, 250, 250, 1)",
                    margin: 0,
                  }}
                >
                  The program fee includes:
                </p>

                {[
                  "Comprehensive training & placement support",
                  "All learning materials and resources",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center"
                    style={{
                      gap: 10,
                      height: 16,
                    }}
                  >
                      <div
                        className="flex items-center justify-center"
                        style={{
                          width: 16,
                          height: 16,
                          borderRadius: 100,
                          backgroundColor: "rgba(250,250,250,0.3)",
                          flexShrink: 0,
                        }}
                      >
                        <span
                          style={{
                            fontSize: 10,
                            lineHeight: 1,
                            color: "rgba(250,250,250,1)",
                          }}
                        >
                          ✓
                        </span>
                      </div>

                      <p
                        className="program-fee-list-text"
                        style={{
                          fontFamily:
                            "Poppins, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
                          fontWeight: 400,
                          fontSize: "12px",
                          lineHeight: "100%",
                          color: "rgba(250, 250, 250, 1)",
                        }}
                      >
                        {item}
                      </p>
                    </div>
                  ))}
              </div>

              <a
                href="https://smartpay.easebuzz.in/234234/piramal_rm"
                target="_blank"
                rel="noopener noreferrer"
                className="program-fee-pay-btn inline-flex items-center justify-center self-center lg:self-start shrink-0 no-underline"
                style={{
                  width: "fit-content",
                  height: 50,
                  padding: "16px 24px",
                  gap: 10,
                  borderRadius: 10,
                  background:
                    "linear-gradient(180deg, rgba(246, 84, 56, 1) 0%, rgba(239, 65, 35, 1) 100%)",
                  boxShadow: "inset 0 1px 50px 0 rgba(239, 65, 35, 0.3)",
                  fontFamily:
                    "Montserrat, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
                  fontWeight: 600,
                  fontSize: 14,
                  lineHeight: 1,
                  color: "#FFFFFF",
                  whiteSpace: "nowrap",
                  boxSizing: "border-box",
                }}
              >
                Enrol & Pay Now
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <rect
                    x="2.75"
                    y="5.75"
                    width="18.5"
                    height="12.5"
                    rx="2.25"
                    stroke="white"
                    strokeWidth="1.5"
                  />
                  <path d="M2.75 9.5H21.25" stroke="white" strokeWidth="1.5" />
                  <path
                    d="M6.5 14.5H10"
                    stroke="white"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>
              </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

