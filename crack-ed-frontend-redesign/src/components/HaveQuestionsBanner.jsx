import React from "react";

const montserrat =
  "Montserrat, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
const poppins =
  "Poppins, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";

export default function HaveQuestionsBanner() {
  const scrollToHero = () => {
    if (typeof document === "undefined") return;
    const heroSection = document.getElementById("hero");
    if (heroSection) {
      heroSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section className="relative overflow-hidden bg-[#FAFAFA] text-[#1E1E1E]">
      <div className="relative z-10 mx-auto px-section py-10 lg:px-[120px] lg:py-12">
        <div
          className="mx-auto flex w-full max-w-[1040px] flex-col items-center rounded-[16px] text-center"
          style={{
            padding: "40px 48px",
            gap: 24,
            backgroundColor: "#FFFFFF",
            backgroundImage:
              "linear-gradient(180deg, rgba(151, 20, 77, 0) 0%, rgba(151, 20, 77, 0.1) 100%)",
          }}
        >
          <div className="flex w-full max-w-[542px] flex-col items-center gap-[9px]">
            <p
              className="w-full text-center"
              style={{
                fontFamily: montserrat,
                fontWeight: 500,
                fontSize: 24,
                lineHeight: "27px",
                color: "#1E1E1E",
              }}
            >
              Your banking job is waiting for you..
            </p>
            <p
              className="w-full text-center"
              style={{
                fontFamily: poppins,
                fontWeight: 400,
                fontSize: 14,
                lineHeight: "21px",
                color: "#5C5C5C",
              }}
            >
              Request a callback and talk to our counsellors to know more.
            </p>
          </div>

          <button
            type="button"
            onClick={scrollToHero}
            className="w-fit cursor-pointer rounded-[8px] bg-[#FF681F] transition-colors hover:bg-[rgba(230,82,15,1)]"
            style={{
              fontFamily: montserrat,
              fontWeight: 600,
              fontSize: 14,
              lineHeight: "100%",
              color: "#FFFFFF",
              padding: "14px 24px",
            }}
          >
            Request a callback
          </button>
        </div>
      </div>
    </section>
  );
}
