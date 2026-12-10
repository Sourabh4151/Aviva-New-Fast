import React from "react";

export default function About() {
  return (
    <section id="about" className="bg-black text-white scroll-mt-24">
      <div className="mx-auto px-section py-section lg:px-[120px] lg:pt-[110px] lg:pb-[110px]">
        <div className="about-pill inline-flex items-center justify-center text-[14px] leading-[27px] font-medium tracking-normal rounded-[100px] border border-white/30 py-1 px-[30px] text-white/70">
          About The Program
        </div>

        <div className="mt-4 sm:mt-6 flex flex-col gap-4 sm:gap-6">
          <p className="about-body text-[16px] leading-[27px] sm:text-[18px] sm:leading-[32px] font-normal text-white/80 sm:text-white text-justify">
            The Hero Housing Finance Pragati Program, delivered in partnership with Crack-ED, is a specialized career-accelerator built to transform aspiring finance professionals and experienced underwriters into high-performing Central Credit Managers.
          </p>
          <p className="about-body text-[16px] leading-[27px] sm:text-[18px] sm:leading-[32px] font-normal text-white/80 sm:text-white text-justify">
            As a CCM, you’ll assess credit risk, evaluate customer profiles, protect portfolio quality, and enable responsible lending decisions that drive business growth. Through a structured one-month online training program, you’ll develop the knowledge and capabilities required to maintain credit quality and make sound financial decisions.
          </p>
        </div>
      </div>
    </section>
  );
}

