"use client";

import React, { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { siteContent } from "@/data/content";
import type { ProcessStep } from "@/data/content";
import SplitWords from "@/components/ui/SplitWords";
import styles from "./Process.module.css";

function StepVisual({ step }: { step: ProcessStep }) {
  switch (step.visualType) {
    case "curve":
      return (
        <svg className={styles.chart} viewBox="0 0 300 120" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="pc-area" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#fff" stopOpacity="0.55" />
              <stop offset="1" stopColor="#fff" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            className={styles.area}
            d="M0 78 H70 L96 90 L128 84 L150 48 L164 40 L176 22 L196 16 V120 H0 Z"
            fill="url(#pc-area)"
          />
          <path
            className={styles.draw}
            d="M0 78 H70 L96 90 L128 84 L150 48 L164 40 L176 22 L196 16"
            pathLength={1}
            stroke="#fff"
            strokeWidth="2.2"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
          <path
            d="M196 16 H222 L240 44 L256 70 H300"
            stroke="#fff"
            strokeOpacity="0.8"
            strokeWidth="1.6"
            strokeDasharray="4 4"
          />
          <line x1="196" y1="16" x2="196" y2="120" stroke="#fff" strokeOpacity="0.35" />
          <circle className={styles.pulseDot} cx="196" cy="16" r="6" fill="#fff" />
        </svg>
      );

    case "orbit":
      return (
        <div className={styles.orbWrap} aria-hidden="true">
          <div className={styles.orb} />
          <svg className={styles.ring} viewBox="0 0 200 200" fill="none">
            <ellipse cx="100" cy="100" rx="70" ry="94" stroke="#fff" strokeWidth="2.4" transform="rotate(28 100 100)" />
          </svg>
        </div>
      );

    case "bars":
      return (
        <div className={styles.bars} aria-hidden="true">
          {[34, 48, 42, 62, 70, 86, 100].map((h, i) => (
            <span key={i} style={{ "--h": `${h}%`, "--i": i } as React.CSSProperties} />
          ))}
        </div>
      );

    case "launch":
      return (
        <div className={styles.orbWrap} aria-hidden="true">
          <div className={`${styles.orb} ${styles.orbWarm}`} />
          <svg className={styles.ring} viewBox="0 0 200 200" fill="none">
            <ellipse cx="100" cy="100" rx="94" ry="40" stroke="#fff" strokeWidth="2.4" transform="rotate(-18 100 100)" />
            <circle className={styles.pulseDot} cx="186" cy="72" r="5.5" fill="#2BB673" />
          </svg>
        </div>
      );
  }
}

export default function Process() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  const { process } = siteContent;
  const total = process.steps.length;

  useGSAP(
    () => {
      const sec = sectionRef.current;
      const stage = stageRef.current;
      const viewport = viewportRef.current;
      const track = trackRef.current;
      if (!sec || !stage || !viewport || !track) return;

      const cards = Array.from(track.children) as HTMLElement[];
      const dashes = progressRef.current
        ? (Array.from(progressRef.current.children) as HTMLElement[])
        : [];

      let active = -1;
      const setActive = (idx: number) => {
        if (idx === active) return;
        active = idx;
        cards.forEach((c, i) => (c.dataset.active = String(i === idx)));
        cards[idx].dataset.seen = "true";
        dashes.forEach((d, i) => (d.dataset.active = String(i === idx)));
        if (counterRef.current) counterRef.current.textContent = String(idx + 1).padStart(2, "0");
      };
      setActive(0);

      const isReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (isReduced) return;

      // Heading + tag reveal
      gsap.from(sec.querySelectorAll(`.${styles.heading} .wi`), {
        yPercent: 110,
        duration: 1.2,
        ease: "expo.out",
        stagger: 0.04,
        scrollTrigger: { trigger: sec, start: "top 75%" },
      });
      gsap.from(sec.querySelector(`.${styles.pHead} > .tag`), {
        y: 20,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: { trigger: sec, start: "top 75%" },
      });

      const mm = gsap.matchMedia();

      /* ---------- Desktop: pinned, horizontal, curved-screen ---------- */
      mm.add("(min-width: 1021px) and (min-height: 680px)", () => {
        stage.classList.add(styles.isPinned);

        const centerOf = (c: HTMLElement) => c.offsetLeft + c.offsetWidth / 2;
        const startX = () => viewport.clientWidth / 2 - centerOf(cards[0]);
        const endX = () => viewport.clientWidth / 2 - centerOf(cards[cards.length - 1]);

        const layout = () => {
          const x = gsap.getProperty(track, "x") as number;
          const mid = viewport.clientWidth / 2;
          const stepW = cards.length > 1 ? centerOf(cards[1]) - centerOf(cards[0]) : 1;
          let nearest = 0;
          let nearestD = Infinity;

          cards.forEach((c, i) => {
            const d = (centerOf(c) + x - mid) / stepW; // 0 = centered, ±1 = neighbour
            const ad = Math.min(Math.abs(d), 2.4);
            const sign = d < 0 ? -1 : 1;
            if (Math.abs(d) < nearestD) {
              nearestD = Math.abs(d);
              nearest = i;
            }
            gsap.set(c, {
              transformOrigin: sign > 0 ? "0% 50%" : "100% 50%",
              rotateY: sign * Math.min(ad, 1.5) * 34,
              z: -ad * 120,
              x: -sign * ad * ad * 22,
              scale: 1 - Math.min(ad, 1.5) * 0.05,
              opacity: 1 - Math.max(0, ad - 1.5) * 0.9,
            });
            c.style.setProperty("--d", d.toFixed(3));
          });
          setActive(nearest);
        };

        const tween = gsap.fromTo(
          track,
          { x: startX },
          {
            x: endX,
            ease: "none",
            onUpdate: layout,
            scrollTrigger: {
              trigger: stage,
              start: "top top",
              end: () => `+=${Math.max(900, (startX() - endX()) * 1.6)}`,
              pin: true,
              scrub: 1,
              invalidateOnRefresh: true,
              onRefresh: () => layout(),
            },
          }
        );
        layout();

        // Cards rise in the first time the section arrives
        gsap.from(cards, {
          yPercent: 22,
          duration: 1.4,
          ease: "expo.out",
          stagger: 0.08,
          scrollTrigger: { trigger: sec, start: "top 70%" },
        });

        return () => {
          tween.scrollTrigger?.kill();
          tween.kill();
          stage.classList.remove(styles.isPinned);
          gsap.set([track, ...cards], { clearProps: "all" });
        };
      });

      /* ---------- Tablet / mobile: simple vertical stack ---------- */
      mm.add("(max-width: 1020px), (max-height: 679px)", () => {
        cards.forEach((card) => {
          gsap.from(card, {
            y: 50,
            opacity: 0,
            duration: 1,
            ease: "expo.out",
            scrollTrigger: {
              trigger: card,
              start: "top 88%",
              once: true,
              onEnter: () => (card.dataset.seen = "true"),
            },
          });
        });
      });
    },
    { scope: sectionRef }
  );
  return (
    <section ref={sectionRef} className={styles.process} id="process">
      <div ref={stageRef} className={styles.stage}>
        <div className={`wrap ${styles.headWrap}`}>
          <div className={styles.pHead}>
            <h2 className={`h-sec ${styles.heading}`}>
              <SplitWords>{process.heading.line1}</SplitWords>
              <br />
              <SplitWords soft>{process.heading.line2}</SplitWords>
            </h2>
            <span className="mono tag">{process.tag}</span>
          </div>
        </div>

        <div ref={viewportRef} className={styles.viewport}>
          <div ref={trackRef} className={styles.track}>
            {process.steps.map((step, i) => {
              const light = i % 2 === 1;
              return (
                <article
                  key={step.num}
                  className={[styles.card, light ? styles.light : styles[`tone${i}`]].join(" ")}
                  data-active={i === 0}
                >
                  <div className={styles.aura} aria-hidden="true" />

                  <header className={styles.cardTop}>
                    <h3>{step.title}</h3>
                    <span className={styles.pill}>
                      {step.phase}
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M6 9l6 6 6-6" />
                      </svg>
                    </span>
                  </header>

                  <div className={styles.visual}>
                    <div className={styles.metricBox}>
                      <span className={styles.metric}>{step.metric}</span>
                      <span className={styles.metricLabel}>{step.metricLabel}</span>
                    </div>
                    <StepVisual step={step} />
                  </div>

                  <p className={styles.caption}>{step.description}</p>

                  <div className={styles.dots} aria-hidden="true">
                    {process.steps.map((_, d) => (
                      <span key={d} className={d === i ? styles.dotOn : undefined} />
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        <div className={`wrap ${styles.foot}`}>
          <span className={styles.counter}>
            <span ref={counterRef}>01</span>
            <span className={styles.counterTotal}> / {String(total).padStart(2, "0")}</span>
          </span>
          <div ref={progressRef} className={styles.progress} aria-hidden="true">
            {process.steps.map((s) => (
              <span key={s.num} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
