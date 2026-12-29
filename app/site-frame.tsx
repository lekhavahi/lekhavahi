import Link from "next/link";
import { AppLink } from "./app-link";
import styles from "./page.module.css";

function Brand() {
  return (
    <Link className={styles.brand} href="/">
      <svg viewBox="0 0 112 98" aria-hidden="true">
        <path fill="currentColor" d="M8 41C33 40 51 54 54 84C28 84 8 70 8 41Z" />
        <path fill="var(--jade)" d="M104 41C79 40 61 54 58 84C84 84 104 70 104 41Z" />
        <path fill="var(--gold)" d="M56 14C39 31 39 45 56 61C73 45 73 31 56 14Z" />
      </svg>
      LekhaVahi
    </Link>
  );
}

export function SiteFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div className={styles.container}>
          <Brand />
          <nav aria-label="Main">
            <Link href="/">Home</Link>
            <Link href="/#preview">App preview</Link>
            <Link href="/#reports">Reports</Link>
            <Link href="/#story">Our story</Link>
            <Link href="/contact">Contact us</Link>
          </nav>
          <AppLink className={styles.open} />
        </div>
      </header>
      <main>{children}</main>
      <footer className={styles.container}>
        <Brand />
        <AppLink />
      </footer>
    </div>
  );
}
