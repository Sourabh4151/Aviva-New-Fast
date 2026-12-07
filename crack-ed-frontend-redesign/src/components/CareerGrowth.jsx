import React, { useCallback, useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ladder from "../assets/figma/career-ladder.svg";
import walkIcon from "../assets/figma/walk.svg";
import njtIcon from "../assets/figma/icon-njt.svg";
import roleIcon from "../assets/figma/icon-role.svg";
import ctcIcon from "../assets/figma/icon-ctc.svg";

const STAGES = [
  { title: "Assistant Manager", left: 35, top: 410 },
  { title: "Deputy Manager", left: 97, top: 316 },
  { title: "Manager", left: 155, top: 208 },
  { title: "Senior Manager", left: 211, top: 112 },
];

const ROLE_LINES = [
  { left: 19.5, top: 424 },
  { left: 77.1, top: 331 },
  { left: 136.6, top: 222 },
  { left: 192.8, top: 126 },
];

// Midway along each step, on the pill side of the rail.
// Right perpendicular of the upward rail is about (0.86, 0.5). ~20px leaves
// half the previous open space between the rungs and the words.
const YEAR_OFFSET = { x: 13, y: 10 };
const YEAR_LABELS = ROLE_LINES.slice(0, -1).map((start, index) => {
  const end = ROLE_LINES[index + 1];
  return {
    left: (start.left + end.left) / 2 + YEAR_OFFSET.x,
    top: (start.top + end.top) / 2 + YEAR_OFFSET.y,
  };
});

// Walker stands just left of the rail at each role.
const WALKER = ROLE_LINES.map((point) => ({
  left: point.left - 34,
  top: point.top - 52,
}));

const STEP_DELAY_MS = 1000;
const INITIAL_DELAY_MS = 500;
const MOBILE_STAGE_GAP_PX = 36;

function useDotPoints(containerRef, dotRefs, stageCount) {
  const [box, setBox] = useState({ width: 0, height: 0, points: [] });

  const measure = useCallback(() => {
    const root = containerRef.current;
    if (!root || root.getClientRects().length === 0) return;

    const rootRect = root.getBoundingClientRect();
    const points = [];
    for (let index = 0; index < stageCount; index += 1) {
      const dot = dotRefs.current[index];
      if (!dot) return;
      const rect = dot.getBoundingClientRect();
      points.push({
        x: rect.left + rect.width / 2 - rootRect.left,
        y: rect.top + rect.height / 2 - rootRect.top,
      });
    }

    const width = Math.round(root.offsetWidth);
    const height = Math.round(root.offsetHeight);
    setBox((prev) => {
      const sameSize = prev.width === width && prev.height === height;
      const samePoints =
        prev.points.length === points.length &&
        prev.points.every(
          (point, index) =>
            Math.abs(point.x - points[index].x) < 0.5 && Math.abs(point.y - points[index].y) < 0.5
        );
      return sameSize && samePoints ? prev : { width, height, points };
    });
  }, [containerRef, dotRefs, stageCount]);

  useLayoutEffect(() => {
    measure();
    const root = containerRef.current;
    const observer = new ResizeObserver(measure);
    if (root) observer.observe(root);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [measure]);

  return box;
}

const POINTS = [
  { icon: njtIcon, iconClass: "h-[16px] w-[30px]", text: "Build job-ready skills through NJT & OJT" },
  { icon: roleIcon, iconClass: "h-8 w-8", text: "Start your career as an Assistant Manager in Axis Bank" },
  { icon: ctcIcon, iconClass: "h-[33px] w-[30px]", text: "Earn a CTC of minimum ₹3,35,874" },
];

export default function CareerGrowth() {
  const sectionRef = useRef(null);
  const mobileRef = useRef(null);
  const desktopRef = useRef(null);
  const mobileDots = useRef([]);
  const timeoutsRef = useRef([]);
  const climbStartedRef = useRef(false);
  const [step, setStep] = useState(0);
  const walker = WALKER[Math.max(0, Math.min(step, WALKER.length - 1))];
  const mobileBox = useDotPoints(mobileRef, mobileDots, STAGES.length);
  const mobilePoint = mobileBox.points[Math.max(0, Math.min(step, STAGES.length - 1))];

  const clearClimb = useCallback(() => {
    timeoutsRef.current.forEach((id) => clearTimeout(id));
    timeoutsRef.current = [];
  }, []);

  const startClimb = useCallback(() => {
    if (climbStartedRef.current) return;
    climbStartedRef.current = true;
    clearClimb();
    const reduceMotion =
      typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      setStep(WALKER.length - 1);
      return;
    }

    setStep(0);
    WALKER.forEach((_, index) => {
      if (index === 0) return;
      const timeoutId = setTimeout(() => setStep(index), INITIAL_DELAY_MS + (index - 1) * STEP_DELAY_MS);
      timeoutsRef.current.push(timeoutId);
    });
  }, [clearClimb]);

  useLayoutEffect(() => {
    if (typeof window === "undefined") return;

    gsap.registerPlugin(ScrollTrigger);

    if (!sectionRef.current) return;

    const scrollProxy = {
      scrollTop(value) {
        if (arguments.length) document.body.scrollTop = value;
        return document.body.scrollTop;
      },
      getBoundingClientRect() {
        return { top: 0, left: 0, width: window.innerWidth, height: window.innerHeight };
      },
    };
    [document.documentElement, document.body, document.scrollingElement].forEach((el) => {
      if (el) ScrollTrigger.scrollerProxy(el, scrollProxy);
    });
    const onBodyScroll = () => ScrollTrigger.update();
    document.body.addEventListener("scroll", onBodyScroll, { passive: true });

    const desktopQuery = window.matchMedia("(min-width: 1024px)");
    let trigger;
    const bindTrigger = () => {
      trigger?.kill();
      const isDesktop = desktopQuery.matches;
      const target = isDesktop ? desktopRef.current : mobileRef.current;
      if (!target) return;
      trigger = ScrollTrigger.create({
        trigger: target,
        start: isDesktop ? "top 75%" : "top 80%",
        once: true,
        onEnter: startClimb,
      });
    };
    bindTrigger();
    desktopQuery.addEventListener("change", bindTrigger);

    return () => {
      desktopQuery.removeEventListener("change", bindTrigger);
      document.body.removeEventListener("scroll", onBodyScroll);
      trigger?.kill();
      clearClimb();
    };
  }, [startClimb, clearClimb]);

  return (
    <section id="career-growth" ref={sectionRef} className="scroll-mt-28 bg-[#fafafa]">
      <div className="mx-auto flex max-w-[1280px] items-center justify-center px-4 py-10 sm:px-6 lg:h-[673px] lg:px-[120px] lg:py-12">
        <div className="flex w-full max-w-[955px] flex-col items-center gap-8 rounded-[24px] bg-[#97144d] px-4 py-8 sm:rounded-[40px] sm:px-6 sm:py-10 lg:h-[495px] lg:flex-row lg:gap-10 lg:px-[60px] lg:py-0">
          <div className="flex w-full max-w-[419px] flex-col gap-6 lg:gap-10">
            <div className="flex flex-col gap-3 lg:gap-4">
              <div className="inline-flex w-fit items-center justify-center rounded-full border border-[#fafafa] px-4 py-1 text-[14px] font-medium capitalize leading-[27px] text-[#fafafa] sm:px-[30px]">
                Career Growth
              </div>
              <h2 className="text-[20px] font-medium leading-[28px] text-[#fafafa] sm:text-[24px] sm:leading-[31.2px]">
                From a Virtual Desk to your lasting career in Banking.
              </h2>
            </div>
            <ul className="flex flex-col gap-3 lg:gap-4">
              {POINTS.map((point) => (
                <li key={point.text} className="flex items-center gap-3 lg:gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#fafafa] lg:h-14 lg:w-14">
                    <img src={point.icon} alt="" className={`${point.iconClass} origin-center scale-75 lg:scale-100`} />
                  </span>
                  <p className="text-[16px] font-medium leading-6 text-[rgba(250,250,250,0.9)] lg:text-[18px] lg:leading-[27px]">
                    {point.text}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <div
            ref={mobileRef}
            className="relative w-full pl-10 lg:hidden"
          >
            {mobileBox.points.length === STAGES.length && (
              <svg
                className="pointer-events-none absolute left-0 top-0 z-[1]"
                width={mobileBox.width}
                height={mobileBox.height}
                viewBox={`0 0 ${mobileBox.width} ${mobileBox.height}`}
                aria-hidden="true"
              >
                <polyline
                  points={mobileBox.points.map((point) => `${point.x},${point.y}`).join(" ")}
                  fill="none"
                  stroke="#fafafa"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            )}
            {mobilePoint && (
              <img
                src={walkIcon}
                alt=""
                className="pointer-events-none absolute z-20 h-10 w-[42px] transition-[left,top] duration-[600ms] ease-in"
                style={{ left: mobilePoint.x - 30, top: mobilePoint.y - 36 }}
              />
            )}
            <ul className="relative z-10 flex flex-col">
              {[...STAGES].reverse().map((stage, visualIndex) => {
                const index = STAGES.length - 1 - visualIndex;
                return (
                  <li key={stage.title}>
                    <div className="flex items-center gap-3">
                      <span
                        ref={(el) => {
                          mobileDots.current[index] = el;
                        }}
                        className="h-3 w-3 shrink-0 rounded-full bg-[#fafafa]"
                        aria-hidden="true"
                      />
                      <span className="whitespace-nowrap rounded-full bg-[#fafafa] px-3 py-1 text-[14px] font-medium leading-normal text-[#97144d]">
                        {stage.title}
                      </span>
                    </div>
                    {index > 0 && (
                      <span
                        className="flex items-center pl-[15px] text-[14px] font-normal leading-normal text-[rgba(250,250,250,0.9)]"
                        style={{ height: MOBILE_STAGE_GAP_PX }}
                      >
                        2 years
                      </span>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>

          <div ref={desktopRef} className="relative hidden h-[495px] w-[376px] shrink-0 lg:block">
            <div className="absolute left-0 top-0 h-[495px] w-[376px]">
              <div className="absolute left-[16px] top-[118px] flex h-[314px] w-[185px] items-center justify-center">
                <img src={ladder} alt="" className="h-[8px] w-[360px] max-w-none -rotate-[60deg]" />
              </div>

              <img
                src={walkIcon}
                alt=""
                className="absolute h-[64px] w-[67.5px] transition-[left,top] duration-[600ms] ease-in"
                style={{ left: walker.left, top: walker.top }}
              />

              {ROLE_LINES.map((line) => (
                <span
                  key={`${line.left}-${line.top}`}
                  aria-hidden="true"
                  className="absolute h-0 w-[23.6px] origin-left rotate-[0.78deg] border-t-2 border-[#fafafa]"
                  style={{ left: line.left, top: line.top }}
                />
              ))}

              {YEAR_LABELS.map((label) => (
                <span
                  key={`${label.left}-${label.top}`}
                  className="absolute whitespace-nowrap text-center text-[16px] font-normal leading-normal text-[rgba(250,250,250,0.9)]"
                  style={{
                    left: label.left,
                    top: label.top,
                    transform: "translate(-50%, -50%) rotate(-60deg)",
                  }}
                >
                  2 years
                </span>
              ))}

              {STAGES.map((stage) => (
                <div
                  key={stage.title}
                  className="absolute flex items-center gap-2"
                  style={{ left: stage.left, top: stage.top }}
                >
                  <span className="h-3 w-3 shrink-0 rounded-full bg-[#fafafa]" />
                  <span className="whitespace-nowrap rounded-full bg-[#fafafa] px-4 py-1 text-[16px] font-medium leading-normal text-[#97144d]">
                    {stage.title}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
