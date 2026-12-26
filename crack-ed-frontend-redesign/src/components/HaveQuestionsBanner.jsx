import React from "react";

const montserrat =
  "Source Sans 3, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";

export default function HaveQuestionsBanner() {
  const scrollToCallbackForm = () => {
    const callbackForm = document.getElementById("callback-form");

    if (!callbackForm) {
      console.warn("Callback form not found");
      return;
    }

    const isMobile = window.matchMedia("(max-width: 1023px)").matches;

    callbackForm.scrollIntoView({
      behavior: "smooth",
      block: isMobile ? "start" : "center",
    });
  };

  return (
    <section className="relative overflow-hidden bg-[#FAFAFA] text-[#1E1E1E]">
      <div className="relative z-10 mx-auto px-4 px-section py-10 lg:px-[120px] lg:py-[40px]">
        <div
          className="mx-auto flex w-full max-w-[1040px] flex-col items-center rounded-[16px] text-center"
          style={{
            padding: "40px 0",
            gap: 32,
            backgroundColor: "#FFFFFF",
            backgroundImage:
              "linear-gradient(180deg, rgba(255, 226, 209, 1) 0%, #FFFFFF 100%)",
          }}
        >
          <div className="flex w-full flex-col items-center" style={{ gap: 9 }}>
            <p
              className="callback-banner-title flex w-full items-center justify-center px-4 lg:px-0"
              style={{
                fontFamily: montserrat,
                fontWeight: 600,
                fontSize: 24,
                lineHeight: "100%",
                letterSpacing: 0,
                textAlign: "center",
                color: "rgba(151, 20, 77, 1)",
                height: 29,
              }}
            >
              Your banking career is waiting for you..
            </p>

            <p
              className="callback-banner-subtitle flex w-full items-center justify-center px-4 lg:px-0"
              style={{
                fontFamily: montserrat,
                fontWeight: 400,
                fontSize: 16,
                lineHeight: "100%",
                letterSpacing: 0,
                textAlign: "center",
                color: "rgba(87, 87, 87, 1)",
                height: 20,
              }}
            >
              Request a callback and talk to our counsellors to know more.
            </p>
          </div>

          <button
            type="button"
            onClick={scrollToCallbackForm}
            className="inline-flex cursor-pointer items-center justify-center border border-[rgba(255,104,31,1)] bg-[rgba(255,104,31,1)] transition-colors hover:border-[rgba(230,82,15,1)] hover:bg-[rgba(230,82,15,1)]"
            style={{
              boxSizing: "border-box",
              height: 45,
              padding: "14px 40px",
              gap: 10,
              borderRadius: 10,
              fontFamily: montserrat,
              fontWeight: 600,
              fontSize: 14,
              lineHeight: "100%",
              letterSpacing: 0,
              color: "rgba(250, 250, 250, 1)",
              whiteSpace: "nowrap",
            }}
          >
            Request a callback
          </button>
        </div>
      </div>
    </section>
  );
}
