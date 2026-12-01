import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Scene from "@/components/Scene";
import Reader from "@/components/Reader";
import { getStory, stories, themeVars } from "@/lib/stories";

export function generateStaticParams() {
  return stories.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata(props: PageProps<"/stories/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const story = getStory(slug);
  return story ? { title: story.title, description: story.blurb } : {};
}

export default async function StoryPage(props: PageProps<"/stories/[slug]">) {
  const { slug } = await props.params;
  const story = getStory(slug);
  if (!story) notFound();

  const next = stories[(stories.indexOf(story) + 1) % stories.length];

  return (
    <main style={themeVars(story.theme)} className="mx-auto max-w-4xl px-4 pt-5 sm:px-5 sm:pt-8">
      <Link href="/#stories" className="-ml-2 inline-block rounded-full px-2 py-2 text-sm font-bold text-ink/60 hover:text-ink">
        ← All stories
      </Link>

      <h1 className="mt-2 font-display text-3xl leading-tight font-bold sm:mt-4 sm:text-5xl">{story.title}</h1>
      <p className="mt-2 text-sm text-ink/70 sm:text-base">
        Starring <strong className="text-ink">{story.character.name}</strong> · Ages {story.ages} · {story.minutes} min read
      </p>

      <Scene story={story} className="mt-5 aspect-[4/3] rounded-3xl border-4 sm:mt-6 sm:aspect-[16/9] sm:rounded-[2rem] border-white shadow-xl" />

      <Reader pages={story.pages} lesson={story.lesson} />

      <Link
        href={`/stories/${next.slug}`}
        className="mt-8 flex items-center justify-between gap-4 rounded-3xl bg-white p-5 sm:mt-10 shadow-sm transition hover:shadow-lg"
      >
        <span>
          <span className="block text-xs font-extrabold uppercase tracking-wider text-ink/50">Up next</span>
          <span className="font-display text-xl font-semibold sm:text-2xl">{next.title}</span>
        </span>
        <span className="font-display text-3xl text-coral">→</span>
      </Link>
    </main>
  );
}
