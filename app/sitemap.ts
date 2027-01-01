import type { MetadataRoute } from "next";

const siteUrl = "https://lekhavahi.in";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl },
    { url: new URL("/pricing", siteUrl).toString() },
    { url: new URL("/our-story", siteUrl).toString() },
    { url: new URL("/contact", siteUrl).toString() },
    { url: new URL("/support", siteUrl).toString() },
  ];
}
