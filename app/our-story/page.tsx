import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Plus } from "lucide-react";
import { AppLink } from "../app-link";
import { BrandMark } from "../brand-mark";
import styles from "./story.module.css";

export const metadata: Metadata = {
  title: "Our story | LekhaVahi",
  description: "Discover the meaning of LekhaVahi, the story behind its emblem and how an Indian trader’s account book became a digital ledger.",
};

const chapters = [
  ["name", "Our name"],
  ["emblem", "Our emblem"],
  ["trust", "Trust in trade"],
  ["ledger", "How the app works"],
  ["founder", "Founder’s note"],
];

const tools = [
  {
    title: "Sales and purchases",
    text: "You buy 40 kg of toor dal from a supplier. Record the purchase bill against their name. When Patel Stores buys 20 kg, create a sales invoice with the quantity, price and GST rate. Each party has its own record, so you can find either bill later.",
  },
  {
    title: "Inventory",
    text: "Suppose you started with 50 kg. The purchase brings your stock to 90 kg and the sale leaves 70 kg. With stock tracking on, the movement history shows why the quantity changed. You can check it before placing another order.",
  },
  {
    title: "Payments and balances",
    text: "Patel Stores owes ₹3,360 on the invoice. You receive ₹2,000 by UPI and ₹500 in cash. Record both payments against the invoice. The remaining ₹860 is what you need to collect. The same process helps you track what you owe your supplier.",
  },
  {
    title: "GST summary",
    text: "Choose a month or quarter to see GST on sales, eligible input tax credit on purchases and any opening credit. LekhaVahi shows the estimated amount payable and breaks it down by IGST, CGST and SGST or UTGST. Check the underlying invoices and compare the estimate with the GST portal before filing.",
  },
  {
    title: "Reports and statements",
    text: "When Patel Stores asks for a statement, open its ledger to see invoices, receipts and the running balance. For a wider view, compare sales with purchases, check overdue bills or see how much cash came in and went out over a period.",
  },
  {
    title: "Businesses and teams",
    text: "If you manage more than one GST registration, switch between them to review each set of books. Team roles let you decide who can see or change records. For example, a colleague who records payments may need access to invoices and payment history.",
  },
];

export default function OurStory() {
  return (
    <article className={styles.story}>
      <header className={styles.hero}>
        <div>
          <h1>Our story</h1>
          <p className={styles.tagline}>Rooted in tradition. <em>Built for tomorrow.</em></p>
          <p>
            A shopkeeper opens a book to answer a customer’s question.
            How much do I still owe? LekhaVahi brings that familiar exchange
            into a digital ledger for Indian businesses.
          </p>
        </div>
        <Image
          src="/vahi.webp"
          width={1536}
          height={1024}
          alt="An open red cloth-bound account book with handwritten entries and a fountain pen"
          unoptimized
          preload
        />
      </header>
      <nav className={styles.contents} aria-label="On this page">
        {chapters.map(([id, title]) => <a key={id} href={`#${id}`}>{title}</a>)}
      </nav>

      <section id="name" className={styles.chapter}>
        <div>
          <span lang="gu" className={styles.gujarati}>લેખાવહી</span>
          <h2>Two words, one account book</h2>
        </div>
        <div>
          <p>
            For generations, Indian traders kept a <em>vahi</em> at the counter.
            A sale on credit went into the book alongside the customer’s name.
            When the customer came back to pay, the trader could find the original entry.
          </p>
          <dl className={styles.words}>
            <div>
              <dt>Lekha <span lang="gu">લેખા</span></dt>
              <dd>A record of a transaction, such as a sale or a payment.</dd>
            </div>
            <div>
              <dt>Vahi <span lang="gu">વહી</span></dt>
              <dd>The account book that holds those records together.</dd>
            </div>
          </dl>
        </div>
      </section>

      <section id="emblem" className={styles.chapter}>
        <div>
          <h2>Why a book looks like a plant</h2>
          <BrandMark />
        </div>
        <div>
          <p>Two leaves open like the pages of a ledger. A seed rises between them.</p>
          <dl className={styles.meanings}>
            <div>
              <dt>Forest green <span>Foundation</span></dt>
              <dd>Keeping an accurate record gives both sides the same starting point when they settle a bill.</dd>
            </div>
            <div>
              <dt>Jade <span>Growth</span></dt>
              <dd>Knowing what has sold and what remains in stock helps you decide when to order more.</dd>
            </div>
            <div>
              <dt>Gold <span>Prosperity</span></dt>
              <dd>The seed represents what a business can build when customers and suppliers can rely on each other.</dd>
            </div>
          </dl>
        </div>
      </section>

      <section id="trust" className={styles.verse} aria-labelledby="trust-title">
        <h2 id="trust-title">Trust in trade</h2>
        <figure>
          <blockquote lang="gu">જિહ્વા થકી અસત્ય ન બોલે,<br />પરધન નવ ઝાલે હાથ રે.</blockquote>
          <figcaption>
            <a href="https://gu.wikisource.org/wiki/વૈષ્ણવજન_તો_તેને_રે_કહીયે">
              Narsinh Mehta, <cite>Vaishnav Jan To</cite>, verse 3
            </a>
          </figcaption>
        </figure>
        <p>“Speak no falsehood. Take no wealth that belongs to another.”</p>
        <p>
          At the counter, honesty can be as simple as giving a customer credit for a
          payment they made last week. A clear record lets both people check the amount together.
        </p>
      </section>

      <section id="ledger" className={styles.chapter}>
        <div>
          <h2>How a sale travels through LekhaVahi</h2>
          <p>
            Follow a sample sale to Patel Stores. Open each part of the ledger
            to see how the same transaction affects stock, payments and tax.
          </p>
          <Link href="/#preview">Try the GST estimate</Link>
        </div>
        <div className={styles.tools}>
          {tools.map(({ title, text }, index) => (
            <details key={title} open={index === 0}>
              <summary>{title}<Plus aria-hidden="true" size={22} /></summary>
              <p>{text}</p>
            </details>
          ))}
        </div>
      </section>

      <section id="founder" className={styles.note}>
        <h2>A note from the founder</h2>
        <blockquote>
          <p>I believe independent traders and small business owners deserve tools that help them understand, manage, and grow their businesses with the same confidence as larger companies.</p>
          <p>That belief is why I’m building LekhaVahi. I want it to feel as familiar as opening your account book. You can see what customers owe, what you have in stock, and how your invoices, payments, and GST records fit together.</p>
          <p>My goal is to make the numbers easier to understand so you have more time for the work and the people behind them.</p>
        </blockquote>
        <p className={styles.signature}>Founder, LekhaVahi</p>
        <div className={styles.actions}>
          <AppLink />
          <Link href="/contact">Contact us</Link>
        </div>
      </section>
    </article>
  );
}
