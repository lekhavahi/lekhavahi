import type { Metadata } from "next";
import localFont from "next/font/local";
import { LanguageProvider } from "./i18n/language";
import { SiteFrame } from "./site-frame";
import "./globals.css";

const manrope = localFont({
  src: "./fonts/manrope-latin.woff2",
  variable: "--manrope",
  weight: "400 800",
});

const gujarati = localFont({
  src: "./fonts/noto-sans-gujarati.woff2",
  variable: "--gujarati",
  weight: "400 700",
  preload: false,
});

const hindi = localFont({
  src: "../node_modules/@fontsource-variable/noto-sans-devanagari/files/noto-sans-devanagari-devanagari-wght-normal.woff2",
  variable: "--hindi",
  weight: "100 900",
  preload: false,
});

const fraunces = localFont({
  src: [
    {
      path: "../node_modules/@fontsource-variable/fraunces/files/fraunces-latin-full-normal.woff2",
      weight: "100 900",
      style: "normal",
    },
    {
      path: "../node_modules/@fontsource-variable/fraunces/files/fraunces-latin-full-italic.woff2",
      weight: "100 900",
      style: "italic",
    },
  ],
  variable: "--fraunces",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://lekhavahi.in"),
  alternates: {
    canonical: "/",
  },
  title: "LekhaVahi | Bookkeeping for Indian businesses",
  description:
    "Create invoices, track payments and stock, and review GST for your business in one digital vahi.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-IN"
      className={`${manrope.variable} ${fraunces.variable} ${gujarati.variable} ${hindi.variable}`}
    >
      <body>
        <LanguageProvider>
          <SiteFrame>{children}</SiteFrame>
        </LanguageProvider>
      </body>
    </html>
  );
}
