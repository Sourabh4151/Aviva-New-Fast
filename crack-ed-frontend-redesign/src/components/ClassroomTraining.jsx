import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import uthaanImg from "../assets/uthaan.png";
import aarohanImg from "../assets/aarohan.png";
import shikharImg from "../assets/shikhar.png";
import DownloadBrochureModal from "./DownloadBrochureModal";
import { ADMISSIONS_CLOSED } from "../config/admissions";

const MODULES = [
  {
    key: "uthaan",
    label: "Utthan",
    heading: "Building Strong Foundations",
    description:
      "This phase helps you shift from a student mindset to a corporate one, building confidence, communication skills, and workplace readiness. Along with understanding the basics of banking, you develop the clarity, discipline, and executive presence required to step into a managerial role with confidence.",
    image: uthaanImg,
  },
  {
    key: "aarohan",
    label: "Aarohan",
    heading: "Product Mastery",
    description:
      "You gain in-depth exposure to financial products, customer segments, and market dynamics, learning not just what to sell, but why customers buy. This phase sharpens your commercial thinking and prepares you to engage customers with authority and credibility.",
    image: aarohanImg,
  },
  {
    key: "shikhar",
    label: "Shikhar",
    heading: "Excel in Sales, Service & Growth",
    description:
      "Through practical simulations, real-life scenarios, and intensive sales training, you build the confidence to handle objections, close conversations, and deliver results. By the end of this phase, you’re not just trained, you’re ready to perform in a high-growth, target-driven banking environment.",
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
            scale: 1.2,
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

  // Place rail dots on the vertical center of each module badge so the
  // connector stays aligned after the 40px module gap.
  useLayoutEffect(() => {
    if (typeof window === "undefined") return;

    const measure = () => {
      const rail = railRef.current;
      if (!rail) return;

      const railRect = rail.getBoundingClientRect();
      if (railRect.height === 0) return;

      const centers = MODULES.map((_, index) => {
        const badge = badgeRefs.current[index];
        if (!badge) return null;
        const badgeRect = badge.getBoundingClientRect();
        return badgeRect.top + badgeRect.height / 2 - railRect.top;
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

    const observed = [railRef.current, modulesRef.current].filter(Boolean);
    const observer =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(() => measure())
        : null;
    observed.forEach((node) => observer?.observe(node));
    window.addEventListener("resize", measure);

    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  const firstDot = dotCenters[0] ?? 0;
  const lastDot = dotCenters[dotCenters.length - 1] ?? firstDot;
  const lineSpan = Math.max(lastDot - firstDot, 0);
  const progressHeight = `${progress * 100}%`;

  return (
    <section
      id="classroom-training"
      ref={sectionRef}
      className="relative bg-black text-white scroll-mt-24 overflow-hidden"
    >
      {/* Blurred yellow background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-80px] top-1/2 -translate-y-1/2"
        style={{
          width: 420,
          height: 420,
          borderRadius: "999px",
          backgroundColor: "rgba(255, 217, 0, 0.05)",
          filter: "blur(100px)",
        }}
      />

      <div className="relative z-10 mx-auto px-section py-section lg:px-[120px] lg:pt-[110px] lg:pb-[110px] lg:pr-0">
        {/* Heading block */}
        <div className="max-w-xl">
          <div className="classroom-pill inline-flex items-center justify-center">
            Classroom Training
          </div>

          <p className="classroom-subtitle mt-3 sm:mt-4">
            Three progressive modules guiding you toward professional readiness.
          </p>
        </div>

        {/* Modules with vertical progress marker */}
        <div className="mt-8 sm:mt-12 lg:mt-16 flex flex-col lg:flex-row gap-6 lg:gap-12">
          {/* Vertical progress bar + dots - hidden on mobile */}
          <div
            ref={railRef}
            className="hidden lg:block relative flex-shrink-0 self-stretch"
            style={{ width: 40 }}
          >
            {dotCenters.length > 1 && (
              <div
                className="absolute left-1/2 -translate-x-1/2"
                style={{
                  width: 4,
                  top: firstDot,
                  height: lineSpan,
                }}
              >
                {/* Grey base line */}
                <div
                  className="w-full h-full rounded-full"
                  style={{ backgroundColor: "rgba(250,250,250,0.15)" }}
                />

                {/* Progress line */}
                <div
                  className="absolute left-1/2 -translate-x-1/2 top-0 w-full rounded-full"
                  style={{
                    height: progressHeight,
                    backgroundColor: "rgba(0, 72, 128, 1)",
                  }}
                />

                {/* Dots for each module, centered on that module's badge */}
                {dotCenters.map((center, index) => {
                  const threshold = lineSpan === 0 ? 0 : (center - firstDot) / lineSpan;
                  const isActive = progress >= threshold;
                  return (
                    <div
                      key={MODULES[index].key}
                      className="absolute left-1/2 -translate-x-1/2"
                      style={{
                        width: 16,
                        height: 16,
                        borderRadius: "999px",
                        top: center - firstDot - 8,
                        backgroundColor: isActive
                          ? "rgba(0, 72, 128, 1)"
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
                className={index === 0 ? "" : "mt-[40px]"}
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
                        border: "1px solid rgba(0, 72, 128, 1)",
                        backgroundColor: "rgba(0, 72, 128, 1)",
                        paddingTop: 4,
                        paddingBottom: 4,
                        paddingLeft: 30,
                        paddingRight: 30,
                        fontFamily:
                          "Lato, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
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
                        fontFamily: "Lato, ui-sans-serif, system-ui, sans-serif",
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
                        fontFamily: "Lato, ui-sans-serif, system-ui, sans-serif",
                        fontWeight: 400,
                        fontSize: 16,
                        lineHeight: "24px",
                        letterSpacing: "0%",
                        textAlign: "justify",
                        color: "rgba(250, 250, 250, 0.8)",
                      }}
                    >
                      {module.description}
                    </p>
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

                {/* Download brochure CTA only for the last module (Shikhar),
                    placed below the entire row so it sits visually under the image end */}
                {index === MODULES.length - 1 && (
                  <div className="mt-6 sm:mt-8 flex justify-center sm:justify-start">
                    <button
                      type="button"
                      onClick={() => !ADMISSIONS_CLOSED && setShowBrochureModal(true)}
                      disabled={ADMISSIONS_CLOSED}
                      aria-disabled={ADMISSIONS_CLOSED}
                      className={`inline-flex items-center justify-center rounded-[10px] py-4 px-4 sm:px-6 bg-white text-[#1e1e1e] font-semibold text-sm border-0 ${ADMISSIONS_CLOSED ? "cursor-not-allowed opacity-50" : "cursor-pointer shadow-lg hover:bg-[#d2d2d2] transition-colors"}`}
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

