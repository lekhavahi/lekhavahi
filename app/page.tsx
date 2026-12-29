import Image from "next/image";
import Link from "next/link";
import { ArrowDown } from "lucide-react";
import { AppLink } from "./app-link";
import { Questions } from "./questions";
import { ReportsPreview } from "./reports-preview";
import { AppPreview } from "./app-preview";
import styles from "./page.module.css";

export default function Home() {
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
            <h1 id="headline">Your business,<br />in <em>one vahi.</em></h1>
            <p>
              See your estimated GST payable from your sales and purchases.
              LekhaVahi also keeps your invoices, payments and stock together.
            </p>
            <a className={styles.explore} href="#preview">
              Explore LekhaVahi <ArrowDown aria-hidden="true" size={19} />
            </a>
          </div>
          <div className={styles.art}>
            <Image
              src="/shopkeeper.webp"
              alt="A shopkeeper writing in his red account book at a Gujarati provision shop"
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
      <section className={styles.story} id="story" aria-labelledby="story-title">
        <div className={styles.container}>
          <div>
            <Image
              src="/vahi.webp"
              alt="A red cloth-bound vahi with a fountain pen and marigolds"
              width={1536}
              height={1024}
              unoptimized
            />
          </div>
          <div>
            <span lang="gu">લેખાવહી</span>
            <h2 id="story-title">The story behind our name</h2>
            <p>
              For generations, Indian traders kept a <em>vahi</em> at the shop counter.
              Each <em>lekha</em> recorded a sale, a purchase or a payment.
            </p>
            <blockquote>
              I want it to feel as familiar as opening your account book.
              You can see what customers owe, what you have in stock, and
              how your invoices, payments, and GST records fit together.
            </blockquote>
            <p className={styles.signature}>Founder</p>
            <Link className={styles.readStory} href="/our-story">Read our story</Link>
          </div>
        </div>
      </section>
      <Questions />
      <section className={styles.assistance} aria-label="Pricing and support">
        <div className={styles.container}>
          <div id="pricing">
            <h2>Pricing</h2>
            <p>
              Tell us how many GST registrations you manage and who needs access.
              Our sales team can explain plan options, billing and costs for your business.
            </p>
            <Link className={styles.explore} href="/contact">Talk to sales</Link>
          </div>
          <div id="support">
            <h2>Support</h2>
            <p>
              Need help with an invoice, a payment or your GST summary?
              Tell us what you were trying to do and where you got stuck.
            </p>
            <a className={styles.open} href="mailto:sales@lekhavahi.in?subject=LekhaVahi%20support">
              Email support
            </a>
          </div>
        </div>
      </section>
      <section className={styles.closing} aria-labelledby="closing-title">
        <div className={styles.container}>
          <h2 id="closing-title">Ready to open your <em>vahi?</em></h2>
          <AppLink className={styles.explore} />
        </div>
      </section>
    </>
  );
}
