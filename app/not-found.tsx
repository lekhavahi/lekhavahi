import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { BrandMark } from "./brand-mark";
import { Text } from "./i18n/language";
import styles from "./not-found.module.css";

export const metadata: Metadata = {
  title: "Page not found | LekhaVahi",
};

export default function NotFound() {
  return (
    <section
      className={styles.notFound}
      data-not-found
      aria-labelledby="not-found-title"
    >
      <Link className={styles.brand} href="/" aria-label="LekhaVahi home">
        <BrandMark />
        <span>LekhaVahi</span>
      </Link>

      <div className={styles.layout}>
        <div className={styles.art} aria-hidden="true">
          <svg viewBox="0 0 420 340" focusable="false">
            <circle className={styles.halo} cx="210" cy="170" r="145" />
            <circle className={styles.orbit} cx="210" cy="170" r="124" />
            <circle className={styles.spark} cx="86" cy="107" r="5" />
            <circle className={styles.spark} cx="330" cy="91" r="4" />
            <circle className={styles.spark} cx="342" cy="254" r="6" />
            <ellipse
              className={styles.shadow}
              cx="210"
              cy="268"
              rx="137"
              ry="15"
            />
            <path
              className={styles.bookCover}
              d="M66 127c52-25 99-20 144 7 45-27 92-32 144-7v128c-53-24-101-20-144 8-43-28-91-32-144-8V127Z"
            />
            <path
              className={styles.pageLeft}
              d="M78 137c46-18 88-13 124 8v105c-37-23-79-27-124-9V137Z"
            />
            <path
              className={styles.pageRight}
              d="M218 145c36-21 78-26 124-8v104c-45-18-87-14-124 9V145Z"
            />
            <path className={styles.spine} d="M210 134v128" />
            <path
              className={styles.pageLine}
              d="M96 157c31-10 60-7 86 5M96 178c31-9 60-6 86 6M96 199c31-8 60-5 86 7"
            />
            <path
              className={styles.pageLine}
              d="M238 162c27-12 56-15 86-5M238 183c27-12 56-15 86-6M238 204c27-12 56-15 86-7"
            />
            <path className={styles.stem} d="M210 133c0-22 1-37 0-51" />
            <path
              className={styles.leaf}
              d="M209 105c-25-2-34-14-30-29 20 1 32 10 30 29Z"
            />
            <path
              className={styles.leaf}
              d="M211 91c3-20 17-28 33-24-2 17-13 26-33 24Z"
            />
            <circle className={styles.lens} cx="310" cy="170" r="39" />
            <path className={styles.handle} d="m337 198 30 30" />
            <text
              className={styles.question}
              x="310"
              y="182"
              textAnchor="middle"
            >
              ?
            </text>
          </svg>
        </div>

        <div className={styles.copy}>
          <p className={styles.eyebrow}>
            <span>404</span>
            <Text id="notFoundLabel" />
          </p>
          <h1 id="not-found-title">
            <Text id="notFoundTitle" />
          </h1>
          <p className={styles.message}>
            <Text id="notFoundText" />
          </p>
          <Link className={styles.homeButton} href="/">
            <ArrowLeft size={19} aria-hidden="true" />
            <Text id="backHome" />
          </Link>
        </div>
      </div>
    </section>
  );
}
