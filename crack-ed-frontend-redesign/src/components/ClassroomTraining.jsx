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
    intro: "Build a strong foundation of:",
    points: [
      "Gold loan industry",
      "Sales & Lending",
      "Customer Engagement",
      "Professional Communication",
    ],
    image: uthaanImg,
  },
  {
    key: "aarohan",
    label: "Aarohan",
    heading: "Phase 2: Product & Process Mastery",
    intro: "Deepen your understanding of:",
    points: [
      "Gold Loan Products & Processes",
      "Customer Needs & Onboarding",
      "Relationship-based Selling",
      "KYC, AML & RBI Compliance",
    ],
    image: aarohanImg,
  },
  {
    key: "shikhar",
    label: "Shikhar",
    heading: "Phase 3: Excel In Sales, Service & Growth",
    intro: "Learn how to perform on the job:",
    points: [
      "Channel & Pipeline Development",
      "Driving Gold Loan Disbursements",
      "Portfolio Quality & Renewal Management",
      "Superior Customer Service & Retention",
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
      style={{
        background:
          "linear-gradient(180deg, rgba(151, 20, 77, 0.1) 0%, rgba(151, 20, 77, 0) 100%), #FAFAFA",
      }}
    >
      <div className="relative z-10 mx-auto px-section py-section lg:px-[120px] lg:pt-[110px] lg:pb-[110px] lg:pr-0">
        {/* Heading block */}
        <div className="max-w-xl">
          <div className="classroom-pill inline-flex items-center justify-center">
            Classroom Training
          </div>

          <p
            className="classroom-subtitle mt-3 sm:mt-4"
            style={{
              fontFamily: "Montserrat, ui-sans-serif, system-ui, sans-serif",
              fontWeight: 500,
              fontSize: 24,
              lineHeight: "31.2px",
              letterSpacing: "0%",
              textAlign: "left",
              color: "#FF681F",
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
                    backgroundColor: isActive ? "#FF681F" : "rgba(255, 226, 209, 1)",
                    border: "2px solid #FF681F",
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
                className={index === 0 ? "" : "mt-6 sm:mt-8 lg:mt-[96px]"}
              >
                <div className="flex flex-col lg:flex-row gap-6 lg:gap-10 items-stretch">
                  <div className="order-2 lg:order-1 flex-1 px-4 sm:px-6 lg:px-0 py-6 lg:py-8 max-w-full lg:max-w-[512px]">
                    <div
                      ref={(el) => {
                        badgeRefs.current[index] = el;
                      }}
                      className="mb-4 inline-flex items-center justify-center"
                      style={{
                        borderRadius: 100,
                        border: "1px solid rgba(255, 166, 117, 1)",
                        backgroundColor: "rgba(255, 226, 209, 1)",
                        padding: "4px 30px",
                        gap: 10,
                        fontFamily: "Poppins, ui-sans-serif, system-ui, sans-serif",
                        fontWeight: 600,
                        fontSize: 14,
                        lineHeight: "27px",
                        letterSpacing: "0%",
                        color: "rgba(255, 104, 31, 1)",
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
                        lineHeight: "27px",
                        letterSpacing: "0%",
                        textAlign: "left",
                        textTransform: "none",
                        color: "#97144D",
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
                        lineHeight: "24px",
                        letterSpacing: "0%",
                        textAlign: "left",
                        color: "#3D3D3D",
                      }}
                    >
                      {module.intro}
                    </p>
                    <ul className="mt-3 flex flex-col gap-2">
                      {module.points.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2"
                          style={{
                            fontFamily: "Montserrat, ui-sans-serif, system-ui, sans-serif",
                            fontWeight: 500,
                            fontSize: 15,
                            lineHeight: "22px",
                            color: "#1E1E1E",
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
                    className="order-1 lg:order-2 classroom-image-mobile overflow-hidden ml-0 lg:ml-auto w-full lg:w-[504px] lg:flex-shrink-0 h-[220px] sm:h-[280px] lg:h-[353px] rounded-none sm:rounded-t-[10px] sm:rounded-b-[10px] lg:rounded-l-[10px] lg:rounded-tr-none lg:rounded-br-none lg:bg-[#E8E8E8]"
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

