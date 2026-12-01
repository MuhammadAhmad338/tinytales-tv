"use client";

import { useCallback, useEffect, useRef, useState } from "react";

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
  const touchStart = useRef<{ x: number; y: number } | null>(null);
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

  function onTouchStart(e: React.TouchEvent) {
    const t = e.touches[0];
    touchStart.current = { x: t.clientX, y: t.clientY };
  }

  function onTouchEnd(e: React.TouchEvent) {
    const start = touchStart.current;
    touchStart.current = null;
    if (!start) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - start.x;
    const dy = t.clientY - start.y;
    // Horizontal swipe only — leave vertical scrolling alone.
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) go(dx < 0 ? 1 : -1);
  }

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
    <section
      className="mt-5 rounded-3xl bg-white p-5 shadow-sm sm:mt-6 sm:rounded-[2rem] sm:p-10"
      aria-live="polite"
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <div key={page} className="min-h-40 motion-safe:animate-pop sm:min-h-32">
        {atLesson ? (
          <>
            <p className="text-xs font-extrabold uppercase tracking-wider text-ink/50">The lesson</p>
            <p className="mt-2 font-display text-xl leading-snug font-semibold sm:text-3xl">
              <span className="rounded-lg bg-(--accent)/35 px-1">{lesson}</span>
            </p>
          </>
        ) : (
          <p className="font-display text-xl leading-relaxed sm:text-3xl">{renderText(text)}</p>
        )}
      </div>

      <div className="mt-6 flex flex-col gap-4 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
        <div className="flex justify-center sm:justify-start" aria-label={`Page ${page + 1} of ${total}`}>
          {Array.from({ length: total }, (_, i) => (
            <button
              key={i}
              onClick={() => { stopSpeaking(); setPage(i); }}
              aria-label={`Go to page ${i + 1}`}
              aria-current={i === page ? "step" : undefined}
              className="group grid h-8 place-items-center px-1"
            >
              <span
                className={`block h-2.5 rounded-full transition-all ${i === page ? "w-8 bg-coral" : "w-2.5 bg-ink/15 group-hover:bg-ink/30"}`}
              />
            </button>
          ))}
        </div>

        <div className="grid grid-cols-[1fr_auto_auto] gap-2 sm:flex">
          <button
            onClick={readAloud}
            className="rounded-full border-2 border-ink/10 px-4 py-2.5 text-sm font-bold whitespace-nowrap sm:py-2 hover:border-ink/25"
          >
            {speaking ? "■ Stop" : "▶ Read to me"}
          </button>
          <button
            onClick={() => go(-1)}
            disabled={page === 0}
            className="rounded-full bg-ink/5 px-4 py-2.5 font-bold sm:py-2 disabled:opacity-40"
          >
            Back
          </button>
          <button
            onClick={() => (atLesson ? setPage(0) : go(1))}
            className="rounded-full bg-coral px-5 py-2.5 font-bold whitespace-nowrap text-white sm:py-2 shadow-[0_3px_0] shadow-coral-dark"
          >
            {atLesson ? "Read again" : "Next"}
          </button>
        </div>
      </div>
    </section>
  );
}
