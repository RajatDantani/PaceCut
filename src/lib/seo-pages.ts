import { formatDuration, wordsForDuration } from "./engine";

export const SPEEDS = [
  { id: "slow", label: "Slow and clear", wpm: 120 },
  { id: "normal", label: "Normal conversation", wpm: 150 },
  { id: "fast", label: "Fast and energetic", wpm: 180 },
] as const;

// ---------- "How many words is X" (by duration) ----------
type DurationSeed = { seconds: number; use: string; tip: string };

const DURATION_SEEDS: DurationSeed[] = [
  { seconds: 10, use: "a punchy hook, a caption read-out or a single idea in a Story", tip: "Ten seconds leaves room for one sentence and a breath, so cut every word that does not carry the point." },
  { seconds: 15, use: "a short TikTok or Reel, a quick intro or a tight ad tagline", tip: "Fifteen seconds suits one claim and one proof point. Put the payoff in the first line." },
  { seconds: 20, use: "a Story sequence, a short product teaser or a spoken ad bumper", tip: "At twenty seconds you can state a problem and a fix, but there is no room for a warm-up." },
  { seconds: 30, use: "a radio or podcast ad read, a short Reel or a quick explainer", tip: "Thirty seconds is the classic ad length. Aim for one message and a single call to action." },
  { seconds: 45, use: "a short-form video with a hook, one tip and a call to action", tip: "Forty-five seconds works well when you split it into a hook, a body and a close." },
  { seconds: 60, use: "a TikTok, a YouTube Short, a one-minute elevator pitch or a short voiceover", tip: "A full minute lets you tell a mini story, but most viewers drop off if the first three seconds are slow." },
  { seconds: 90, use: "an Instagram Reel at its length limit, a product demo clip or an extended pitch", tip: "Ninety seconds is long for short-form video, so give every ten seconds a new beat or visual." },
  { seconds: 120, use: "a short speech, a toast, a longer explainer or an interview answer", tip: "Two minutes is plenty for an opening, two supporting points and a closing line." },
  { seconds: 180, use: "a lightning talk, a wedding toast, a class announcement or a short video essay intro", tip: "Three minutes is where listeners need structure, so tell them how many points you will make." },
  { seconds: 240, use: "a short presentation segment, a speech introduction or a short story", tip: "Four minutes allows an example for each point, but rehearse it once with a timer." },
  { seconds: 300, use: "a lightning talk, a class presentation, a graduation or retirement speech or a pitch", tip: "Five minutes is the most common time limit for student talks and pitch slots, so go in with a script that fits." },
  { seconds: 360, use: "a short keynote opening, a longer pitch or a short sermon introduction", tip: "Six minutes works best split into three two-minute parts you can practice one by one." },
  { seconds: 420, use: "a medium presentation, a conference lightning slot or a best man speech", tip: "Seven minutes leaves space for one story and a few facts. Time each section, not just the total." },
  { seconds: 480, use: "a classroom presentation, a conference session or a podcast segment", tip: "Eight minutes goes quickly when you ad-lib, so write the script and check it against the limit." },
  { seconds: 600, use: "a conference talk segment, a class presentation or a long YouTube explainer", tip: "Ten minutes is long enough to lose your place, so mark where each section should end." },
  { seconds: 720, use: "a school presentation, a webinar section or a longer speech", tip: "Twelve minutes of speaking usually needs slides or cue cards, and a time check at the halfway point." },
  { seconds: 900, use: "a short keynote, a TED-style talk section or a webinar", tip: "Fifteen minutes is a common keynote slot. Leave about a minute spare for pauses and audience reactions." },
  { seconds: 1200, use: "a conference session, a TED-style talk or a training segment", tip: "Twenty minutes feels short when you speak, so plan for questions or slow slides that eat time." },
  { seconds: 1800, use: "a full lecture segment, a sermon, a keynote or a long podcast monologue", tip: "Thirty minutes is a lot of script. Break it into sections of five to seven minutes and time each." },
  { seconds: 3600, use: "a full lecture, a long keynote or a workshop", tip: "An hour of continuous speech is rarely scripted word for word, so use this number to plan sections." },
];

export type DurationPage = {
  slug: string;
  seconds: number;
  label: string;
  use: string;
  tip: string;
};

export function durationLabel(sec: number): string {
  if (sec < 60) return `${sec} seconds`;
  if (sec === 60) return "1 minute";
  if (sec === 90) return "90 seconds";
  const m = sec / 60;
  return `${m} minutes`;
}

export function durationSlug(sec: number): string {
  if (sec < 60) return `${sec}-seconds`;
  if (sec === 60) return "1-minute";
  if (sec === 90) return "90-seconds";
  return `${sec / 60}-minutes`;
}

export const DURATIONS: DurationPage[] = DURATION_SEEDS.map((d) => ({
  slug: durationSlug(d.seconds),
  seconds: d.seconds,
  label: durationLabel(d.seconds),
  use: d.use,
  tip: d.tip,
}));

export function getDuration(slug: string): DurationPage | undefined {
  return DURATIONS.find((d) => d.slug === slug);
}

export function durationNumbers(sec: number) {
  const slow = wordsForDuration(sec, 120);
  const normal = wordsForDuration(sec, 150);
  const fast = wordsForDuration(sec, 180);
  const withPauses = Math.round(normal * 0.92);
  const sentences = Math.max(1, Math.round(normal / 17));
  return { slow, normal, fast, withPauses, sentences };
}

// ---------- "How long does it take to say X words" (by word count) ----------
type WordSeed = { words: number; use: string; tip: string };

const WORD_SEEDS: WordSeed[] = [
  { words: 100, use: "a short intro, an ad read or a few sentences of voiceover", tip: "One hundred words is roughly six or seven sentences, so every line has to earn its place." },
  { words: 150, use: "a one-minute video script, a short pitch or a brief announcement", tip: "One hundred fifty words is the usual size of a one-minute script at a conversational pace." },
  { words: 200, use: "a short speech opening, a product explainer or a longer voiceover", tip: "Two hundred words fits a quick story plus a point, but it does not fit a long introduction." },
  { words: 250, use: "a one-page double-spaced script, a short toast or a podcast ad", tip: "Two hundred fifty words is about one double-spaced page, a handy way to size a script on paper." },
  { words: 300, use: "a two-minute talk, a short wedding toast or a long ad script", tip: "Three hundred words is enough for an opening, two points and a close." },
  { words: 400, use: "a short speech, a video essay intro or a longer interview answer", tip: "At four hundred words, split the script into three blocks so you can see where time is going." },
  { words: 500, use: "a three-minute speech, a short sermon opening or a class presentation", tip: "Five hundred words is a common essay length. Read it aloud once, because it takes longer than most people expect." },
  { words: 600, use: "a four-minute talk, a toast or a short presentation", tip: "Six hundred words is close to four minutes at a normal speed, which suits many class speeches." },
  { words: 750, use: "a five-minute speech or a lightning talk", tip: "Seven hundred fifty words is the standard answer for a five-minute speech at 150 words per minute." },
  { words: 800, use: "a five-minute presentation, a short keynote or a podcast monologue", tip: "Eight hundred words takes a little over five minutes, so trim it if your slot is exactly five." },
  { words: 1000, use: "a seven-minute talk, a blog post read aloud or a longer presentation", tip: "A thousand-word blog post takes about seven minutes to read aloud, nearly twice as long as many people guess." },
  { words: 1200, use: "an eight-minute talk, a longer essay or a sermon", tip: "At twelve hundred words, write in short sentences so you do not run out of breath." },
  { words: 1500, use: "a ten-minute talk, a keynote segment or a long article read aloud", tip: "Fifteen hundred words is roughly ten minutes of continuous speech, so plan for a sip of water." },
  { words: 2000, use: "a thirteen-minute talk, a short lecture or a long video script", tip: "Two thousand words is a lot for one take. Record it in sections and time each one." },
  { words: 2500, use: "a seventeen-minute talk, a long keynote or a short lecture", tip: "Twenty-five hundred words fits a TED-style slot, with room for pauses if you trim a little." },
  { words: 3000, use: "a twenty-minute talk, a lecture segment or a long podcast script", tip: "Three thousand words is twenty minutes at a normal pace, so rehearse with a timer." },
  { words: 5000, use: "a thirty-three minute lecture, a long sermon or a video documentary script", tip: "Five thousand words is more than half an hour of speaking, so break it into chapters." },
  { words: 10000, use: "a full-length audio lecture, a long audiobook chapter or a very long video", tip: "Ten thousand words is over an hour of speech. Use this number for planning, not for a single script." },
];

export type WordsPage = {
  slug: string;
  words: number;
  use: string;
  tip: string;
};

export const WORD_PAGES: WordsPage[] = WORD_SEEDS.map((w) => ({
  slug: `${w.words}-words`,
  words: w.words,
  use: w.use,
  tip: w.tip,
}));

export function getWordsPage(slug: string): WordsPage | undefined {
  return WORD_PAGES.find((w) => w.slug === slug);
}

export function wordsNumbers(words: number) {
  const t = (wpm: number) => (words / wpm) * 60;
  const slow = t(120);
  const normal = t(150);
  const fast = t(180);
  const toolSeconds = Math.max(10, Math.min(7200, Math.round(normal / 5) * 5));
  const pages = Math.max(1, Math.round(words / 250));
  const silent = (words / 230) * 60;
  return {
    slow, normal, fast, toolSeconds, pages, silent,
    slowLabel: formatDuration(slow),
    normalLabel: formatDuration(normal),
    fastLabel: formatDuration(fast),
    silentLabel: formatDuration(silent),
  };
}

export function humanTime(seconds: number): string {
  const s = Math.round(seconds);
  if (s < 90) return `${s} seconds`;
  const m = Math.floor(s / 60);
  const r = s % 60;
  if (m >= 60) {
    const h = Math.floor(m / 60);
    const mm = m % 60;
    return mm ? `${h} hour${h > 1 ? "s" : ""} ${mm} minutes` : `${h} hour${h > 1 ? "s" : ""}`;
  }
  return r ? `${m} minutes ${r} seconds` : `${m} minutes`;
}

export function titleCase(label: string): string {
  return label.replace(/\b[a-z]/g, (c) => c.toUpperCase());
}
