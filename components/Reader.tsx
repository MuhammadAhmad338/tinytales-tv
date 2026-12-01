"use client";

import { useCallback, useEffect, useState } from "react";

type Props = { pages: string[]; lesson: string };

/** Renders *word* as emphasis without needing a markdown library. */
function renderText(text: string) {
  return text.split(/(\*[^*]+\*)/g).map((part, i) =>
    part.startsWith("*") ? <em key={i}>{part.slice(1, -1)}</em> : part,
  );
}

export default function Reader({ pages, lesson }: Props) {
  const total = pages.length + 1; // last "page" is the lesson
  const [page, setPage] = useState(0);
  const [speaking, setSpeaking] = useState(false);
  const atLesson = page === pages.length;
  const text = atLesson ? lesson : pages[page];

  const stopSpeaking = useCallback(() => {
    window.speechSynthesis?.cancel();
    setSpeaking(false);
  }, []);

  const go = useCallback(
    (delta: number) => {
      stopSpeaking();
      setPage((p) => Math.min(total - 1, Math.max(0, p + delta)));
    },
    [total, stopSpeaking],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.speechSynthesis?.cancel();
    };
  }, [go]);

  function readAloud() {
    if (!("speechSynthesis" in window)) return;
    if (speaking) return stopSpeaking();
    const u = new SpeechSynthesisUtterance(text.replaceAll("*", ""));
    u.rate = 0.9;
    u.pitch = 1.15;
    u.onend = () => setSpeaking(false);
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(u);
    setSpeaking(true);
  }

  return (
    <section className="mt-6 rounded-[2rem] bg-white p-6 shadow-sm sm:p-10" aria-live="polite">
      <div key={page} className="min-h-32 motion-safe:animate-pop">
        {atLesson ? (
          <>
            <p className="text-xs font-extrabold uppercase tracking-wider text-ink/50">The lesson</p>
            <p className="mt-2 font-display text-2xl leading-snug font-semibold sm:text-3xl">
              <span className="rounded-lg bg-(--accent)/35 px-1">{lesson}</span>
            </p>
          </>
        ) : (
          <p className="font-display text-2xl leading-relaxed sm:text-3xl">{renderText(text)}</p>
        )}
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
        <div className="flex gap-1.5" aria-label={`Page ${page + 1} of ${total}`}>
          {Array.from({ length: total }, (_, i) => (
            <button
              key={i}
              onClick={() => { stopSpeaking(); setPage(i); }}
              aria-label={`Go to page ${i + 1}`}
              className={`h-2.5 rounded-full transition-all ${i === page ? "w-8 bg-coral" : "w-2.5 bg-ink/15 hover:bg-ink/30"}`}
            />
          ))}
        </div>

        <div className="flex gap-2">
          <button
            onClick={readAloud}
            className="rounded-full border-2 border-ink/10 px-4 py-2 text-sm font-bold hover:border-ink/25"
          >
            {speaking ? "■ Stop" : "▶ Read to me"}
          </button>
          <button
            onClick={() => go(-1)}
            disabled={page === 0}
            className="rounded-full bg-ink/5 px-4 py-2 font-bold disabled:opacity-40"
          >
            Back
          </button>
          <button
            onClick={() => (atLesson ? setPage(0) : go(1))}
            className="rounded-full bg-coral px-5 py-2 font-bold text-white shadow-[0_3px_0] shadow-coral-dark"
          >
            {atLesson ? "Read again" : "Next"}
          </button>
        </div>
      </div>
    </section>
  );
}
