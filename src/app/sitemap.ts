import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";
import { DURATIONS, WORD_PAGES } from "@/lib/seo-pages";
const paths = ["/", "/words-to-minutes", "/speech-time-calculator", "/hook-length-checker", "/caption-counter", "/elevator-pitch-timer", "/speech-pace-test", "/tiktok-script-timer", "/youtube-shorts-script-length", "/instagram-reels-script-timer", "/presentation-timer", "/guides", "/about", "/privacy", "/terms", "/contact"];
export default function sitemap(): MetadataRoute.Sitemap {
  const extra = [...DURATIONS.map((d) => `/words-for/${d.slug}`), ...WORD_PAGES.map((w) => `/how-long-to-say/${w.slug}`)];
  return [...paths, ...extra].map((p) => ({ url: `${SITE.url}${p}`, changeFrequency: "monthly", priority: p === "/" ? 1 : extra.includes(p) ? 0.6 : 0.7 }));
}
