import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContentGaugeTool } from "@/components/ContentGaugeTool";
import { AdSlot } from "@/components/AdSlot";
import { Faq, RelatedTools } from "@/components/Shell";
import { DURATIONS, SPEEDS, durationNumbers, getDuration, titleCase } from "@/lib/seo-pages";

export function generateStaticParams() {
  return DURATIONS.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const d = getDuration(slug);
  if (!d) notFound();
  const n = durationNumbers(d.seconds);
  return {
    title: `How Many Words Is ${titleCase(d.label)}? (${n.normal} Words at 150 WPM)`,
    description: `${d.label} of speaking holds about ${n.normal} words at a normal pace, ${n.slow} when slow and ${n.fast} when fast. Check your own script against the limit, free and private.`,
    alternates: { canonical: `/words-for/${d.slug}` },
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const d = getDuration(slug);
  if (!d) notFound();
  const n = durationNumbers(d.seconds);
  const idx = DURATIONS.findIndex((x) => x.slug === d.slug);
  const prev = DURATIONS[idx - 1];
  const next = DURATIONS[idx + 1];
  const faq = [
    { q: `How many words is ${d.label}?`, a: `About ${n.normal} words at a normal speaking speed of 150 words per minute. Slow, clear speech fits about ${n.slow} words and fast speech about ${n.fast}.` },
    { q: `How many words can I say in ${d.label} if I speak fast?`, a: `At 180 words per minute you can say about ${n.fast} words in ${d.label}, but listeners may find it hard to follow, so ${n.normal} words is safer.` },
    { q: `How many sentences is ${d.label} of speaking?`, a: `Roughly ${n.sentences} sentences, assuming an average of 17 words per sentence. Short punchy sentences give you more of them, long ones fewer.` },
    { q: "Do pauses change the word count?", a: `Yes. Natural pauses at commas and full stops reduce the words you can fit by about 8 percent, so aim for roughly ${n.withPauses} words if your script has many short sentences.` },
  ];
  return (
    <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-8">
      <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">How Many Words Is {titleCase(d.label)}?</h1>
      <p className="mt-3 text-lg text-muted">
        At a normal speaking speed of 150 words per minute, {d.label} holds about <strong className="text-foreground">{n.normal} words</strong>. Slow, clear speech fits about {n.slow} words and fast speech about {n.fast}.
      </p>
      <p className="mt-2 inline-block rounded-full border border-border px-3 py-1 text-sm font-semibold">🔒 Your script never leaves your device.</p>

      <section className="mt-6">
        <h2 className="text-xl font-bold">Words in {d.label} at three speeds</h2>
        <div className="card mt-3 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead><tr className="text-muted"><th className="py-2 pr-4">Speaking speed</th><th className="py-2 pr-4">Words per minute</th><th className="py-2">Words in {d.label}</th></tr></thead>
            <tbody>
              {SPEEDS.map((s) => (
                <tr key={s.id} className="border-t border-border">
                  <td className="py-2 pr-4 font-medium">{s.label}</td>
                  <td className="py-2 pr-4 tabular-nums">{s.wpm}</td>
                  <td className="py-2 font-bold tabular-nums">{Math.round((d.seconds / 60) * s.wpm)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-8">
        <h2 className="text-xl font-bold">Check your own script against {d.label}</h2>
        <p className="mt-1 text-muted">Paste your script to see the exact word where {d.label} runs out.</p>
        <div className="mt-3"><ContentGaugeTool initialSeconds={d.seconds} initialPresetId="custom" /></div>
      </section>
      <AdSlot id={`words-for-${d.slug}`} />

      <article className="prose-pc">
        <h2>What fits in {d.label}</h2>
        <p>{d.label[0].toUpperCase() + d.label.slice(1)} is a common length for {d.use}. {d.tip}</p>
        <p>As a rule of thumb, plan on about {n.normal} words, or around {n.sentences} sentences of average length. If your text has lots of commas, full stops and dramatic pauses, assume closer to {n.withPauses} words. The timer above adds those pauses for you automatically.</p>
        <h2>How the number is calculated</h2>
        <p>Speaking time is the word count divided by words per minute. For {d.label}, that is {d.seconds} seconds ÷ 60 × 150 = {n.normal} words. Most people speak between 130 and 160 words per minute in normal conversation, so treat {n.normal} as a good middle estimate and rehearse once with a timer. For longer text, try the <Link href="/words-to-minutes">words to minutes calculator</Link>, or work backwards with the <Link href="/speech-time-calculator">speech time calculator</Link>.</p>
      </article>

      <Faq items={faq} />

      <nav className="mt-10" aria-label="Other lengths">
        <h2 className="text-lg font-bold">Other lengths</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {DURATIONS.filter((x) => x.slug !== d.slug).map((x) => (
            <Link key={x.slug} href={`/words-for/${x.slug}`} className="btn !min-h-[36px] !py-1 text-sm">{x.label}</Link>
          ))}
        </div>
        <p className="mt-3 text-sm text-muted">
          {prev && <Link className="underline" href={`/words-for/${prev.slug}`}>← Words in {prev.label}</Link>}
          {prev && next && " · "}
          {next && <Link className="underline" href={`/words-for/${next.slug}`}>Words in {next.label} →</Link>}
        </p>
      </nav>
      <RelatedTools />
    </main>
  );
}
