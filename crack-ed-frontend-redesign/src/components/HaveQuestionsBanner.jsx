import React from "react";

export default function HaveQuestionsBanner() {
  const scrollToHero = () => {
    const heroSection = document.getElementById("hero");
    if (heroSection) {
      heroSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section className="bg-[#fafafa] text-[#231f20]">
      <div className="mx-auto max-w-[1280px] px-4 py-10 sm:px-8 lg:px-[120px] lg:py-16">
        <div
          className="mx-auto flex min-h-[210px] max-w-[1040px] flex-col items-center justify-center rounded-[16px] px-6 py-10 text-center"
          style={{
            background:
              "linear-gradient(180deg, rgba(199, 34, 42, 0.16) 0%, rgba(199, 34, 42, 0.05) 100%)",
          }}
        >
          <p className="have-questions-title">Start your Career in Financial Services today.</p>
          <p className="have-questions-subtitle mt-2">
            Request a callback and talk to our counsellors to know more
          </p>
          <button
            type="button"
            onClick={scrollToHero}
            className="have-questions-cta mt-6 cursor-pointer transition-opacity hover:opacity-95"
          >
            Request a callback
          </button>
        </div>
        <p className="mx-auto mt-3 max-w-[1040px] font-['Anek_Latin',sans-serif] text-[14px] font-normal leading-[20px] text-[rgba(65,64,66,0.9)]">
          * Terms & Conditions apply. Aditya Birla Capital Limited (“ABCL”) is a
          listed systemically important non-deposit taking Non-Banking Financial
          Company (NBFC) and the holding company of the financial services
          businesses. Through its subsidiaries/JVs, ABCL provides a comprehensive
          suite of financial solutions across Loans, Investments, Insurance, and
          Payments to serve the diverse needs of customers across their lifecycles.
        </p>
      </div>
    </section>
  );
}
