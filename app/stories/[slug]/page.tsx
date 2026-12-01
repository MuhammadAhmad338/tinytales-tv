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
    <main style={themeVars(story.theme)} className="mx-auto max-w-4xl px-5 pt-8">
      <Link href="/#stories" className="text-sm font-bold text-ink/60 hover:text-ink">
        ← All stories
      </Link>

      <h1 className="mt-4 font-display text-4xl font-bold sm:text-5xl">{story.title}</h1>
      <p className="mt-2 text-ink/70">
        Starring <strong className="text-ink">{story.character.name}</strong> · Ages {story.ages} · {story.minutes} min read
      </p>

      <Scene story={story} className="mt-6 aspect-[16/9] rounded-[2rem] border-4 border-white shadow-xl" />

      <Reader pages={story.pages} lesson={story.lesson} />

      <Link
        href={`/stories/${next.slug}`}
        className="mt-10 flex items-center justify-between rounded-3xl bg-white p-5 shadow-sm transition hover:shadow-lg"
      >
        <span>
          <span className="block text-xs font-extrabold uppercase tracking-wider text-ink/50">Up next</span>
          <span className="font-display text-2xl font-semibold">{next.title}</span>
        </span>
        <span className="font-display text-3xl text-coral">→</span>
      </Link>
    </main>
  );
}
