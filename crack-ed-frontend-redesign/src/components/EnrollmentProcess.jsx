import React from "react";
import enrollmentImage from "../assets/enrollment.png";

const fontFamily =
  "Montserrat, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";

const STEPS = [
  {
    number: "01",
    title: "Online Application",
    description:
      "Start your journey by applying online for the GoldPro Career Program and appear for Crack-ED internal screening interview.",
  },
  {
    number: "02",
    title: "Counselling & Internal Screening",
    description:
      "Attend counselling and complete an online interview with Crack-ED to assess eligibility and program fit.",
  },
  {
    number: "03",
    title: "FreechargeBiz Interview",
    description:
      "Appear for a face-to-face interview with the FreechargeBiz business team. You may be asked to visit the branch.",
  },
  {
    number: "04",
    title: "Enrolment & Training",
    description:
      "Receive your selection email from FreechargeBiz within 48 hours. Complete the enrolment formalities, pay the program fee, and join your 21-days online training program.",
  },
  {
    number: "05",
    title: "Assessment & Joining",
    description:
      "Successfully complete the training program and step into your full-time, on-roll role at FreechargeBiz.",
  },
];

export default function EnrollmentProcess() {
  const [hoveredStep, setHoveredStep] = React.useState(null);

  const handleHoverChange = (stepNumber) => {
    if (typeof window !== "undefined" && window.innerWidth >= 1024) {
      setHoveredStep(stepNumber);
    }
  };

  return (
    <section
      id="enrollment-process"
      className="relative scroll-mt-24 overflow-hidden bg-[#FAFAFA] text-[#1E1E1E]"
    >
      <div className="relative z-10 mx-auto px-section py-12 lg:px-[120px] lg:py-[60px]">
        <div className="mx-auto w-full max-w-[1040px]">
        <div className="flex flex-col items-start gap-[10px] text-left">
          <div
            className="inline-flex items-center justify-center rounded-full border"
            style={{
              fontFamily,
              fontWeight: 500,
              fontSize: 14,
              lineHeight: "27px",
              color: "#FF681F",
              borderColor: "#FF681F",
              padding: "4px 24px",
            }}
          >
            Candidate's Journey
          </div>

          <p
            className="text-[24px] font-medium leading-[31.2px] tracking-normal"
            style={{ fontFamily, color: "#FF681F", textAlign: "left" }}
          >
            Your step by step path to enrolment.
          </p>
        </div>

        <div className="mt-8 flex flex-col gap-8 lg:mt-10 lg:flex-row lg:items-stretch lg:gap-10">
          <div className="enrollment-image-mobile relative overflow-hidden max-lg:rounded-none lg:rounded-[12px] lg:w-[min(520px,46%)] lg:shrink-0">
            <img
              src={enrollmentImage}
              alt="Candidate completing the enrolment process"
              className="h-[320px] w-full object-cover object-center sm:h-[420px] lg:absolute lg:inset-0 lg:h-full"
            />
          </div>

          <div className="flex min-w-0 flex-1 flex-col justify-center gap-6">
            {STEPS.map((step) => {
              const isHovered = hoveredStep === step.number;
              const accentColor = "#FF681F";
              const restingColor = "rgba(35, 31, 32, 0.8)";
              const defaultLineColor = "rgba(30, 30, 30, 0.2)";

              return (
                <div
                  key={step.number}
                  className="flex flex-row items-stretch gap-3 sm:gap-4"
                  onMouseEnter={() => handleHoverChange(step.number)}
                  onMouseLeave={() => handleHoverChange(null)}
                >
                  <div
                    className="block w-0 flex-shrink-0 self-stretch border-l lg:hidden"
                    style={{ borderLeftColor: accentColor }}
                  />
                  <div
                    className="hidden w-0 flex-shrink-0 self-stretch lg:block"
                    style={{
                      borderLeft: `${isHovered ? 2 : 1}px solid ${isHovered ? accentColor : defaultLineColor}`,
                    }}
                  />

                  <div className="flex flex-col gap-[10px]">
                    <h3
                      className="text-[18px] font-semibold leading-[27px] tracking-normal"
                      style={{
                        fontFamily,
                        color: isHovered ? accentColor : restingColor,
                        textAlign: "justify",
                      }}
                    >
                      {step.number} - {step.title}
                    </h3>
                    <p
                      className="text-[14px] font-normal leading-[21px] tracking-normal"
                      style={{
                        fontFamily:
                          "Poppins, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
                        color: restingColor,
                        textAlign: "justify",
                      }}
                    >
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        </div>
      </div>
    </section>
  );
}
