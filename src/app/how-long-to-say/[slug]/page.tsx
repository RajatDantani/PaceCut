import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContentGaugeTool } from "@/components/ContentGaugeTool";
import { AdSlot } from "@/components/AdSlot";
import { Faq, RelatedTools } from "@/components/Shell";
import { SPEEDS, WORD_PAGES, getWordsPage, humanTime, wordsNumbers } from "@/lib/seo-pages";

export function generateStaticParams() {
  return WORD_PAGES.map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const w = getWordsPage(slug);
  if (!w) notFound();
  const n = wordsNumbers(w.words);
  return {
    title: `How Long Does It Take to Say ${w.words.toLocaleString("en-US")} Words? (${n.normalLabel} at 150 WPM)`,
    description: `${w.words.toLocaleString("en-US")} words take about ${humanTime(n.normal)} to say at a normal pace. See the time at slow and fast speeds, and time your own script free.`,
    alternates: { canonical: `/how-long-to-say/${w.slug}` },
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const w = getWordsPage(slug);
  if (!w) notFound();
  const n = wordsNumbers(w.words);
  const num = w.words.toLocaleString("en-US");
  const idx = WORD_PAGES.findIndex((x) => x.slug === w.slug);
  const prev = WORD_PAGES[idx - 1];
  const next = WORD_PAGES[idx + 1];
  const times = [n.slow, n.normal, n.fast];
  const faq = [
    { q: `How long does it take to say ${num} words?`, a: `About ${humanTime(n.normal)} at a normal speaking speed of 150 words per minute. Slow speech takes ${humanTime(n.slow)} and fast speech ${humanTime(n.fast)}.` },
    { q: `How long does it take to read ${num} words silently?`, a: `Most adults read silently at about 200 to 250 words per minute, so ${num} words takes roughly ${humanTime(n.silent)} silently. Reading aloud is slower than silent reading.` },
    { q: `How many pages is ${num} words?`, a: `About ${n.pages} double-spaced page${n.pages > 1 ? "s" : ""}, using the common rule of thumb of 250 words per page.` },
    { q: "Do pauses make it longer?", a: `Yes. Pauses after commas and full stops add several percent to the total, so a script of ${num} words can run a little longer than ${n.normalLabel}. The timer above includes pauses.` },
  ];
  return (
    <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-8">
      <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">How Long Does It Take to Say {num} Words?</h1>
      <p className="mt-3 text-lg text-muted">
        At a normal speaking speed of 150 words per minute, {num} words take about <strong className="text-foreground">{humanTime(n.normal)}</strong> ({n.normalLabel}). Slow, clear speech takes {n.slowLabel} and fast speech {n.fastLabel}.
      </p>
      <p className="mt-2 inline-block rounded-full border border-border px-3 py-1 text-sm font-semibold">🔒 Your script never leaves your device.</p>

      <section className="mt-6">
        <h2 className="text-xl font-bold">Speaking time for {num} words</h2>
        <div className="card mt-3 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead><tr className="text-muted"><th className="py-2 pr-4">Speaking speed</th><th className="py-2 pr-4">Words per minute</th><th className="py-2">Time for {num} words</th></tr></thead>
            <tbody>
              {SPEEDS.map((s, i) => (
                <tr key={s.id} className="border-t border-border">
                  <td className="py-2 pr-4 font-medium">{s.label}</td>
                  <td className="py-2 pr-4 tabular-nums">{s.wpm}</td>
                  <td className="py-2 font-bold tabular-nums">{humanTime(times[i])}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-8">
        <h2 className="text-xl font-bold">Time your own script</h2>
        <p className="mt-1 text-muted">Paste your text and see the real time, with pauses, and the exact word where a limit cuts it off.</p>
        <div className="mt-3"><ContentGaugeTool initialSeconds={n.toolSeconds} initialPresetId="custom" /></div>
      </section>
      <AdSlot id={`how-long-${w.slug}`} />

      <article className="prose-pc">
        <h2>What {num} words is good for</h2>
        <p>{num} words is about the right size for {w.use}. {w.tip}</p>
        <p>On paper, {num} words is roughly {n.pages} double-spaced page{n.pages > 1 ? "s" : ""}. Read silently it takes about {n.silentLabel}, but speaking it aloud takes longer because you breathe, pause and emphasize words.</p>
        <h2>How the time is calculated</h2>
        <p>Speaking time is words divided by words per minute. For {num} words at 150 WPM, that is {num} ÷ 150 = {(w.words / 150).toFixed(2)} minutes. Your own speed may differ, so measure it with the <Link href="/speech-pace-test">speech pace test</Link>, then use the <Link href="/words-to-minutes">words to minutes calculator</Link> for any other length.</p>
      </article>

      <Faq items={faq} />

      <nav className="mt-10" aria-label="Other word counts">
        <h2 className="text-lg font-bold">Other word counts</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {WORD_PAGES.filter((x) => x.slug !== w.slug).map((x) => (
            <Link key={x.slug} href={`/how-long-to-say/${x.slug}`} className="btn !min-h-[36px] !py-1 text-sm">{x.words.toLocaleString("en-US")} words</Link>
          ))}
        </div>
        <p className="mt-3 text-sm text-muted">
          {prev && <Link className="underline" href={`/how-long-to-say/${prev.slug}`}>← {prev.words.toLocaleString("en-US")} words</Link>}
          {prev && next && " · "}
          {next && <Link className="underline" href={`/how-long-to-say/${next.slug}`}>{next.words.toLocaleString("en-US")} words →</Link>}
        </p>
      </nav>
      <RelatedTools />
    </main>
  );
}
