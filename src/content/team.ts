import type { TitledText } from "./types";

export const TEAM_COPY = {
  metaTitle: "Software team for hire | Lindenne",
  metaDescription:
    "The people who make Lindenne’s products can make yours. Build something new, improve a product you have, or add a maker to your team.",
  heroTitle: "Borrow our workshop",
  heroDescription: "The people who make our products can make yours. Bring an idea, a product that needs care, or a team with a gap.",
  servicesTitle: "Three ways to work with us",
  stepsTitle: "How it goes",
  proofTitle: "Made by the same hands",
  proofDescription: "The best way to judge us is to look at what we make for ourselves.",
} as const;

export const SERVICES: readonly TitledText[] = [
  {
    title: "Build it with us",
    description: "A small team takes your idea from sketch to launch.",
  },
  {
    title: "Make it better",
    description: "We take a product you already have and remove what slows it down.",
  },
  {
    title: "Add a maker",
    description: "One of our engineers or designers joins your team.",
  },
];

export const STEPS: readonly TitledText[] = [
  {
    title: "Write to us",
    description: "A few lines are enough. Rough ideas are welcome.",
  },
  {
    title: "Find the real job",
    description: "We ask questions until we both know what matters and what doesn’t.",
  },
  {
    title: "Start small",
    description: "We build the smallest useful piece first, so you can judge the work early.",
  },
  {
    title: "Finish and hand over",
    description: "We go on in short steps. At the end, the work and the code are yours.",
  },
];
