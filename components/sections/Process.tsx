"use client";

import React, { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { siteContent } from "@/data/content";
import type { ProcessStep } from "@/data/content";
import SplitWords from "@/components/ui/SplitWords";
import styles from "./Process.module.css";

function StepVisual({ step }: { step: ProcessStep }) {
  switch (step.visualType) {
    case "curve":
      return (
        <div className={styles.metricBox}>
          <span className={styles.metric}>{step.metric}</span>
          <span className={styles.metricLabel}>{step.metricLabel}</span>
          <svg
            className={styles.visualSvg}
            viewBox="0 0 180 60"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M6 46 L48 46 L68 52 L92 42 L114 16 L136 12"
              stroke="rgba(17,17,19,0.75)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M136 12 Q156 12 174 28"
              stroke="rgba(17,17,19,0.28)"
              strokeWidth="1.5"
              strokeDasharray="3 3"
              strokeLinecap="round"
            />
            <circle cx="136" cy="12" r="4.5" fill="var(--ink)" />
            <circle
              cx="136"
              cy="12"
              r="9"
              fill="rgba(123, 108, 246, 0.25)"
            />
          </svg>
        </div>
      );

    case "orbit":
      return (
        <div className={styles.metricBox}>
          <svg
            className={styles.orbitRing}
            viewBox="0 0 150 150"
            fill="none"
            aria-hidden="true"
          >
            <ellipse
              cx="75"
              cy="75"
              rx="64"
              ry="26"
              transform="rotate(-24 75 75)"
              stroke="rgba(255, 255, 255, 0.85)"
              strokeWidth="1.6"
            />
            <circle cx="129" cy="51" r="3.5" fill="var(--ink)" />
          </svg>
          <span className={styles.metric}>{step.metric}</span>
          <span className={styles.metricLabel}>{step.metricLabel}</span>
        </div>
      );

    case "nodes":
      return (
        <div className={styles.metricBox}>
          <span className={styles.metric}>{step.metric}</span>
          <span className={styles.metricLabel}>{step.metricLabel}</span>
          <svg
            className={styles.visualSvg}
            viewBox="0 0 180 54"
            fill="none"
            aria-hidden="true"
          >
            <rect
              x="16"
              y="14"
              width="38"
              height="26"
              rx="7"
              fill="rgba(255,255,255,0.85)"
              stroke="rgba(17,17,19,0.12)"
            />
            <rect
              x="71"
              y="10"
              width="38"
              height="34"
              rx="7"
              fill="var(--ink)"
            />
            <rect
              x="126"
              y="14"
              width="38"
              height="26"
              rx="7"
              fill="rgba(255,255,255,0.85)"
              stroke="rgba(17,17,19,0.12)"
            />
            <path
              d="M54 27 H71 M109 27 H126"
              stroke="rgba(17,17,19,0.45)"
              strokeWidth="1.5"
              strokeDasharray="2 2"
            />
          </svg>
        </div>
      );

    case "launch":
      return (
        <div className={styles.metricBox}>
          <span className={styles.metric}>{step.metric}</span>
          <span className={styles.metricLabel}>{step.metricLabel}</span>
          <svg
            className={styles.visualSvg}
            viewBox="0 0 180 56"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M14 44 C50 44, 70 30, 102 24 C132 18, 148 12, 164 8"
              stroke="var(--ink)"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <circle cx="164" cy="8" r="4" fill="#2BB673" />
            <circle
              cx="164"
              cy="8"
              r="9"
              fill="rgba(43, 182, 115, 0.25)"
            />
          </svg>
        </div>
      );
  }
}

export default function Process() {
  const processRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useGSAP(
    () => {
      const isReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (isReduced) return;

      const sec = processRef.current;
      const stage = stageRef.current;
      if (!sec || !stage) return;

      // Heading split reveal
      const heading = sec.querySelector(`.${styles.heading}`);
      if (heading) {
        gsap.from(heading.querySelectorAll(".wi"), {
          yPercent: 110,
          duration: 1.2,
          ease: "expo.out",
          stagger: 0.04,
          scrollTrigger: {
            trigger: heading,
            start: "top 85%",
          },
        });
      }

      // Tag reveal
      const tagEl = sec.querySelector(`.${styles.pHead} > .tag`);
      if (tagEl) {
        gsap.from(tagEl, {
          y: 20,
          opacity: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: tagEl,
            start: "top 90%",
          },
        });
      }

      const validCards = cardsRef.current.filter(Boolean) as HTMLDivElement[];
      const mm = gsap.matchMedia();

      mm.add("(min-width: 1021px) and (min-height: 860px)", () => {
        const pt = gsap.timeline({
          scrollTrigger: {
            trigger: stage,
            start: "top top",
            end: "+=2000",
            pin: true,
            scrub: 1,
          },
        });

        validCards.forEach((card, i) => {
          pt.from(
            card,
            {
              y: 80,
              opacity: 0,
              scale: 0.92,
              rotateX: 14,
              duration: 1.1,
              ease: "expo.out",
              clearProps: "transform",
            },
            i * 0.45
          );
        });

        pt.to(
          `.${styles.sCircle}`,
          { rotation: 180, x: 120, y: 80, duration: 3, ease: "none" },
          0
        )
          .to(
            `.${styles.sTri}`,
            { rotation: -140, x: -100, y: -60, duration: 3, ease: "none" },
            0
          )
          .to(
            `.${styles.sSq}`,
            { rotation: 90, y: -120, duration: 3, ease: "none" },
            0
          );
      });

      mm.add("(max-width: 1020px), (max-height: 859px)", () => {
        validCards.forEach((card, i) => {
          gsap.from(card, {
            y: 40,
            opacity: 0,
            scale: 0.96,
            duration: 0.9,
            delay: i * 0.06,
            ease: "expo.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: card,
              start: "top 88%",
              once: true,
            },
          });
        });
      });
    },
    { scope: processRef }
  );

  const { process } = siteContent;
  const cardAngleClasses = [
    styles.card0,
    styles.card1,
    styles.card2,
    styles.card3,
  ];
  const auraClasses = [
    styles.aura0,
    styles.aura1,
    styles.aura2,
    styles.aura3,
  ];

  return (
    <section ref={processRef} className={`process ${styles.process}`} id="process">
      <div ref={stageRef} className={`p-stage ${styles.pStage}`}>
        {/* Floating Shapes */}
        <div
          className={`shape ${styles.shape} ${styles.sCircle}`}
          style={{ width: "120px", height: "120px", left: "2%", top: "10%" }}
        >
          <svg viewBox="0 0 100 100" aria-hidden="true">
            <circle
              cx="50"
              cy="50"
              r="46"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            />
          </svg>
        </div>

        <div
          className={`shape ${styles.shape} ${styles.sTri}`}
          style={{ width: "110px", height: "110px", right: "3%", top: "14%" }}
        >
          <svg viewBox="0 0 100 100" aria-hidden="true">
            <path
              d="M50 6L95 90H5z"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            />
          </svg>
        </div>

        <div
          className={`shape ${styles.shape} ${styles.sSq}`}
          style={{ width: "80px", height: "80px", right: "30%", bottom: "3%" }}
        >
          <svg viewBox="0 0 100 100" aria-hidden="true">
            <rect
              x="6"
              y="6"
              width="88"
              height="88"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            />
          </svg>
        </div>

        <div
          className="wrap"
          style={{ width: "100%", position: "relative", zIndex: 1 }}
        >
          <div className={styles.pHead}>
            <h2 className={`h-sec ${styles.heading}`} data-split>
              <SplitWords>{process.heading.line1}</SplitWords>
              <br />
              <SplitWords soft>{process.heading.line2}</SplitWords>
            </h2>
            <span className="mono tag">{process.tag}</span>
          </div>

          <div className={styles.pTrack}>
            {process.steps.map((step, i) => (
              <div
                key={step.num}
                ref={(el) => {
                  cardsRef.current[i] = el;
                }}
                className={`${styles.card} ${cardAngleClasses[i]}`}
              >
                <div className={`${styles.aura} ${auraClasses[i]}`} />

                <div className={styles.cardTop}>
                  <span className={styles.filename}>{step.filename}</span>
                  <span className={styles.phasePill}>
                    {step.phase}
                    <svg
                      width="10"
                      height="10"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M6 9l6 6 6-6" />
                    </svg>
                  </span>
                </div>

                <div className={styles.visual}>
                  <StepVisual step={step} />
                </div>

                <div className={styles.glassFooter}>
                  <div className={styles.stepTitleRow}>
                    <span className={styles.stepNum}>{step.num}</span>
                    <h3>{step.title}</h3>
                  </div>
                  <p>{step.description}</p>
                </div>

                <div className={styles.dots} aria-hidden="true">
                  {process.steps.map((_, dotIdx) => (
                    <span
                      key={dotIdx}
                      className={`${styles.dot} ${
                        dotIdx === i ? styles.dotActive : ""
                      }`.trim()}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
