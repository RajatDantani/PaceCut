import Link from "next/link";
import type { Metadata } from "next";
import { PageShell } from "@/components/Shell";
import { DURATIONS, WORD_PAGES } from "@/lib/seo-pages";

export const metadata: Metadata = {
  title: "Speaking Time and Word Count Guides",
  description: "How many words fit in any speaking time, and how long any word count takes to say. Quick answers for scripts, speeches and videos.",
  alternates: { canonical: "/guides" },
};

export default function Page() {
  return (
    <PageShell title="Speaking Time and Word Count Guides" intro="Quick answers for planning a script, speech or video. Pick a length or a word count.">
      <section>
        <h2 className="text-xl font-bold">How many words fit in…</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {DURATIONS.map((d) => <Link key={d.slug} href={`/words-for/${d.slug}`} className="btn !min-h-[36px] !py-1 text-sm">{d.label}</Link>)}
        </div>
      </section>
      <section className="mt-8">
        <h2 className="text-xl font-bold">How long does it take to say…</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {WORD_PAGES.map((w) => <Link key={w.slug} href={`/how-long-to-say/${w.slug}`} className="btn !min-h-[36px] !py-1 text-sm">{w.words.toLocaleString("en-US")} words</Link>)}
        </div>
      </section>
      <p className="mt-8 text-muted">Have a full script? Paste it into the <Link className="underline" href="/">ContentGauge script timer</Link> to see exactly where your time runs out.</p>
    </PageShell>
  );
}
