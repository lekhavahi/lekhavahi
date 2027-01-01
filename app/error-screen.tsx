"use client";

import { useEffect } from "react";
import { ArrowLeft, RotateCw } from "lucide-react";
import Link from "next/link";
import { BrandMark } from "./brand-mark";
import styles from "./error-screen.module.css";

export function ErrorScreen({ retry }: { retry: () => void }) {
  useEffect(() => {
    document.body.classList.add("page-server-error");
    return () => document.body.classList.remove("page-server-error");
  }, []);

  return (
    <section className={styles.screen} aria-labelledby="server-error-title">
      <Link className={styles.brand} href="/" aria-label="LekhaVahi home">
        <BrandMark />
        <span>LekhaVahi</span>
      </Link>

      <div className={styles.layout}>
        <div className={styles.art} aria-hidden="true">
          <svg viewBox="0 0 420 340" focusable="false">
            <circle className={styles.halo} cx="210" cy="170" r="145" />
            <circle className={styles.orbit} cx="210" cy="170" r="124" />
            <circle className={styles.spark} cx="82" cy="111" r="5" />
            <circle className={styles.spark} cx="338" cy="248" r="6" />
            <ellipse
              className={styles.shadow}
              cx="210"
              cy="268"
              rx="116"
              ry="15"
            />
            <path className={styles.sheet} d="M123 71h132l48 48v132H123V71Z" />
            <path className={styles.fold} d="M255 71v49h48" />
            <path className={styles.rule} d="M151 145h106M151 165h76" />
            <path
              className={styles.chart}
              d="M151 218h27l16-28 20 43 23-38 17 23h12"
            />
            <circle className={styles.alert} cx="286" cy="190" r="36" />
            <path className={styles.alertMark} d="M286 171v23M286 205v1" />
          </svg>
        </div>

        <div className={styles.copy}>
          <p className={styles.eyebrow}>
            <span>500</span> INTERNAL SERVER ERROR
          </p>
          <h1 id="server-error-title">We hit a snag.</h1>
          <p className={styles.message}>
            Something went wrong while loading this page. Please try again, or
            head back home.
          </p>
          <div className={styles.actions}>
            <button
              className={styles.retryButton}
              type="button"
              onClick={retry}
            >
              <RotateCw size={18} aria-hidden="true" />
              Try again
            </button>
            <Link className={styles.homeLink} href="/">
              <ArrowLeft size={18} aria-hidden="true" />
              Back home
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
