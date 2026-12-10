import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import uthaanImg from "../assets/uthaan.png";
import aarohanImg from "../assets/aarohan.png";
import shikharImg from "../assets/shikhar.png";
import tickSvg from "../assets/tick.svg";
import DownloadBrochureModal from "./DownloadBrochureModal";

const MODULES = [
  {
    key: "uthaan",
    label: "Utthan",
    heading: "Building Strong Foundations",
    intro: "Build a strong foundation of:",
    points: [
      "Housing finance industry & responsible lending",
      "Core financial concepts & credit principles",
      "Field insights",
      "Professional Communication",
    ],
    image: uthaanImg,
  },
  {
    key: "aarohan",
    label: "Aarohan",
    heading: "Product & Process Mastery",
    intro: "Deepen your understanding of:",
    points: [
      "Loan application review & documentation",
      "Customer profile & financial assessment",
      "Credit underwriting",
      "Risk Evaluation Processes",
    ],
    image: aarohanImg,
  },
  {
    key: "shikhar",
    label: "Shikhar",
    heading: "Excel In Sales, Service & Growth",
    intro: "Learn how to perform on the job through:",
    points: [
      "Accurate credit risk assessment",
      "Maintaining and protecting portfolio quality",
      "Structured manager benchmarking",
      "Sound Decision-Making",
    ],
    image: shikharImg,
  },
];

export default function ClassroomTraining() {
  const sectionRef = useRef(null);
  const modulesRef = useRef(null);
  const imageRefs = useRef([]);
  const railRef = useRef(null);
  const badgeRefs = useRef([]);
  const [progress, setProgress] = useState(0);
  const [showBrochureModal, setShowBrochureModal] = useState(false);
  const [dotCenters, setDotCenters] = useState(null);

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

  const DOT_SIZE = 16;

  useLayoutEffect(() => {
    const measure = () => {
      const rail = railRef.current;
      if (!rail) return;
      const railTop = rail.getBoundingClientRect().top;
      const centers = MODULES.map((_, index) => {
        const badge = badgeRefs.current[index];
        if (!badge) return null;
        const rect = badge.getBoundingClientRect();
        return rect.top + rect.height / 2 - railTop;
      });
      if (centers.some((center) => center == null)) return;

      setDotCenters((prev) => {
        if (
          prev &&
          prev.length === centers.length &&
          prev.every((value, index) => Math.abs(value - centers[index]) < 0.5)
        ) {
          return prev;
        }
        return centers;
      });
    };

    measure();
    window.addEventListener("resize", measure);
    const observer = new ResizeObserver(measure);
    if (modulesRef.current) observer.observe(modulesRef.current);
    if (railRef.current) observer.observe(railRef.current);

    return () => {
      window.removeEventListener("resize", measure);
      observer.disconnect();
    };
  }, []);

  const progressHeight = `${progress * 100}%`;
  const firstDot = dotCenters?.[0] ?? 0;
  const lastDot = dotCenters?.[dotCenters.length - 1] ?? 0;
  const dotSpan = Math.max(lastDot - firstDot, 1);

  return (
    <section
      id="classroom-training"
      ref={sectionRef}
      className="relative bg-black text-white scroll-mt-24 overflow-hidden"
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
              textAlign: "justify",
              color: "rgba(250, 250, 250, 1)",
            }}
          >
            Three progressive modules guiding you toward professional readiness.
          </p>
        </div>

        {/* Modules with vertical progress marker */}
        <div className="mt-8 sm:mt-12 lg:mt-16 flex flex-col lg:flex-row gap-6 lg:gap-12">
          {/* Vertical progress bar + dots - hidden on mobile */}
          <div
            ref={railRef}
            className="hidden lg:block relative flex-shrink-0"
            style={{ width: 40 }}
          >
            {dotCenters && (
              <div
                className="absolute left-1/2 -translate-x-1/2"
                style={{
                  width: 4,
                  top: firstDot,
                  height: dotSpan,
                }}
              >
                {/* Grey base line */}
                <div
                  className="w-full h-full rounded-full"
                  style={{ backgroundColor: "rgba(250,250,250,0.15)" }}
                />

                {/* Purple progress line */}
                <div
                  className="absolute left-1/2 -translate-x-1/2 top-0 w-full rounded-full"
                  style={{
                    height: progressHeight,
                    backgroundColor: "rgba(58, 45, 125, 1)",
                  }}
                />

                {/* Dots aligned to each module badge */}
                {dotCenters.map((center, index) => {
                  const threshold = (center - firstDot) / dotSpan;
                  const isActive = progress >= threshold;
                  return (
                    <div
                      key={MODULES[index].key}
                      className="absolute left-1/2 -translate-x-1/2"
                      style={{
                        width: DOT_SIZE,
                        height: DOT_SIZE,
                        borderRadius: "999px",
                        top: center - firstDot - DOT_SIZE / 2,
                        backgroundColor: isActive
                          ? "rgba(58, 45, 125, 1)"
                          : "rgba(63, 63, 63, 1)",
                      }}
                    />
                  );
                })}
              </div>
            )}
          </div>

          {/* Module rows */}
          <div className="flex-1 flex flex-col gap-0 min-w-0" ref={modulesRef}>
            {MODULES.map((module, index) => (
              <div
                key={module.key}
                className={index === 0 ? "" : "mt-12 sm:mt-16 lg:mt-[192px]"}
              >
                <div className="flex flex-col lg:flex-row gap-6 lg:gap-10 items-stretch">
                  <div className="order-2 lg:order-1 flex-1 rounded-[10px] bg-black/20 px-4 sm:px-6 lg:px-8 py-6 lg:py-8 max-w-full lg:max-w-[512px]">
                    <div
                      ref={(el) => {
                        badgeRefs.current[index] = el;
                      }}
                      className="inline-flex items-center justify-center mb-4 text-sm font-medium tracking-normal"
                      style={{
                        borderRadius: 100,
                        border: "1px solid rgba(58, 45, 125, 1)",
                        backgroundColor: "rgba(58, 45, 125, 1)",
                        paddingTop: 4,
                        paddingBottom: 4,
                        paddingLeft: 30,
                        paddingRight: 30,
                        fontFamily:
                          "Montserrat, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
                        fontWeight: 500,
                        fontSize: 14,
                        lineHeight: "27px",
                        letterSpacing: "0%",
                        color: "rgba(250, 250, 250, 1)",
                        textAlign: "center",
                      }}
                    >
                      {module.label}
                    </div>

                    <h3
                      className="classroom-module-heading"
                      style={{
                        fontFamily: "Montserrat, ui-sans-serif, system-ui, sans-serif",
                        fontWeight: 500,
                        fontSize: 18,
                        lineHeight: "27px",
                        letterSpacing: "0%",
                        textAlign: "justify",
                        textTransform: "capitalize",
                        color: "rgba(250, 250, 250, 1)",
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
                        color: "rgba(250, 250, 250, 0.8)",
                      }}
                    >
                      {module.intro}
                    </p>
                    <ul className="mt-3 flex flex-col gap-2.5">
                      {module.points.map((point) => (
                        <li key={point} className="flex items-start gap-2.5">
                          <img
                            src={tickSvg}
                            alt=""
                            aria-hidden="true"
                            className="mt-0.5 h-5 w-5 shrink-0"
                          />
                          <span
                            style={{
                              fontFamily: "Montserrat, ui-sans-serif, system-ui, sans-serif",
                              fontWeight: 400,
                              fontSize: 16,
                              lineHeight: "24px",
                              letterSpacing: "0%",
                              color: "rgba(250, 250, 250, 0.8)",
                            }}
                          >
                            {point}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div
                    className="order-1 lg:order-2 classroom-image-mobile overflow-hidden ml-0 lg:ml-auto w-full lg:w-[504px] lg:flex-shrink-0 h-[220px] sm:h-[280px] lg:h-[353px] rounded-none sm:rounded-t-[10px] sm:rounded-b-[10px] lg:rounded-l-[10px] lg:rounded-tr-none lg:rounded-br-none lg:bg-black/20"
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
                      onClick={() => setShowBrochureModal(true)}
                      className="inline-flex items-center justify-center rounded-[10px] py-4 px-4 sm:px-6 bg-white text-[#1e1e1e] font-semibold text-sm border-0 cursor-pointer shadow-lg hover:bg-[#d2d2d2] transition-colors"
                      style={{
                        fontFamily:
                          "Montserrat, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
                      }}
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

