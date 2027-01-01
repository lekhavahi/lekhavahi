"use client";

import { useTranslation } from "@/app/i18n/language";
import Image from "next/image";
import Link from "next/link";
import { Plus } from "lucide-react";
import { AppLink } from "../app-link";
import { BrandMark } from "../brand-mark";
import styles from "./story.module.css";

const chapters = [
  ["name", "ourName"],
  ["emblem", "emblem"],
  ["trust", "trust"],
  ["ledger", "how"],
  ["founder", "note"],
] as const;

const tools = [
  { title: "salesPurchases", text: "salesPurchasesText" },
  { title: "stock", text: "inventoryText" },
  { title: "paymentsBalances", text: "paymentsBalancesText" },
  { title: "gst", text: "taxText" },
  { title: "statements", text: "statementsText" },
  { title: "teams", text: "teamsText" },
] as const;

export default function OurStory() {
  const t = useTranslation();
  return (
    <article className={styles.story}>
      <header className={styles.hero}>
        <div>
          <h1>{t("story")}</h1>
          <p className={styles.tagline}>
            {t("roots")} <em>{t("tomorrow")}</em>
          </p>
          <p>{t("storyIntro")}</p>
        </div>
        <Image
          src="/vahi.webp"
          width={1536}
          height={1024}
          alt={t("bookAlt")}
          unoptimized
          preload
        />
      </header>
      <nav className={styles.contents} aria-label={t("onPage")}>
        {chapters.map(([id, title]) => (
          <a key={id} href={`#${id}`}>
            {t(title)}
          </a>
        ))}
      </nav>

      <section id="name" className={styles.chapter}>
        <div>
          <span lang="gu" className={styles.gujarati}>
            લેખાવહી
          </span>
          <h2>{t("twoWords")}</h2>
        </div>
        <div>
          <p>{t("history")}</p>
          <dl className={styles.words}>
            <div>
              <dt>
                {t("lekha")}{" "}
                {t("lekha") !== "લેખા" && <span lang="gu">લેખા</span>}
              </dt>
              <dd>{t("lekhaText")}</dd>
            </div>
            <div>
              <dt>
                {t("vahi")} {t("vahi") !== "વહી" && <span lang="gu">વહી</span>}
              </dt>
              <dd>{t("vahiText")}</dd>
            </div>
          </dl>
        </div>
      </section>

      <section id="emblem" className={styles.chapter}>
        <div>
          <h2>{t("plant")}</h2>
          <BrandMark />
        </div>
        <div>
          <p>{t("leaves")}</p>
          <dl className={styles.meanings}>
            <div>
              <dt>
                {t("forest")} <span>{t("foundation")}</span>
              </dt>
              <dd>{t("foundationText")}</dd>
            </div>
            <div>
              <dt>
                {t("jade")} <span>{t("growth")}</span>
              </dt>
              <dd>{t("growthText")}</dd>
            </div>
            <div>
              <dt>
                {t("gold")} <span>{t("prosperity")}</span>
              </dt>
              <dd>{t("prosperityText")}</dd>
            </div>
          </dl>
        </div>
      </section>

      <section
        id="trust"
        className={styles.verse}
        aria-labelledby="trust-title"
      >
        <h2 id="trust-title">{t("trust")}</h2>
        <figure>
          <blockquote lang="gu">
            જિહ્વા થકી અસત્ય ન બોલે,
            <br />
            પરધન નવ ઝાલે હાથ રે.
          </blockquote>
          <figcaption>
            <a href="https://gu.wikisource.org/wiki/વૈષ્ણવજન_તો_તેને_રે_કહીયે">
              {t("verseSource")}
            </a>
          </figcaption>
        </figure>
        <p>{t("verseMeaning")}</p>
        <p>{t("trustText")}</p>
      </section>

      <section id="ledger" className={styles.chapter}>
        <div>
          <h2>{t("saleJourney")}</h2>
          <p>{t("saleText")}</p>
          <Link href="/#preview">{t("tryGst")}</Link>
        </div>
        <div className={styles.tools}>
          {tools.map(({ title, text }, index) => (
            <details key={title} open={index === 0}>
              <summary>
                {t(title)}
                <Plus aria-hidden="true" size={22} />
              </summary>
              <p>{t(text)}</p>
            </details>
          ))}
        </div>
      </section>

      <section id="founder" className={styles.note}>
        <h2>{t("founderNote")}</h2>
        <blockquote>
          <p>{t("belief")}</p>
          <p>
            {t("reason")} {t("founderQuote")}
          </p>
          <p>{t("goal")}</p>
        </blockquote>
        <p className={styles.signature}>{t("founder")}, LekhaVahi</p>
        <div className={styles.actions}>
          <AppLink />
          <Link href="/contact">{t("contact")}</Link>
        </div>
      </section>
    </article>
  );
}
