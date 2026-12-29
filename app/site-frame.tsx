import { Text, LanguageSelector, Navigation } from "@/app/i18n/language";
import Link from "next/link";
import { cacheLife } from "next/cache";
import { BrandMark } from "./brand-mark";
import { AppLink } from "./app-link";
import styles from "./page.module.css";
import footer from "./footer.module.css";

const publishedPages = "https://app.jimishravat.in/projects/gstledger";

function Brand() {
  return (
    <Link className={styles.brand} href="/">
      <BrandMark />
      LekhaVahi
    </Link>
  );
}

async function Copyright() {
  "use cache";
  cacheLife("days");
  return <small>© {new Date().getFullYear()} LekhaVahi</small>;
}

export function SiteFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className={styles.page}>
      <header id="top" className={styles.header}>
        <div className={styles.container}>
          <Brand />
          <Navigation label="main">
            <Link href="/"><Text id="home" /></Link>
            <Link href="/#preview"><Text id="preview" /></Link>
            <Link href="/#reports"><Text id="reports" /></Link>
            <Link href="/#pricing"><Text id="pricing" /></Link>
            <Link href="/our-story"><Text id="story" /></Link>
            <Link href="/contact"><Text id="contact" /></Link>
          </Navigation>
          <div className={styles.headerActions}>
            <LanguageSelector />
            <AppLink className={styles.open} />
          </div>
        </div>
      </header>
      <main>{children}</main>
      <footer className={footer.footer}>
        <div className={styles.container}>
          <div className={footer.columns}>
            <div className={footer.identity}>
              <Brand />
              <span lang="gu">લેખાવહી</span>
              <p><Text id="tagline" /></p>
            </div>
            <Navigation label="product">
              <h2><Text id="product" /></h2>
              <Link href="/#preview"><Text id="preview" /></Link>
              <Link href="/#reports"><Text id="reports" /></Link>
              <Link href="/#pricing"><Text id="pricing" /></Link>
              <AppLink />
            </Navigation>
            <Navigation label="help">
              <h2><Text id="help" /></h2>
              <Link href="/#support"><Text id="support" /></Link>
              <Link href="/#questions"><Text id="questions" /></Link>
              <Link href="/contact"><Text id="contact" /></Link>
              <a href="mailto:sales@lekhavahi.in">sales@lekhavahi.in</a>
            </Navigation>
            <Navigation label="about">
              <h2>LekhaVahi</h2>
              <Link href="/our-story"><Text id="story" /></Link>
              <a href={`${publishedPages}/privacy-policy`}><Text id="privacy" /></a>
              <a href={`${publishedPages}/terms-and-conditions`}><Text id="terms" /></a>
            </Navigation>
          </div>
          <div className={footer.bottom}>
            <Copyright />
            <a href="#top"><Text id="top" /></a>
          </div>
        </div>
      </footer>
    </div>
  );
}
