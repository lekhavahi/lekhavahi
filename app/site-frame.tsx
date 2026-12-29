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
          <nav aria-label="Main">
            <Link href="/">Home</Link>
            <Link href="/#preview">App preview</Link>
            <Link href="/#reports">Reports</Link>
            <Link href="/#pricing">Pricing</Link>
            <Link href="/our-story">Our story</Link>
            <Link href="/contact">Contact us</Link>
          </nav>
          <AppLink className={styles.open} />
        </div>
      </header>
      <main>{children}</main>
      <footer className={footer.footer}>
        <div className={styles.container}>
          <div className={footer.columns}>
            <div className={footer.identity}>
              <Brand />
              <span lang="gu">લેખાવહી</span>
              <p>Bookkeeping for Indian businesses.</p>
            </div>
            <nav aria-label="Product">
              <h2>Product</h2>
              <Link href="/#preview">App preview</Link>
              <Link href="/#reports">Reports</Link>
              <Link href="/#pricing">Pricing</Link>
              <AppLink />
            </nav>
            <nav aria-label="Help">
              <h2>Help</h2>
              <Link href="/#support">Support</Link>
              <Link href="/#questions">Common questions</Link>
              <Link href="/contact">Contact us</Link>
              <a href="mailto:sales@lekhavahi.in">sales@lekhavahi.in</a>
            </nav>
            <nav aria-label="About LekhaVahi">
              <h2>LekhaVahi</h2>
              <Link href="/our-story">Our story</Link>
              <a href={`${publishedPages}/privacy-policy`}>Privacy policy</a>
              <a href={`${publishedPages}/terms-and-conditions`}>Terms and conditions</a>
            </nav>
          </div>
          <div className={footer.bottom}>
            <Copyright />
            <a href="#top">Back to top</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
