"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import styles from "./demo-banner.module.css";

const BACK_URL = "https://k2digitalmedia.ca";

export function DemoBanner() {
  const navRef = useRef<HTMLDivElement>(null);
  const footerRef = useRef<HTMLDivElement>(null);
  const [isOpen, setIsOpen] = useState(true);

  useEffect(() => {
    const root = document.documentElement;

    const syncOffsets = () => {
      const topOffset = navRef.current?.offsetHeight ?? 0;
      const bottomOffset = footerRef.current?.offsetHeight ?? 0;

      root.style.setProperty("--k2-demo-top-offset", `${topOffset}px`);
      root.style.setProperty("--k2-demo-bottom-offset", `${bottomOffset}px`);
    };

    syncOffsets();
    window.addEventListener("resize", syncOffsets);

    return () => {
      window.removeEventListener("resize", syncOffsets);
      root.style.removeProperty("--k2-demo-top-offset");
      root.style.removeProperty("--k2-demo-bottom-offset");
    };
  }, []);

  return (
    <>
      <div ref={navRef} className={styles.navStrip}>
        <span className={styles.dot} aria-hidden="true" />
        <span>This is a demo site built by</span>
        <Link
          href={BACK_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.link}
        >
          K2 Digital Media
        </Link>
        <span className={styles.divider} aria-hidden="true">
          /
        </span>
        <Link
          href={BACK_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={`${styles.link} ${styles.backButton}`}
        >
          Go Back
        </Link>
      </div>

      <div className={styles.sideWrap}>
        <button
          type="button"
          className={styles.sideTab}
          onClick={() => setIsOpen((open) => !open)}
          aria-expanded={isOpen}
          aria-controls="k2-demo-side-panel"
          aria-label={isOpen ? "Collapse demo panel" : "Expand demo panel"}
        >
          <span className={styles.arrow} aria-hidden="true">
            {isOpen ? ">" : "<"}
          </span>
          Demo
        </button>
        <div
          id="k2-demo-side-panel"
          className={`${styles.sidePanel} ${!isOpen ? styles.sidePanelClosed : ""}`}
          aria-hidden={!isOpen}
        >
          <div className={styles.logoWrap}>
            <Image
              src="/Logo.png"
              alt="K2 Digital Media"
              width={48}
              height={48}
              className={styles.logo}
            />
          </div>
          <div className={styles.badge}>
            <span className={styles.badgeDot} aria-hidden="true" />
            Demo Site
          </div>
          <p className={styles.text}>
            This is a demo built by <strong>K2 Digital Media</strong>
          </p>
          <Link
            href={BACK_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.cta}
          >
            Back to K2DM
          </Link>
        </div>
      </div>

      <div ref={footerRef} className={styles.footerStrip}>
        <Image
          src="/Logo.png"
          alt="K2 Digital Media"
          width={18}
          height={18}
          className={styles.footerLogo}
        />
        <span>Demo by</span>
        <Link
          href={BACK_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.footerBrand}
        >
          K2 Digital Media
        </Link>
        <span className={styles.footerDivider} aria-hidden="true">
          |
        </span>
        <Link
          href={BACK_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.footerLink}
        >
          Visit Main Site
        </Link>
      </div>
    </>
  );
}
