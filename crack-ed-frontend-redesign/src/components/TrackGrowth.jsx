import React, { useEffect, useState } from "react";
import alignmentIcon from "../assets/track-alignment.svg";
import alignmentIdleIcon from "../assets/track-alignment-idle.svg";
import progressIcon from "../assets/track-progress.svg";
import progressActiveIcon from "../assets/track-progress-active.svg";
import reviewIcon from "../assets/track-review.svg";
import reviewActiveIcon from "../assets/track-review-active.svg";

const FONT =
  "Montserrat, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
const POPPINS = "Poppins, sans-serif";

const ORANGE = "rgba(255, 104, 31, 1)";
const PEACH = "rgba(255, 240, 232, 1)";
const TITLE_IDLE = "rgba(36, 36, 36, 0.8)";
const BODY = "rgba(35, 31, 32, 0.8)";
const CARD_IDLE = "#F6F6F6";

const ITEMS = [
  {
    key: "alignment",
    title: "Role Alignment Reviews",
    description:
      "Understand how your skills match real workplace expectations through guided check-ins at key stages of the program.",
    icon: alignmentIdleIcon,
    iconActive: alignmentIcon,
  },
  {
    key: "progress",
    title: "Module Progress Checks",
    description:
      "Short, structured reviews after each module to help you strengthen your understanding and stay on track.",
    icon: progressIcon,
    iconActive: progressActiveIcon,
  },
  {
    key: "review",
    title: "Final Readiness Review",
    description:
      "A comprehensive evaluation that brings everything together to confirm you are prepared to step confidently into the role.",
    icon: reviewIcon,
    iconActive: reviewActiveIcon,
  },
];

export default function TrackGrowth() {
  const [activeCard, setActiveCard] = useState("alignment");
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkIsMobile = () => {
      setIsMobile(window.innerWidth < 640);
    };

    checkIsMobile();
    window.addEventListener("resize", checkIsMobile);
    return () => window.removeEventListener("resize", checkIsMobile);
  }, []);

  return (
    <section
      id="track-growth"
      className="relative bg-[#FAFAFA] text-[#1E1E1E] scroll-mt-24 overflow-hidden"
    >
      <div className="relative z-10 mx-auto px-section py-section lg:px-[120px] lg:py-20">
        <div className="mx-auto flex w-full max-w-[1040px] flex-col items-center gap-4 text-center">
          <div
            className="inline-flex h-[35px] items-center justify-center gap-[10px] rounded-[100px] px-[30px] py-1 text-center text-[14px] font-medium leading-[27px] tracking-normal text-white"
            style={{
              fontFamily: POPPINS,
              backgroundColor: ORANGE,
            }}
          >
            Track Your Growth
          </div>

          <p
            className="w-full text-center text-[24px] font-semibold leading-[31.2px] tracking-normal text-[rgba(35,31,32,1)]"
            style={{ fontFamily: FONT }}
          >
            Continuous feedback to help you grow into the role with confidence.
          </p>
        </div>

        <div
          className="mx-auto mt-4 flex w-full max-w-[1040px] flex-col items-stretch justify-center gap-4 lg:flex-row lg:gap-5"
          onMouseLeave={() => {
            if (!isMobile) setActiveCard("alignment");
          }}
        >
          {ITEMS.map((item) => {
            const active = !isMobile && activeCard === item.key;
            const showHover = isMobile || active;
            return (
              <div
                key={item.key}
                className="min-w-0 flex-1"
                onMouseEnter={() => {
                  if (!isMobile) setActiveCard(item.key);
                }}
              >
                <div
                  className="flex h-full flex-col"
                  style={{
                    backgroundColor: active ? PEACH : CARD_IDLE,
                    borderRadius: 10,
                    padding: "24px 16px",
                    transition: "background-color 200ms ease",
                  }}
                >
                  <div className="flex flex-col" style={{ gap: isMobile ? 10 : 16 }}>
                    <img
                      src={showHover ? item.iconActive : item.icon}
                      alt=""
                      width={56}
                      height={56}
                      className="h-14 w-14"
                    />
                    <h3
                      style={{
                        fontFamily: FONT,
                        fontWeight: 600,
                        fontSize: 18,
                        lineHeight: "27px",
                        letterSpacing: 0,
                        color: showHover ? ORANGE : TITLE_IDLE,
                        textAlign: "justify",
                        transition: "color 200ms ease",
                      }}
                    >
                      {item.title}
                    </h3>
                    <p
                      style={{
                        fontFamily: FONT,
                        fontWeight: 400,
                        fontSize: 14,
                        lineHeight: "21px",
                        letterSpacing: 0,
                        color: BODY,
                        textAlign: "justify",
                      }}
                    >
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
