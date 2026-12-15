import React, { useEffect, useState } from "react";
import card1 from "../assets/card1.svg";
import card1hover from "../assets/card1hover.svg";
import card2 from "../assets/card2.svg";
import card2hover from "../assets/card2hover.svg";

const FONT =
  "Montserrat, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";

const ORANGE = "#FF681F";
const PEACH = "#FFF0E8";
const INK = "#1E1E1E";
const MUTED = "#5C5C5C";
const LABEL = "#8A817A";

const metaLabel = {
  fontFamily: FONT,
  fontWeight: 600,
  fontSize: 12,
  lineHeight: "18px",
  letterSpacing: "0.04em",
  textTransform: "uppercase",
  color: LABEL,
};

const metaValue = {
  fontFamily: FONT,
  fontWeight: 500,
  fontSize: 14,
  lineHeight: "22px",
  color: MUTED,
};

export default function TrainingJourney() {
  const [activeCard, setActiveCard] = useState("classroom");
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkIsMobile = () => {
      if (typeof window !== "undefined") {
        setIsMobile(window.innerWidth < 640);
      }
    };

    checkIsMobile();
    window.addEventListener("resize", checkIsMobile);
    return () => window.removeEventListener("resize", checkIsMobile);
  }, []);

  const classroomActive = !isMobile && activeCard === "classroom";
  const placementActive = !isMobile && activeCard === "placement";

  const cardStyle = (active) => ({
    backgroundColor: active ? PEACH : "#FFFFFF",
    border: `1px solid ${active ? ORANGE : "rgba(255, 104, 31, 0.35)"}`,
    padding: 24,
    gap: 16,
    transition: "background-color 200ms ease, border-color 200ms ease",
  });

  return (
    <section id="training" className="bg-[#FAFAFA] text-[#1E1E1E] scroll-mt-24">
      <div className="mx-auto px-section py-section lg:px-[120px] lg:pt-[60px] lg:pb-[60px]">
        <div className="text-center">
          <div
            className="inline-flex items-center justify-center rounded-full border border-[rgba(255,104,31,1)] px-4 py-1 sm:px-[30px]"
            style={{
              fontFamily: FONT,
              fontWeight: 500,
              fontSize: 14,
              lineHeight: "27px",
              color: ORANGE,
            }}
          >
            Training Journey
          </div>

          <p
            className="mx-auto mt-4 max-w-[1040px] text-center"
            style={{
              fontFamily: FONT,
              fontWeight: 500,
              fontSize: 24,
              lineHeight: "31.2px",
              color: ORANGE,
            }}
          >
            Structured learning that prepares you for real workplace responsibilities.
          </p>
        </div>

        <div
          className="mx-auto mt-6 flex max-w-[1040px] flex-col gap-4 lg:flex-row"
          onMouseLeave={!isMobile ? () => setActiveCard("classroom") : undefined}
        >
          <article
            className="flex min-w-0 flex-1 flex-col rounded-[12px]"
            style={cardStyle(classroomActive)}
            onMouseEnter={!isMobile ? () => setActiveCard("classroom") : undefined}
          >
            <img
              src={classroomActive ? card1hover : card1}
              alt=""
              className="h-14 w-14"
              aria-hidden="true"
            />
            <div>
              <h3
                style={{
                  fontFamily: FONT,
                  fontWeight: 600,
                  fontSize: 18,
                  lineHeight: "27px",
                  color: classroomActive ? ORANGE : INK,
                  transition: "color 200ms ease",
                }}
              >
                Classroom Training
              </h3>
              <p
                className="mt-2"
                style={{
                  fontFamily: FONT,
                  fontWeight: 400,
                  fontSize: 14,
                  lineHeight: "22px",
                  color: MUTED,
                }}
              >
                21 days of structured online training to build gold loan product knowledge, sales skills and industry readiness.
              </p>
            </div>
            <div className="mt-auto flex gap-16 pt-2">
              <div>
                <div style={metaLabel}>Duration</div>
                <div style={metaValue}>21 Days</div>
              </div>
              <div>
                <div style={metaLabel}>Mode</div>
                <div style={metaValue}>Online</div>
              </div>
            </div>
            <div
              className="h-[2px] w-full"
              style={{
                backgroundColor: classroomActive ? ORANGE : "rgba(255, 104, 31, 0.25)",
                transition: "background-color 200ms ease",
              }}
            />
          </article>

          <article
            className="flex min-w-0 flex-1 flex-col rounded-[12px]"
            style={cardStyle(placementActive)}
            onMouseEnter={!isMobile ? () => setActiveCard("placement") : undefined}
          >
            <img
              src={placementActive ? card2hover : card2}
              alt=""
              className="h-14 w-14"
              aria-hidden="true"
            />
            <div>
              <h3
                style={{
                  fontFamily: FONT,
                  fontWeight: 600,
                  fontSize: 18,
                  lineHeight: "27px",
                  color: placementActive ? ORANGE : INK,
                  transition: "color 200ms ease",
                }}
              >
                Placement
              </h3>
              <p
                className="mt-2"
                style={{
                  fontFamily: FONT,
                  fontWeight: 400,
                  fontSize: 14,
                  lineHeight: "22px",
                  color: MUTED,
                }}
              >
                Complete the training and transition into SM role, applying your learning to real-world sales operations.
              </p>
            </div>
            <div className="mt-auto grid grid-cols-[auto_1fr] gap-x-8 gap-y-2 pt-2">
              <div style={metaLabel}>Retention Bonus</div>
              <div style={metaLabel}>Duration</div>
              <div style={metaValue}>₹35,000</div>
              <div style={metaValue}>After completion of 1 year</div>
              <div style={metaValue}>₹35,000</div>
              <div style={metaValue}>After completion of 2 years</div>
            </div>
            <div
              className="h-[2px] w-full"
              style={{
                backgroundColor: placementActive ? ORANGE : "rgba(255, 104, 31, 0.25)",
                transition: "background-color 200ms ease",
              }}
            />
          </article>
        </div>

        <p
          className="mx-auto mt-4 max-w-[1040px]"
          style={{
            fontFamily: FONT,
            fontWeight: 400,
            fontSize: 12,
            lineHeight: "18px",
            color: LABEL,
          }}
        >
          * Retention Bonus is subject to final confirmation and applicable terms.
        </p>
      </div>
    </section>
  );
}
