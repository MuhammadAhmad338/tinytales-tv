import type { CSSProperties } from "react";

export type CharacterKind = "owl" | "turtle" | "fox" | "whale" | "bunny" | "dragon";

export type Story = {
  slug: string;
  title: string;
  blurb: string;
  character: { name: string; kind: CharacterKind; trait: string };
  ages: string;
  minutes: number;
  lesson: string;
  value: "Kindness" | "Courage" | "Creativity" | "Imagination" | "Sharing" | "Friendship";
  /** Tailwind-free colors so the SVG scenes can use them directly */
  theme: { sky: string; ground: string; body: string; accent: string };
  pages: string[];
};

export const stories: Story[] = [
  {
    slug: "luna-and-the-lost-star",
    title: "Luna and the Lost Star",
    blurb: "A sleepy owl finds a tiny star that tumbled out of the sky — and only she can help it home.",
    character: { name: "Luna", kind: "owl", trait: "Curious night-flyer" },
    ages: "3–6",
    minutes: 4,
    lesson: "When we help someone find their way, we shine a little brighter too.",
    value: "Kindness",
    theme: { sky: "#2b2d6e", ground: "#3d4a8f", body: "#b48ee0", accent: "#ffd166" },
    pages: [
      "High in the old oak tree lived Luna, a little owl who loved the night more than anything.",
      "One evening, something went *plink!* in the grass below. It was a tiny star, blinking and crying soft silver tears.",
      "\"I fell from the sky,\" sniffled the star. \"And now I can't find my way back up.\"",
      "Luna puffed out her feathers. \"Hold on tight,\" she said. \"I know the night sky like the back of my wing.\"",
      "Up, up they flew — past the sleepy clouds, past the smiling moon — until they found a little gap among the stars.",
      "The star snuggled into place and glowed brighter than ever. And every night after, it twinkled just for Luna.",
    ],
  },
  {
    slug: "pip-the-brave-little-turtle",
    title: "Pip the Brave Little Turtle",
    blurb: "Pip is the smallest turtle on the beach. Can he be brave enough to reach the big blue sea?",
    character: { name: "Pip", kind: "turtle", trait: "Small but mighty" },
    ages: "3–7",
    minutes: 5,
    lesson: "Being brave doesn't mean you aren't scared — it means you keep going anyway.",
    value: "Courage",
    theme: { sky: "#8fd3f4", ground: "#f6d89b", body: "#6cc28a", accent: "#2e8b6e" },
    pages: [
      "On a warm sandy beach, a tiny turtle named Pip wiggled out of his shell for the very first time.",
      "All his brothers and sisters raced toward the sea. But Pip's legs were short, and the waves looked so very big.",
      "\"What if I'm too small?\" Pip whispered. A friendly crab clicked her claws. \"Big journeys start with little steps.\"",
      "So Pip took one step. Then another. A seagull swooped, but Pip tucked in his head and kept on going.",
      "At last, cool water tickled his toes. A wave lifted him gently, like a hug from the ocean.",
      "Pip swam out into the shimmering blue, the bravest little turtle the beach had ever seen.",
    ],
  },
  {
    slug: "fern-finds-her-colors",
    title: "Fern Finds Her Colors",
    blurb: "When the forest turns gray, a little fox with a paintbrush tail decides to bring the colors back.",
    character: { name: "Fern", kind: "fox", trait: "Painter of the forest" },
    ages: "4–8",
    minutes: 5,
    lesson: "Your imagination can turn an ordinary day into something wonderful.",
    value: "Creativity",
    theme: { sky: "#ffe3c4", ground: "#a7d37a", body: "#f08a4b", accent: "#ff5d8f" },
    pages: [
      "Fern the fox had a fluffy tail that she liked to dip in berry juice and swish across big flat stones.",
      "One morning, a gloomy fog rolled in, and the whole forest turned gray — the flowers, the leaves, even the birds.",
      "\"Someone should fix this,\" said Fern. Then she smiled. \"Maybe that someone is me!\"",
      "She mixed blueberries for the sky, dandelions for the sun, and raspberries for the roses.",
      "Swish! Swash! With every flick of her tail, the forest burst back into color. The animals cheered.",
      "From that day on, whenever a day felt gray, the forest friends knew exactly whose door to knock on.",
    ],
  },
  {
    slug: "the-whale-who-sang-softly",
    title: "The Whale Who Sang Softly",
    blurb: "Marlo's song is the quietest in the ocean — until one day, quiet is exactly what a friend needs.",
    character: { name: "Marlo", kind: "whale", trait: "Gentle singer" },
    ages: "3–7",
    minutes: 4,
    lesson: "Gentle voices matter. Sometimes listening is the kindest thing you can do.",
    value: "Friendship",
    theme: { sky: "#5ec4e8", ground: "#2a7fb8", body: "#7aa8e8", accent: "#c7f0ff" },
    pages: [
      "Deep in the blue lived Marlo, a young whale whose song was soft as a bubble.",
      "The other whales sang loud, booming songs that rolled across the waves. Marlo wished his voice could be big too.",
      "One day he found a baby seal hiding behind a rock, shaking. \"The loud noises scare me,\" she whispered.",
      "Marlo floated close and hummed his quiet little song. Slowly, the seal stopped shaking and began to smile.",
      "\"Your song is my favorite,\" she said. \"It sounds like a lullaby.\"",
      "Marlo never wished for a louder voice again. His soft song was just right — and it made the best friends.",
    ],
  },
  {
    slug: "bennys-big-share",
    title: "Benny's Big Share",
    blurb: "Benny Bunny grew the biggest carrot in the garden. Now he has to decide what to do with it.",
    character: { name: "Benny", kind: "bunny", trait: "Happy gardener" },
    ages: "2–6",
    minutes: 3,
    lesson: "Sharing turns one good thing into many happy moments.",
    value: "Sharing",
    theme: { sky: "#cdeefd", ground: "#9bd67d", body: "#f3e9e1", accent: "#ff9f43" },
    pages: [
      "Benny Bunny watered his garden every single day, and one morning he found the biggest carrot ever.",
      "\"It's all mine!\" Benny said, hugging it tight. It was so big he could barely hop.",
      "On his way home he passed Squirrel, Hedgehog, and Mouse, who all looked very hungry.",
      "Benny looked at his giant carrot. Then he looked at his friends. His tummy felt a funny kind of flutter.",
      "\"Who wants carrot soup?\" he shouted. Soon everyone was stirring, laughing, and slurping together.",
      "Benny had a smaller bowl than he planned — but the biggest smile in the whole meadow.",
    ],
  },
  {
    slug: "ember-the-tiny-dragon",
    title: "Ember the Tiny Dragon",
    blurb: "Ember can only puff out sparkles, not fire. But sparkles might be just what the village needs.",
    character: { name: "Ember", kind: "dragon", trait: "Sparkle-breather" },
    ages: "4–8",
    minutes: 5,
    lesson: "What makes you different is often what makes you special.",
    value: "Imagination",
    theme: { sky: "#ffd6e8", ground: "#c2a8f0", body: "#7fd1b9", accent: "#ffcf5c" },
    pages: [
      "In a cave on Cloudberry Hill lived Ember, a dragon no bigger than a teapot.",
      "All the other dragons breathed great roaring flames. When Ember tried, out came… sparkles. Pink ones.",
      "\"Real dragons don't sparkle,\" Ember sighed, and hid away in her cave.",
      "But that night, a storm knocked out every lantern in the village below. Children were frightened of the dark.",
      "Ember flew down and puffed. Sparkles drifted through the streets like glowing snow, lighting every path home.",
      "Now, every year, the village holds a Sparkle Festival — and the guest of honor is a teapot-sized dragon.",
    ],
  },
];

/**
 * Exposes a story's palette as CSS variables so Tailwind utilities like
 * `bg-(--sky)` or `fill-(--body)` can use it.
 */
export function themeVars(theme: Story["theme"]) {
  return {
    "--sky": theme.sky,
    "--ground": theme.ground,
    "--body": theme.body,
    "--accent": theme.accent,
  } as CSSProperties;
}

export function getStory(slug: string) {
  return stories.find((s) => s.slug === slug);
}
