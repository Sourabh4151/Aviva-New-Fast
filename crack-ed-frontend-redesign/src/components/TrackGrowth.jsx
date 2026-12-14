import React, { useEffect, useState } from "react";
import alignmentIcon from "../assets/track-alignment.svg";
import alignmentIdleIcon from "../assets/track-alignment-idle.svg";
import progressIcon from "../assets/track-progress.svg";
import progressActiveIcon from "../assets/track-progress-active.svg";
import reviewIcon from "../assets/track-review.svg";
import reviewActiveIcon from "../assets/track-review-active.svg";

const FONT =
  "Montserrat, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";

const ORANGE = "#FF681F";
const PEACH = "#FFF0E8";
const INK = "#1E1E1E";
const MUTED = "#5C5C5C";

const ITEMS = [
  {
    key: "alignment",
    title: "Role Alignment Reviews",
    description: "Guided check-ins at key stages of the program.",
    icon: alignmentIdleIcon,
    iconActive: alignmentIcon,
  },
  {
    key: "progress",
    title: "Module Progress Checks",
    description: "Short, structured feedback & reviews after each module.",
    icon: progressIcon,
    iconActive: progressActiveIcon,
  },
  {
    key: "review",
    title: "Final Readiness Review",
    description: "A comprehensive evaluation of your assessment.",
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
        <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
          <div
            className="inline-flex items-center justify-center rounded-full border"
            style={{
              fontFamily: FONT,
              fontWeight: 500,
              fontSize: 14,
              lineHeight: "27px",
              color: ORANGE,
              borderColor: ORANGE,
              padding: "4px 24px",
            }}
          >
            Track Your Growth
          </div>

          <p
            className="mt-4 sm:mt-5"
            style={{
              fontFamily: FONT,
              fontWeight: 500,
              fontSize: 24,
              lineHeight: "36px",
              color: ORANGE,
            }}
          >
            Continuous feedback to help you grow into the role with confidence.
          </p>
        </div>

        <div
          className="mx-auto mt-8 flex max-w-[1040px] flex-col items-stretch justify-center gap-4 sm:mt-12 lg:flex-row lg:gap-6"
          onMouseLeave={() => {
            if (!isMobile) setActiveCard("alignment");
          }}
        >
          {ITEMS.map((item) => {
            const active = isMobile ? item.key === "alignment" : activeCard === item.key;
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
                    backgroundColor: active ? PEACH : "#FFFFFF",
                    border: `1px solid ${active ? ORANGE : "rgba(255, 104, 31, 0.45)"}`,
                    borderRadius: 12,
                    padding: 20,
                    gap: 12,
                    transition: "background-color 200ms ease, border-color 200ms ease",
                  }}
                >
                  <img
                    src={active ? item.iconActive : item.icon}
                    alt=""
                    width={56}
                    height={56}
                    className="h-14 w-14"
                  />
                  <div className="flex flex-col gap-1.5">
                    <h3
                      style={{
                        fontFamily: FONT,
                        fontWeight: 600,
                        fontSize: 16,
                        lineHeight: "24px",
                        color: active ? ORANGE : INK,
                        textAlign: "left",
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
                        color: MUTED,
                        textAlign: "left",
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
