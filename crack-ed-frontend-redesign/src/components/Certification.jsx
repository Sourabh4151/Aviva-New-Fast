import React from "react";
import certificateImage from "../assets/Certificate.jpg";

const fontFamily =
  "Montserrat, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";

export default function Certification() {
  return (
    <section
      id="certification"
      className="relative bg-[#FAFAFA] text-[#1E1E1E] scroll-mt-24 overflow-hidden"
    >
      <div className="relative z-10 mx-auto px-section py-12 lg:px-[120px] lg:py-12">
        <div className="mx-auto flex max-w-[1040px] flex-col items-start gap-[10px]">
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
            Recognition For Your Journey
          </div>

          <p
            className="text-[24px] font-medium leading-[31.2px] tracking-normal"
            style={{
              fontFamily,
              color: "#FF681F",
            }}
          >
            Earn a Certificate That Recognises Your Banking Readiness.
          </p>

          <p
            className="w-full text-left text-base font-normal leading-[24px] tracking-normal"
            style={{
              fontFamily,
              color: "#5C5C5C",
              textAlign: "left",
            }}
          >
            Complete structured classroom training, gain practical on-the-job
            experience and demonstrate your readiness through professional
            certification.
          </p>

          <div className="mt-[10px] flex w-full justify-center">
            <img
              src={certificateImage}
              alt="CRACK-ED Certificate of Completion"
              className="h-auto w-full max-w-[520px] rounded-[10px] object-contain"
              width={520}
              height={184}
            />
          </div>
        </div>
      </div>
    </section>
  );
}