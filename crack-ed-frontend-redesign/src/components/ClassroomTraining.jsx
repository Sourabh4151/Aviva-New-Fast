import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import uthaanImg from "../assets/uthaan.png";
import aarohanImg from "../assets/aarohan.png";
import shikharImg from "../assets/shikhar.png";
import DownloadBrochureModal from "./DownloadBrochureModal";

const MODULES = [
  {
    key: "uthaan",
    label: "Utthan",
    heading: "Phase 1: Foundational Excellence",
    intro: "Build a strong foundation for your career:",
    points: [
      "Enhance workplace skills, communication, discipline, and professionalism.",
      "Learn gold loan basics, rural customer needs, and lending fundamentals.",
      "Boost confidence in customer interactions and field banking.",
    ],
    image: uthaanImg,
  },
  {
    key: "aarohan",
    label: "Aarohan",
    heading: "Phase 2: Product & Process Mastery",
    intro: "Deepen your understanding of:",
    points: [
      "Gold loans: products, eligibility, documents, and lending steps.",
      "Customer engagement, relationship management, and responsible lending.",
      "Learn customer verification, loan disbursement, and repayment.",
    ],
    image: aarohanImg,
  },
  {
    key: "shikhar",
    label: "Shikhar",
    heading: "Phase 3: Excel In Sales, Service & Growth",
    intro: "Learn how to perform on the job:",
    points: [
      "Apply learning in real field scenarios and customer interactions.",
      "Practice sourcing customers, forming groups, processing loans, and following up on repayments.",
      "Enhance territory management, target achievement, and customer relations.",
    ],
    image: shikharImg,
  },
];

export default function ClassroomTraining() {
  const sectionRef = useRef(null);
  const modulesRef = useRef(null);
  const timelineRef = useRef(null);
  const badgeRefs = useRef([]);
  const imageRefs = useRef([]);
  const [progress, setProgress] = useState(0);
  const [dotCenters, setDotCenters] = useState([]);
  const [showBrochureModal, setShowBrochureModal] = useState(false);

  useLayoutEffect(() => {
    if (typeof window === "undefined") return;

    gsap.registerPlugin(ScrollTrigger);

    const modules = modulesRef.current;
    if (!modules) return;

    // Pixel offset from the top of the modules container so that the
    // scroll progress starts closer to "Building Strong Foundations".
    const START_OFFSET_PX = 100;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: modules,
        // "top+=OFFSET center" waits until the trigger has moved further
        // before starting the animation.
        start: `top+=${START_OFFSET_PX} center`,
        end: "bottom bottom",
        onUpdate: (self) => {
          setProgress(self.progress);
        },
      });
    });

    return () => {
      ctx.revert();
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, []);

  // Image zoom-in when roughly 60% of the image is in view.
  useLayoutEffect(() => {
    if (typeof window === "undefined") return;

    gsap.registerPlugin(ScrollTrigger);

    const images = imageRefs.current;
    if (!images || images.length === 0) return;

    const ctx = gsap.context(() => {
      images.forEach((img) => {
        if (!img) return;

        gsap.fromTo(
          img,
          { scale: 1 },
          {
            scale: 1.5,
            transformOrigin: "center center",
            ease: "power2.out",
            scrollTrigger: {
              trigger: img,
              // Approximate "60% visible": start zoom as image enters,
              // reach full zoom when most of it is in the viewport.
              start: "top 80%",
              end: "bottom 40%",
              scrub: true,
            },
          }
        );
      });
    });

    return () => {
      ctx.revert();
    };
  }, []);

  useLayoutEffect(() => {
    const measure = () => {
      const timeline = timelineRef.current;
      if (!timeline || timeline.getBoundingClientRect().height === 0) return;

      const timelineTop = timeline.getBoundingClientRect().top;
      const centers = MODULES.map((_, index) => {
        const badge = badgeRefs.current[index];
        if (!badge) return null;
        const rect = badge.getBoundingClientRect();
        return rect.top + rect.height / 2 - timelineTop;
      });

      if (centers.some((center) => center == null)) return;

      setDotCenters((prev) => {
        if (
          prev.length === centers.length &&
          prev.every((value, index) => Math.abs(value - centers[index]) < 0.5)
        ) {
          return prev;
        }
        return centers;
      });
    };

    measure();
    const observer = new ResizeObserver(measure);
    if (modulesRef.current) observer.observe(modulesRef.current);
    window.addEventListener("resize", measure);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  const firstDot = dotCenters[0] ?? 0;
  const lastDot = dotCenters[dotCenters.length - 1] ?? firstDot;
  const lineSpan = Math.max(lastDot - firstDot, 1);

  return (
    <section
      id="classroom-training"
      ref={sectionRef}
      className="relative text-[#1E1E1E] scroll-mt-24 overflow-hidden"
      style={{ backgroundColor: "rgba(255, 240, 232, 1)" }}
    >
      <div className="relative z-10 mx-auto px-section py-section lg:pb-[60px] lg:pl-[100px] lg:pr-[80px] lg:pt-[60px]">
        {/* Heading block */}
        <div>
          <div
            className="classroom-pill inline-flex h-[35px] items-center justify-center gap-[10px] rounded-[100px] bg-[rgba(255,104,31,1)] px-[30px] py-1 text-center text-[14px] font-medium leading-[27px] tracking-normal text-white"
            style={{ fontFamily: "Poppins, sans-serif" }}
          >
            Classroom Training
          </div>

          <p
            className="classroom-subtitle mt-3 w-full sm:mt-4"
            style={{
              fontFamily: "Montserrat, ui-sans-serif, system-ui, sans-serif",
              fontWeight: 600,
              fontSize: 24,
              lineHeight: "31.2px",
              letterSpacing: 0,
              textAlign: "left",
              color: "rgba(35, 31, 32, 1)",
            }}
          >
            Three progressive modules guiding you towards professional readiness.
          </p>
        </div>

        {/* Modules with vertical progress marker */}
        <div className="mt-8 sm:mt-12 lg:mt-16 flex flex-col lg:flex-row gap-6 lg:gap-12">
          {/* Vertical progress bar + dots - hidden on mobile */}
          <div
            ref={timelineRef}
            className="hidden lg:block relative flex-shrink-0"
            style={{ width: 40 }}
          >
            {dotCenters.length > 0 && (
              <div
                className="absolute left-1/2 -translate-x-1/2"
                style={{
                  width: 2,
                  top: firstDot,
                  height: lineSpan,
                }}
              >
                <div
                  className="h-full w-full"
                  style={{
                    backgroundImage:
                      "repeating-linear-gradient(to bottom, rgba(151, 20, 77, 0.35) 0 4px, transparent 4px 8px)",
                  }}
                />
                <div
                  className="absolute left-0 top-0 w-full"
                  style={{
                    height: `${progress * 100}%`,
                    backgroundColor: "rgba(151, 20, 77, 0.7)",
                  }}
                />
              </div>
            )}

            {dotCenters.map((center, index) => {
              const threshold = (center - firstDot) / lineSpan;
              const isActive = progress >= threshold - 0.001;
              return (
                <div
                  key={MODULES[index].key}
                  className="absolute left-1/2 -translate-x-1/2 rounded-full"
                  style={{
                    width: 16,
                    height: 16,
                    top: center - 8,
                    boxSizing: "border-box",
                    backgroundColor: isActive
                      ? "rgba(151, 20, 77, 1)"
                      : "rgba(255, 240, 232, 1)",
                    border: "1px solid rgba(151, 20, 77, 1)",
                  }}
                />
              );
            })}
          </div>

          {/* Module rows */}
          <div className="flex-1 flex flex-col gap-0 min-w-0" ref={modulesRef}>
            {MODULES.map((module, index) => (
              <div
                key={module.key}
                className={index === 0 ? "" : "mt-6 sm:mt-8 lg:mt-[60px]"}
              >
                <div className="flex flex-col lg:flex-row gap-6 lg:gap-10 items-stretch">
                  <div className="order-2 lg:order-1 w-full px-4 py-6 sm:px-6 lg:w-[467px] lg:max-w-[467px] lg:flex-none lg:px-0 lg:py-8">
                    <div
                      ref={(el) => {
                        badgeRefs.current[index] = el;
                      }}
                      className="mb-4 inline-flex items-center justify-center"
                      style={{
                        borderRadius: 100,
                        backgroundColor: "rgba(151, 20, 77, 1)",
                        padding: "4px 16px",
                        fontFamily: "Poppins, ui-sans-serif, system-ui, sans-serif",
                        fontWeight: 600,
                        fontSize: 14,
                        lineHeight: "27px",
                        letterSpacing: 0,
                        color: "rgba(255, 255, 255, 0.8)",
                        textAlign: "center",
                        textTransform: "capitalize",
                      }}
                    >
                      {module.label}
                    </div>

                    <h3
                      className="classroom-module-heading"
                      style={{
                        fontFamily: "Montserrat, ui-sans-serif, system-ui, sans-serif",
                        fontWeight: 600,
                        fontSize: 18,
                        lineHeight: "100%",
                        letterSpacing: 0,
                        textAlign: "justify",
                        textTransform: "none",
                        color: "rgba(255, 104, 31, 1)",
                      }}
                    >
                      {module.heading}
                    </h3>

                    <p
                      className="classroom-module-body mt-3"
                      style={{
                        fontFamily: "Montserrat, ui-sans-serif, system-ui, sans-serif",
                        fontWeight: 400,
                        fontSize: 16,
                        lineHeight: "100%",
                        letterSpacing: 0,
                        textAlign: "justify",
                        color: "rgba(35, 31, 32, 0.8)",
                      }}
                    >
                      {module.intro}
                    </p>
                    <ul className="mt-3 flex flex-col gap-2">
                      {module.points.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-[10px]"
                          style={{
                            fontFamily: "Poppins, ui-sans-serif, system-ui, sans-serif",
                            fontWeight: 400,
                            fontSize: 14,
                            lineHeight: "100%",
                            letterSpacing: 0,
                            color: "rgba(35, 31, 32, 0.8)",
                          }}
                        >
                          <span
                            className="mt-0.5 inline-flex h-[18px] w-[18px] flex-shrink-0 items-center justify-center rounded-full"
                            style={{ backgroundColor: "#FF681F" }}
                            aria-hidden="true"
                          >
                            <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                              <path d="M1 4.1L3.4 6.5L9 1" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                          </span>
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div
                    className="order-1 lg:order-2 classroom-image-mobile overflow-hidden ml-0 lg:ml-auto w-full lg:w-[504px] lg:flex-shrink-0 h-[220px] sm:h-[280px] lg:h-[353px] rounded-none sm:rounded-[10px] lg:rounded-[10px] lg:bg-[#E8E8E8]"
                  >
                    <img
                      ref={(el) => {
                        imageRefs.current[index] = el;
                      }}
                      src={module.image}
                      alt={module.heading}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                {index === MODULES.length - 1 && (
                  <div className="mt-6 sm:mt-8 flex justify-center sm:justify-start">
                    <button
                      type="button"
                      className="download-brochure-btn"
                      disabled
                      aria-disabled="true"
                    >
                      Download Brochure
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
      <DownloadBrochureModal
        isOpen={showBrochureModal}
        onClose={() => setShowBrochureModal(false)}
      />
    </section>
  );
}

