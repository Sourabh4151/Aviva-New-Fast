import React from "react";
import enrollmentImage from "../assets/enrollment.png";

const FONT =
  "Montserrat, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
const POPPINS = "Poppins, sans-serif";

const STEPS = [
  {
    number: "01",
    title: "Online Application & Internal Screening",
    description:
      "Start your journey by applying online for the Axis Gold Loan Program and appear for Crack-ED internal screening interview.",
  },
  {
    number: "02",
    title: "Business Interview",
    description:
      "Shortlisted candidates appear for in-person interview with business team to qualify for the program.",
  },
  {
    number: "03",
    title: "LOI & Enrolment",
    description:
      "Selected candidates receive their provisional offer letter and proceed to enroll for the program and pay fees.",
  },
  {
    number: "04",
    title: "Classroom Training",
    description:
      "Selected candidates undergo one month of intensive, instructor-led online classroom training.",
  },
  {
    number: "05",
    title: "Onboarding",
    description:
      "After successful completion of the program, candidates officially join FreechargeBiz as a full-time employee.",
  },
];

export default function EnrollmentProcess() {
  const [hoveredStep, setHoveredStep] = React.useState(null);
  const [isDesktop, setIsDesktop] = React.useState(false);

  React.useEffect(() => {
    const checkIsDesktop = () => {
      setIsDesktop(window.innerWidth >= 1024);
    };

    checkIsDesktop();
    window.addEventListener("resize", checkIsDesktop);
    return () => window.removeEventListener("resize", checkIsDesktop);
  }, []);

  const handleHoverChange = (stepNumber) => {
    if (isDesktop) {
      setHoveredStep(stepNumber);
    }
  };

  return (
    <section
      id="enrollment-process"
      className="relative scroll-mt-24 overflow-hidden bg-[#FAFAFA] text-[#1E1E1E]"
    >
      <div className="relative z-10 mx-auto px-section py-12 lg:px-[120px] lg:py-[60px]">
        <div className="mx-auto flex w-full max-w-[1040px] flex-col gap-10">
        <div className="flex w-full flex-col items-start gap-4">
          <div
            className="inline-flex h-[35px] items-center justify-center gap-[10px] rounded-[100px] bg-[rgba(255,104,31,1)] px-[30px] py-1 text-center text-[14px] font-medium leading-[27px] tracking-normal text-white"
            style={{ fontFamily: POPPINS }}
          >
            Candidate's Journey
          </div>

          <p
            className="w-full text-justify text-[24px] font-semibold leading-[31.2px] tracking-normal text-[rgba(35,31,32,1)]"
            style={{ fontFamily: FONT }}
          >
            Your step by step path to enrolment.
          </p>
        </div>

        <div className="flex flex-col gap-8 lg:flex-row lg:items-stretch lg:gap-10">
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
                        fontFamily: FONT,
                        color: !isDesktop || isHovered ? accentColor : restingColor,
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
