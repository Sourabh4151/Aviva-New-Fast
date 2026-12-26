import React from "react";

export default function About() {
  return (
    <section
      id="about"
      className="about-section scroll-mt-24 text-[#1E1E1E]"
    >
      <div className="mx-auto flex w-full max-w-[1040px] flex-col items-start gap-4 px-section py-section lg:px-0 lg:pt-[110px] lg:pb-[110px]">
        <div
          className="about-pill inline-flex h-[35px] items-center justify-center gap-[10px] rounded-[100px] bg-[rgba(255,104,31,1)] px-[30px] py-1 text-center text-[14px] font-medium leading-[27px] tracking-normal text-white"
          style={{ fontFamily: "Source Sans 3, sans-serif" }}
        >
          About The Program
        </div>

        <div
          className="about-body flex w-full flex-col gap-4 text-justify text-[16px] font-normal leading-[24px] tracking-normal text-[rgba(87,87,87,1)]"
          style={{ fontFamily: "Source Sans 3, sans-serif", fontWeight: 400 }}
        >
          <p>
            India's financial services sector plays a key role in making credit more accessible to individuals and small businesses. FreechargeBiz by Axis Bank supports these financial needs through lending solutions that help customers unlock the value of their gold assets.
          </p>
          <p>
            The GoldPro Career Program, presented in association with Crack-ED, is a one month online training program that prepares graduates for a rewarding career in financial services and relationship management. As a Gold Loan Relationship Executive (Field Officer), you will be the face of bank on the ground, engaging local communities, managing borrower groups, and driving end-to-end gold loan disbursements and repayments. It is an active, field-driven opportunity to accelerate your career in banking.
          </p>
        </div>
      </div>
    </section>
  );
}

