import Link from "next/link";
import Scene from "@/components/Scene";
import Character from "@/components/Character";
import { stories, themeVars } from "@/lib/stories";

const values = [
  { title: "Imagination", color: "bg-lilac", text: "Worlds with sparkle-breathing dragons and stars that fall into the grass." },
  { title: "Creativity", color: "bg-sun", text: "Characters who solve problems with paintbrushes, songs, and big ideas." },
  { title: "Kindness", color: "bg-mint", text: "Every tale ends with a gentle lesson about caring, sharing, and courage." },
];

export default function Home() {
  const [featured] = stories;

  return (
    <main>
      {/* Hero */}
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 pt-12 pb-16 md:grid-cols-2 md:pt-20">
        <div className="motion-safe:animate-pop">
          <p className="mb-4 inline-block rounded-full bg-sun/40 px-4 py-1 text-sm font-extrabold uppercase tracking-wider">
            Animated stories for little dreamers
          </p>
          <h1 className="font-display text-5xl leading-[1.05] font-bold sm:text-6xl">
            Big adventures,{" "}
            <span className="text-coral">tiny</span> <span className="text-sky">tales</span>.
          </h1>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-ink/75">
            Fun, engaging, and educational stories with lovable characters and meaningful lessons that
            inspire imagination, creativity, and kindness.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href={`/stories/${featured.slug}`}
              className="rounded-full bg-coral px-6 py-3 font-display text-lg font-semibold text-white shadow-[0_4px_0] shadow-coral-dark transition hover:-translate-y-0.5"
            >
              Start a story
            </Link>
            <Link
              href="#stories"
              className="rounded-full border-2 border-ink/15 bg-white px-6 py-3 font-display text-lg font-semibold transition hover:border-ink/30"
            >
              Browse all tales
            </Link>
          </div>
        </div>

        <Link href={`/stories/${featured.slug}`} className="group block">
          <Scene
            story={featured}
            className="aspect-[4/3] rounded-[2rem] border-4 border-white shadow-2xl shadow-lilac/40 transition group-hover:-rotate-1"
          />
          <p className="mt-3 text-center text-sm font-bold text-ink/60">
            Now playing: <span className="text-ink">{featured.title}</span>
          </p>
        </Link>
      </section>

      {/* Stories */}
      <section id="stories" className="scroll-mt-20 bg-white py-16">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="font-display text-4xl font-bold">Story time</h2>
          <p className="mt-2 text-ink/70">Short, read-along adventures — perfect for bedtime or any time.</p>

          <div className="mt-10 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {stories.map((story) => (
              <Link
                key={story.slug}
                href={`/stories/${story.slug}`}
                style={themeVars(story.theme)}
                className="group overflow-hidden rounded-3xl border-2 border-ink/10 bg-cream transition hover:-translate-y-1 hover:shadow-xl"
              >
                <Scene story={story} className="aspect-[16/10]" />
                <div className="p-5">
                  <div className="flex flex-wrap gap-2 text-xs font-extrabold uppercase tracking-wide">
                    <span className="rounded-full bg-(--accent)/35 px-2.5 py-1">
                      {story.value}
                    </span>
                    <span className="rounded-full bg-ink/5 px-2.5 py-1">Ages {story.ages}</span>
                    <span className="rounded-full bg-ink/5 px-2.5 py-1">{story.minutes} min</span>
                  </div>
                  <h3 className="mt-3 font-display text-2xl font-semibold group-hover:text-coral">{story.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink/70">{story.blurb}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Characters */}
      <section id="characters" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-16">
        <h2 className="font-display text-4xl font-bold">Meet the friends</h2>
        <p className="mt-2 text-ink/70">Every tale has a hero you&apos;ll want to hug.</p>
        <div className="mt-10 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-6">
          {stories.map((story) => (
            <Link
              key={story.slug}
              href={`/stories/${story.slug}`}
              style={themeVars(story.theme)}
              className="flex flex-col items-center rounded-3xl bg-white p-4 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="grid size-24 place-items-center rounded-full bg-(--sky)/40">
                <Character kind={story.character.kind} className="size-20" />
              </div>
              <p className="mt-3 font-display text-xl font-semibold">{story.character.name}</p>
              <p className="text-xs font-bold text-ink/60">{story.character.trait}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Lessons */}
      <section id="lessons" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-8">
        <div className="rounded-[2rem] bg-ink px-6 py-12 text-cream sm:px-12">
          <h2 className="font-display text-4xl font-bold">Stories with heart</h2>
          <p className="mt-2 max-w-xl text-cream/75">
            Behind every giggle is a little lesson — gently woven in, never preachy.
          </p>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {values.map((v) => (
              <div key={v.title} className="rounded-3xl bg-cream/5 p-6 ring-1 ring-cream/10">
                <span className={`block h-2 w-12 rounded-full ${v.color}`} />
                <h3 className="mt-4 font-display text-2xl font-semibold">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-cream/75">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
