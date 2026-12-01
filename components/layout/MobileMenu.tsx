"use client";

import React, { useRef, useEffect } from "react";
import { useLenis } from "lenis/react";
import { gsap } from "@/lib/gsap";
import { siteContent } from "@/data/content";
import styles from "./MobileMenu.module.css";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const menuRef = useRef<HTMLDivElement>(null);
  const lenis = useLenis();

  // Open / close animation
  useEffect(() => {
    const menu = menuRef.current;
    if (!menu) return;
    const links = menu.querySelectorAll(`.${styles.link}, .${styles.foot}`);
    gsap.killTweensOf([menu, links]);

    if (isOpen) {
      gsap.set(menu, { visibility: "visible" });
      gsap.to(menu, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.7, ease: "expo.inOut" });
      gsap.fromTo(
        links,
        { yPercent: 60, opacity: 0 },
        { yPercent: 0, opacity: 1, stagger: 0.05, delay: 0.3, duration: 0.7, ease: "expo.out" }
      );
    } else {
      gsap.to(menu, {
        clipPath: "inset(0% 0% 100% 0%)",
        duration: 0.6,
        ease: "expo.inOut",
        onComplete: () => {
          gsap.set(menu, { visibility: "hidden" });
          gsap.set(links, { clearProps: "opacity,transform" });
        },
      });
    }
  }, [isOpen]);

  // Lock page scroll + close on Escape while open
  useEffect(() => {
    if (!isOpen) return;
    lenis?.stop();
    document.documentElement.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      lenis?.start();
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, lenis, onClose]);

  // Restart scrolling before the global anchor handler runs its smooth scroll
  const onLinkClick = () => {
    lenis?.start();
    document.documentElement.style.overflow = "";
    onClose();
  };

  return (
    <div
      ref={menuRef}
      className={styles.mobileMenu}
      id="mobileMenu"
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      aria-hidden={!isOpen}
    >
      <div className={styles.top}>
        <span className={styles.brand}>
          <i />
          {siteContent.nav.brand}
        </span>
        <button className={styles.closeBtn} onClick={onClose} aria-label="Close menu" tabIndex={isOpen ? 0 : -1}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      </div>

      <nav className={styles.links} aria-label="Mobile">
        {siteContent.nav.links.map((link, i) => (
          <a key={link.href} href={link.href} onClick={onLinkClick} className={styles.link} tabIndex={isOpen ? 0 : -1}>
            <span className={styles.num}>{String(i + 1).padStart(2, "0")}</span>
            {link.label}
          </a>
        ))}
      </nav>

      <div className={styles.foot}>
        <a href={`mailto:${siteContent.contact.email}`} tabIndex={isOpen ? 0 : -1}>
          {siteContent.contact.emailDisplay}
        </a>
        <a href={siteContent.hero.ctas.secondary.href} download={siteContent.hero.ctas.secondary.download} tabIndex={isOpen ? 0 : -1}>
          Download CV ↓
        </a>
      </div>
    </div>
  );
}
