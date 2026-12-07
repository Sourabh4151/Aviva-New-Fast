import React from "react";
import icon1 from "../assets/figma/journey-1.svg";
import icon2 from "../assets/figma/journey-2.svg";
import icon3 from "../assets/figma/journey-3.svg";
import icon4 from "../assets/figma/journey-4.svg";
import icon5 from "../assets/figma/journey-5.svg";
import icon6 from "../assets/figma/journey-6.svg";

const STEPS = [
  {
    icon: icon1,
    title: "Screening",
    detail: "Fill application form and appear for Crack-ED screening interview.",
    desktopDetail: ["Fill application form and", "appear for Crack-ED", "screening interview."],
  },
  {
    icon: icon2,
    title: "Assessment",
    detail: "Complete the Axis Bank’s Assessment.",
    desktopDetail: ["Complete the", "Axis Bank’s Assessment."],
  },
  {
    icon: icon3,
    title: "HR & Technical Interview",
    desktopTitle: ["HR & Technical", "Interview"],
    detail: "Appear online for Axis Bank’s HR & Technical Interview.",
    desktopDetail: ["Appear online for Axis", "Bank’s HR & Technical", "Interview."],
  },
  {
    icon: icon4,
    title: "Enrollment",
    detail: "Receive provisional offer letter and enroll for the program.",
    desktopDetail: ["Receive provisional offer", "letter and enroll for", "the program."],
  },
  {
    icon: icon5,
    title: "166 Hours Training",
    detail: "Complete 5 weeks of virtual classroom training with Crack-ED.",
    desktopDetail: ["Complete 5 weeks of", "virtual classroom training", "with Crack-ED."],
  },
  {
    icon: icon6,
    title: "Onboarding",
    detail: "Join Axis Bank as a VRM (Assistant Manager Grade)",
    desktopDetail: ["Join Axis Bank as a VRM", "(Assistant Manager Grade)"],
  },
];

function keepBrandTogether(text) {
  const parts = text.split("Crack-ED");
  return parts.map((part, index) => (
    <React.Fragment key={`${part}-${index}`}>
      {part}
      {index < parts.length - 1 ? <span className="whitespace-nowrap">Crack-ED</span> : null}
    </React.Fragment>
  ));
}

export default function EnrollmentProcess() {
  return (
    <section id="enrollment-process" className="scroll-mt-28 bg-[#fafafa] text-[#231f20]">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-8 px-4 py-10 sm:px-6 lg:px-10 lg:py-12 xl:px-[80px]">
        <div className="mx-auto flex max-w-[850px] flex-col items-center gap-4 text-center">
          <div className="inline-flex items-center justify-center rounded-full border border-[#97144d] px-[30px] py-1 text-[14px] font-medium capitalize leading-[27px] text-[#97144d]">
            Candidates Journey
          </div>
          <h2 className="text-[20px] font-semibold leading-[normal] text-[#9d2257] sm:text-[22px] lg:text-[24px] xl:whitespace-nowrap">
            A simple, step-by-step process designed to help you get started with confidence.
          </h2>
        </div>

        <ol className="relative flex flex-col gap-6 lg:grid lg:grid-cols-6 lg:gap-4">
          <span
            className="pointer-events-none absolute top-[39px] hidden h-[2px] rounded-full bg-[#97144d] lg:block"
            style={{
              left: "calc(((100% - 80px) / 6 - 80px) / 2)",
              right: "calc(((100% - 80px) / 6 - 80px) / 2)",
            }}
            aria-hidden="true"
          />
          {STEPS.map((step, index) => (
            <li
              key={step.title}
              className="relative flex items-start gap-4 text-left lg:flex-col lg:items-center lg:gap-0 lg:text-center"
            >
              {index < STEPS.length - 1 && (
                <span
                  className="absolute left-[39px] top-20 -bottom-6 w-[2px] bg-[#97144d] lg:hidden"
                  aria-hidden="true"
                />
              )}
              <span className="relative z-10 flex h-20 w-20 shrink-0 items-center justify-center">
                <span className="flex h-20 w-20 items-center justify-center rounded-full border border-[#97144d] bg-[#fafafa]">
                  <img src={step.icon} alt="" className="h-10 w-10" />
                </span>
                <span className="absolute -bottom-1 -left-1 flex h-8 w-8 items-center justify-center rounded-full bg-[#97144d] text-[20px] font-medium leading-none text-[#fafafa] lg:hidden">
                  {index + 1}
                </span>
              </span>
              <div className="flex min-w-0 flex-1 flex-col gap-2 pt-3 lg:mt-3 lg:w-full lg:items-center lg:pt-0">
                <span className="hidden h-8 w-8 items-center justify-center rounded-full bg-[#97144d] font-sans text-[20px] font-medium leading-none text-[#fafafa] lg:flex">
                  {index + 1}
                </span>
                <h3 className="text-[16px] font-medium leading-[100%] text-[#231f20]">
                  <span className="lg:hidden">{step.title}</span>
                  <span className="hidden lg:block">
                    {(step.desktopTitle || [step.title]).map((line) => (
                      <span key={line} className="block whitespace-nowrap">
                        {line}
                      </span>
                    ))}
                  </span>
                </h3>
                <p className="text-[14px] font-normal leading-[normal] text-[rgba(35,31,32,0.8)]">
                  <span className="lg:hidden">{keepBrandTogether(step.detail)}</span>
                  <span className="hidden lg:block">
                    {step.desktopDetail.map((line) => (
                      <span key={line} className="block">
                        {keepBrandTogether(line)}
                      </span>
                    ))}
                  </span>
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
