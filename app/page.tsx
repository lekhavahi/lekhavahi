"use client";

import { useTranslation } from "@/app/i18n/language";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown } from "lucide-react";
import { AppLink } from "./app-link";
import { Questions } from "./questions";
import { ReportsPreview } from "./reports-preview";
import { AppPreview } from "./app-preview";
import { SampleInvoice } from "./sample-invoice";
import styles from "./page.module.css";

export default function Home() {
  const t = useTranslation();
  return (
    <>
      <section className={styles.hero} aria-labelledby="headline">
        <div className={styles.pattern} aria-hidden="true">
          {["left", "right"].map((side) => (
            <div key={side} className={styles[side]}>
              {Array.from({ length: 24 }, (_, index) => (
                <span key={index} style={{ rotate: `${index * 15}deg` }} />
              ))}
            </div>
          ))}
        </div>
        <div className={styles.container}>
          <div className={styles.intro}>
            <h1 id="headline">
              {t("headline")}
              <br />
              <em>{t("headlineEnd")}</em>
            </h1>
            <p>{t("intro")}</p>
            <div className={styles.heroActions}>
              <a className={styles.explore} href="#preview">
                {t("explore")} <ArrowDown aria-hidden="true" size={19} />
              </a>
              <SampleInvoice />
            </div>
          </div>
          <div className={styles.art}>
            <Image
              src="/shopkeeper.webp"
              alt={t("shop")}
              width={1402}
              height={1122}
              unoptimized
              preload
            />
          </div>
        </div>
      </section>
      <AppPreview />
      <ReportsPreview />
      <section
        className={styles.story}
        id="story"
        aria-labelledby="story-title"
      >
        <div className={styles.container}>
          <div>
            <Image
              src="/vahi.webp"
              alt={t("book")}
              width={1536}
              height={1024}
              unoptimized
            />
          </div>
          <div>
            <span lang="gu">લેખાવહી</span>
            <h2 id="story-title">{t("nameStory")}</h2>
            <p>{t("heritage")}</p>
            <blockquote>{t("founderQuote")}</blockquote>
            <p className={styles.signature}>{t("founder")}</p>
            <Link className={styles.readStory} href="/our-story">
              {t("read")}
            </Link>
          </div>
        </div>
      </section>
      <Questions />
      <section
        className={styles.assistance}
        aria-label={`${t("pricing")} · ${t("support")}`}
      >
        <div className={styles.container}>
          <div id="pricing">
            <h2>{t("pricing")}</h2>
            <p>{t("pricingText")}</p>
            <Link className={styles.explore} href="/pricing">
              {t("viewPlans")}
            </Link>
          </div>
          <div id="support">
            <h2>{t("support")}</h2>
            <p>{t("supportText")}</p>
            <a
              className={styles.open}
              href="mailto:sales@lekhavahi.in?subject=LekhaVahi%20support"
            >
              {t("emailSupport")}
            </a>
          </div>
        </div>
      </section>
      <section className={styles.closing} aria-labelledby="closing-title">
        <div className={styles.container}>
          <h2 id="closing-title">
            {t("ready")} <em>{t("readyEnd")}</em>
          </h2>
          <AppLink className={styles.explore} />
        </div>
      </section>
    </>
  );
}
