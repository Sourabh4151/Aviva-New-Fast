import React, { useEffect, useState } from "react";
import card1 from "../assets/card1gold.svg";
import card1hover from "../assets/card1hover.svg";
import card2 from "../assets/card2gold.svg";
import card2hover from "../assets/card2hover.svg";

const FONT =
  "Source Sans 3, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
const POPPINS = "Source Sans 3, sans-serif";

const ORANGE = "#FF681F";
const PEACH = "#FFF0E8";
const TEXT = "rgba(36, 36, 36, 0.8)";
const TEXT_SOFT = "rgba(237, 17, 100, 1)";
const PINK = "rgba(237, 17, 100, 1)";
const LABEL = "#8A817A";

const metaLabel = (active) => ({
  fontFamily: FONT,
  fontWeight: 600,
  fontSize: 12,
  lineHeight: "21px",
  letterSpacing: 0,
  textTransform: "uppercase",
  textAlign: "justify",
  color: active ? PINK : TEXT_SOFT,
  transition: "color 200ms ease",
});

const metaValue = (active) => ({
  fontFamily: FONT,
  fontWeight: 400,
  fontSize: 14,
  lineHeight: "21px",
  letterSpacing: 0,
  color: active ? "#575757" : TEXT,
  transition: "color 200ms ease",
});

const cardTitle = (active) => ({
  fontFamily: FONT,
  fontWeight: 600,
  fontSize: 18,
  lineHeight: "27px",
  letterSpacing: 0,
  textAlign: "justify",
  color: active ? ORANGE : TEXT,
  transition: "color 200ms ease",
});

const cardBody = (active) => ({
  fontFamily: FONT,
  fontWeight: 400,
  fontSize: 14,
  lineHeight: "20px",
  letterSpacing: 0,
  textAlign: "justify",
  color: active ? "#575757" : TEXT,
  transition: "color 200ms ease",
});

const retentionValue = (active) => ({
  fontFamily: FONT,
  fontWeight: 400,
  fontSize: 16,
  lineHeight: "24px",
  letterSpacing: 0,
  textAlign: "justify",
  color: active ? "#575757" : TEXT,
  transition: "color 200ms ease",
});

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

  const classroomActive = isMobile || activeCard === "classroom";
  const placementActive = isMobile || activeCard === "placement";

  const cardStyle = (active) => ({
    backgroundColor: active ? PEACH : "#FFFFFF",
    border: "none",
    borderRadius: isMobile ? 10 : 12,
    padding: isMobile ? "24px 16px" : 20,
    gap: isMobile ? 10 : 16,
    transition: "background-color 200ms ease",
  });

  return (
    <section
      id="training"
      className="scroll-mt-24 text-[#1E1E1E]"
      style={{ backgroundColor: "rgba(246, 246, 246, 1)" }}
    >
      <div className="mx-auto flex w-full flex-col gap-4 px-section py-section lg:px-[120px] lg:py-[60px]">
        <div className="text-center">
          <div
            className="inline-flex h-[35px] items-center justify-center gap-[10px] rounded-[100px] bg-[rgba(255,104,31,1)] px-[30px] py-1 text-center text-[14px] font-medium leading-[27px] tracking-normal text-white"
            style={{ fontFamily: POPPINS }}
          >
            Training Journey
          </div>

          <p
            className="mx-auto mt-4 w-full max-w-[1040px] text-center text-[24px] font-semibold leading-[31.2px] tracking-normal text-[rgba(35,31,32,1)]"
            style={{ fontFamily: FONT }}
          >
            Structured learning that prepares you for real workplace responsibilities.
          </p>
        </div>

        <div
          className="mx-auto flex w-full max-w-[1040px] flex-col gap-5 lg:flex-row"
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
              <h3 style={cardTitle(classroomActive)}>Classroom Training</h3>
              <p style={{ ...cardBody(classroomActive), marginTop: isMobile ? 10 : 8 }}>
                Build strong role fundamentals through structured, instructor-led sessions focused on practical knowledge and real-world scenarios.
              </p>
            </div>
            <div className={`mt-auto grid grid-cols-2 gap-2 ${isMobile ? "" : "pt-2"}`}>
              <div>
                <div style={metaLabel(classroomActive)}>Duration</div>
                <div style={metaValue(classroomActive)}>One Month</div>
              </div>
              <div>
                <div style={metaLabel(classroomActive)}>Mode</div>
                <div style={metaValue(classroomActive)}>Online</div>
              </div>
            </div>
            <div
              className="h-0 w-full border-b-2 border-solid"
              style={{ borderColor: PINK }}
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
              <h3 style={cardTitle(placementActive)}>Placement</h3>
              <p style={{ ...cardBody(placementActive), marginTop: isMobile ? 10 : 8 }}>
                Apply your learning on the job while handling customers, understanding their needs, recommending suitable financial solutions, and driving business outcomes.
              </p>
            </div>
            <div className={isMobile ? "mt-auto" : "mt-auto pt-2"}>
              <div style={metaLabel(placementActive)}>Retention Bonus</div>
              <div style={retentionValue(placementActive)}>
                ₹35,000 after completion of 1st and 2nd year* on the job.
              </div>
            </div>
          </article>
        </div>

        <p
          className="mx-auto w-full max-w-[1040px]"
          style={{
            fontFamily: FONT,
            fontWeight: 400,
            fontSize: 12,
            lineHeight: isMobile ? "21px" : "18px",
            textAlign: isMobile ? "justify" : "left",
            color: "#575757",
          }}
        >
          * Retention Bonus is subject to final confirmation and applicable terms.
        </p>
      </div>
    </section>
  );
}
