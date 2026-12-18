import React from "react";
import enrollmentImage from "../assets/enrollment.png";
import ServiceGuidelinesModal from "./ServiceGuidelinesModal";

const STEPS = [
  {
    number: "01",
    title: "Registration",
    description:
      "Begin your application by registering for the program.",
  },
  {
    number: "02",
    title: "Counselling & Online Interview",
    description:
      "Attend counselling and complete an online interview with Crack-ED to assess eligibility and program fit.",
  },
  {
    number: "03",
    title: "Bank Interview",
    description:
      "Appear for the Bank interview as part of the final selection process.",
  },
  {
    number: "04",
    title: "Selection & Fee Submission",
    description:
      "Receive selection confirmation and complete fee payment to secure admission.",
  },
  {
    number: "05",
    title: "Training & Joining",
    description:
      "Complete the classroom training and step into your full-time role.",
  },
];

export default function EnrollmentProcess() {
  const [hoveredStep, setHoveredStep] = React.useState(null);
  const [showServiceGuidelines, setShowServiceGuidelines] = React.useState(false);

  const handleHoverChange = (stepNumber) => {
    if (typeof window !== "undefined" && window.innerWidth >= 1024) {
      setHoveredStep(stepNumber);
    }
  };

  return (
    <section
      id="enrollment-process"
      className="relative bg-black text-white scroll-mt-24 overflow-hidden"
    >
      <div className="relative z-10 mx-auto px-section py-section lg:px-[120px] lg:py-20">
        <div className="mx-auto w-full max-w-[1040px]">
        {/* Top: Badge + Heading */}
        <div className="flex flex-col items-start text-left">
          <div
            className="inline-flex items-center justify-center h-[35px] text-sm font-medium tracking-normal rounded-full border border-white/30 py-1 px-[30px] text-white/70 leading-[27px]"
            style={{
              fontFamily:
                "Montserrat, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
            }}
          >
            Candidate Journey
          </div>

          <p
            className="mt-4 sm:mt-6 text-[24px] font-medium tracking-normal leading-[31.2px]"
            style={{
              fontFamily:
                "Montserrat, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
              color: "rgba(250, 250, 250, 1)",
            }}
          >
            A simple, step-by-step process designed to help you get started with
            confidence.
          </p>
        </div>

        {/* Grid: mobile image → link → steps; desktop steps centered beside image+link column */}
        <div className="enrollment-process-grid mt-8 sm:mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-x-8 lg:gap-y-3">
          <div className="min-w-0 w-full max-w-none lg:max-w-[582px] lg:col-start-1 lg:row-start-1">
            <div
              className="overflow-hidden bg-black w-full h-[400px] sm:h-[540px] lg:h-[555px] p-0 sm:p-0 lg:p-6 lg:rounded-[10px] enrollment-image-mobile"
            >
              <img
                src={enrollmentImage}
                alt="Enrollment process"
                className="w-full h-full object-cover sm:rounded-[10px]"
              />
            </div>
          </div>

          <div className="min-w-0 lg:col-start-1 lg:row-start-2">
            <button
              type="button"
              className="enrollment-service-guidelines-link enrollment-service-guidelines-link--align-image self-start"
              onClick={() => setShowServiceGuidelines(true)}
            >
              *Service Guidelines &amp; Disclosure
            </button>
          </div>

          <div className="flex min-w-0 flex-col justify-center lg:col-start-2 lg:row-start-1 lg:self-center">
            <div className="flex flex-col gap-6 sm:gap-8 max-w-full lg:max-w-[426px]">
              {STEPS.map((step) => (
                <div
                  key={step.number}
                  className="flex flex-row items-stretch gap-3 sm:gap-4"
                  onMouseEnter={() => handleHoverChange(step.number)}
                  onMouseLeave={() => handleHoverChange(null)}
                >
                  {(() => {
                    const isHovered = hoveredStep === step.number;
                    const accentColor = "rgba(3, 149, 218, 1)";
                    const defaultLineColor = "rgba(250,250,250,0.25)";
                    const defaultTextColor = "rgba(250,250,250,1)";

                    return (
                      <>
                        {/* Line for this step */}
                        {/* Mobile: dynamic height line with brand color */}
                        <div
                          className="block lg:hidden flex-shrink-0 w-0 border-l self-stretch"
                          style={{ borderLeftColor: accentColor }}
                        />
                        {/* Desktop: dynamic line that reacts to hover */}
                        <div
                          className="hidden lg:block flex-shrink-0 w-0 self-stretch"
                          style={{
                            borderLeft: `${isHovered ? 2 : 1}px solid ${isHovered ? accentColor : defaultLineColor}`,
                          }}
                        />

                        {/* Text block */}
                        <div
                          className="flex flex-col"
                          style={{
                            gap: 10,
                          }}
                        >
                          <h3
                            className="font-semibold text-[18px] leading-[27px] tracking-normal text-justify min-w-0"
                            style={{
                              fontFamily:
                                "Montserrat, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
                              color: isHovered ? accentColor : "rgba(250, 250, 250, 1)",
                            }}
                          >
                            {step.number} - {step.title}
                          </h3>
                          <p
                            className="font-normal text-[14px] leading-[21px] tracking-normal text-justify"
                            style={{
                              fontFamily:
                                "Montserrat, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
                              color: "rgba(250, 250, 250, 0.8)",
                            }}
                          >
                            {step.description}
                          </p>
                        </div>
                      </>
                    );
                  })()}
                </div>
              ))}
            </div>
          </div>
        </div>
        </div>
      </div>
      <ServiceGuidelinesModal
        isOpen={showServiceGuidelines}
        onClose={() => setShowServiceGuidelines(false)}
      />
    </section>
  );
}

