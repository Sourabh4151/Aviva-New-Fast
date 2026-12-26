import React from "react";
import certificateImage from "../assets/Certificate.jpg";

const FONT =
  "Source Sans 3, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
const POPPINS = "Source Sans 3, sans-serif";

export default function Certification() {
  return (
    <section
      id="certification"
      className="relative bg-[#FAFAFA] text-[#1E1E1E] scroll-mt-24 overflow-hidden"
    >
      <div className="relative z-10 mx-auto px-section py-12 lg:px-[120px] lg:py-12">
        <div className="mx-auto flex w-full max-w-[1040px] flex-col items-start gap-10">
          <div className="flex w-full flex-col items-start gap-4">
            <div
              className="inline-flex h-[35px] items-center justify-center gap-[10px] rounded-[100px] bg-[rgba(255,104,31,1)] px-[30px] py-1 text-center text-[14px] font-medium leading-[27px] tracking-normal text-white"
              style={{ fontFamily: POPPINS }}
            >
              Recognition For Your Journey
            </div>

            <p
              className="w-full text-[24px] font-semibold leading-[31.2px] tracking-normal text-[rgba(35,31,32,1)]"
              style={{ fontFamily: FONT }}
            >
              Earn a Certificate That Recognises Your Banking Readiness.
            </p>

            <p
              className="w-full text-justify text-[16px] font-normal leading-[24px] tracking-normal text-[rgba(87,87,87,1)]"
              style={{ fontFamily: FONT }}
            >
              Complete structured classroom training, gain practical on-the-job experience and demonstrate your readiness through professional certification.
            </p>
          </div>

          <div className="flex w-full justify-center">
            <img
              src={certificateImage}
              alt="CRACK-ED Certificate of Completion"
              className="h-auto w-full max-w-[520px] object-contain"
              width={520}
              height={368}
            />
          </div>
        </div>
      </div>
    </section>
  );
}