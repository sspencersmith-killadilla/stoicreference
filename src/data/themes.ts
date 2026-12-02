import { QUOTES, type Quote } from "./quotes";

export type Theme = {
  slug: string;
  title: string;
  description: string;
  tags: string[];
};

export const THEMES: Theme[] = [
  {
    slug: "control",
    title: "What's in Your Control",
    description:
      "The dichotomy of control — the single hinge on which Epictetus rests almost everything. Some things depend on us; most do not. Freedom and serenity follow from telling them apart.",
    tags: ["control", "dichotomy-of-control"],
  },
  {
    slug: "death",
    title: "Mortality",
    description:
      "Stoics return to death not from morbidity but to clarify life. To remember that you will die is to stop postponing being good.",
    tags: ["death"],
  },
  {
    slug: "anger",
    title: "Anger",
    description:
      "Seneca calls anger 'a brief madness.' The Stoic remedy is to interrupt the judgment that fuels it before it hardens into action.",
    tags: ["anger"],
  },
  {
    slug: "adversity",
    title: "Adversity",
    description: "Hardship as the gymnasium of virtue. What stands in the way becomes the way.",
    tags: ["adversity"],
  },
  {
    slug: "virtue",
    title: "Virtue",
    description:
      "For the Stoics there is only one good — virtue — and only one evil — vice. Everything else is preferred or dispreferred, but not decisive.",
    tags: ["virtue"],
  },
  {
    slug: "desire",
    title: "Desire & Wealth",
    description: "Train wanting itself. Possessions, status, and pleasure are weather, not weight.",
    tags: ["desire", "wealth"],
  },
  {
    slug: "time",
    title: "Time",
    description:
      "The only thing that is wholly ours is time — and the only thing we throw away most freely.",
    tags: ["time"],
  },
  {
    slug: "fear",
    title: "Fear & Anxiety",
    description:
      "Most suffering is rehearsal. The Stoic looks at the worst plainly, and finds it smaller than the dread.",
    tags: ["fear", "anxiety"],
  },
  {
    slug: "others",
    title: "Other People",
    description:
      "Begin the day expecting difficult people. Respond from your own character, not theirs.",
    tags: ["others"],
  },
  {
    slug: "fate",
    title: "Fate & Acceptance",
    description:
      "Amor fati — to love what happens. Not passivity, but consent to reality as the ground for action.",
    tags: ["fate"],
  },
  {
    slug: "grief",
    title: "Grief & Loss",
    description:
      "The Stoics do not forbid tears, but they refuse to let sorrow become a second death. Consolation begins with the return of what was never truly ours.",
    tags: ["grief", "loss"],
  },
  {
    slug: "courage",
    title: "Courage",
    description:
      "Stoic courage is not the absence of fear but the refusal to let fear dictate what is honorable. Difficulty reveals what practice has made firm.",
    tags: ["courage", "fear"],
  },
  {
    slug: "friendship",
    title: "Friendship",
    description:
      "The Stoic makes friends carefully, keeps them faithfully, and never mistakes them for possessions. A friend is another self, chosen and cherished.",
    tags: ["friendship", "others"],
  },
  {
    slug: "action",
    title: "Action & Practice",
    description:
      "Philosophy proves itself in deeds, not words. The Stoics judge a person by what they do when the book is closed.",
    tags: ["action"],
  },
  {
    slug: "character",
    title: "Character & Integrity",
    description:
      "Who you are when no one is watching. The Stoics guard their ruling faculty and refuse to sell their self-respect at any price.",
    tags: ["character"],
  },
  {
    slug: "tranquility",
    title: "Tranquility & Peace of Mind",
    description:
      "A calm that does not depend on calm circumstances. Peace of mind follows from wanting rightly and judging clearly.",
    tags: ["tranquility", "contentment"],
  },
  {
    slug: "nature",
    title: "Living in Accord with Nature",
    description:
      "The Stoic goal in a phrase: live in agreement with nature — your own rational nature and the order of the whole.",
    tags: ["nature"],
  },
  {
    slug: "perception",
    title: "Perception & Judgment",
    description:
      "We are disturbed not by things but by our judgments about them. Examine each impression before you give it your assent.",
    tags: ["perception"],
  },
  {
    slug: "philosophy",
    title: "Philosophy as a Way of Life",
    description:
      "For the Stoics philosophy is medicine for the soul and daily training, not a subject to be admired from a distance.",
    tags: ["philosophy"],
  },
  {
    slug: "inner-citadel",
    title: "The Inner Citadel",
    description:
      "There is no retreat quieter than your own mind. Withdraw into it often, renew yourself, and return to your work.",
    tags: ["inner-life"],
  },
  {
    slug: "duty",
    title: "Duty & Social Roles",
    description:
      "Appropriate actions — kathēkonta — follow from our roles as children, parents, friends and citizens. Know your roles and fill them well.",
    tags: ["duty"],
  },
  {
    slug: "present",
    title: "The Present Moment",
    description:
      "The present is the only time we possess. Attend to what is before you, and let go of what is past or not yet here.",
    tags: ["present"],
  },
  {
    slug: "preparation",
    title: "Mental Training & Preparation",
    description:
      "Rehearse hardship before it comes, practise discomfort on purpose, and the blow lands softer when it falls.",
    tags: ["preparation"],
  },
  {
    slug: "cosmopolitanism",
    title: "Cosmopolitanism & World Citizenship",
    description:
      "Every human being is a fellow citizen of the world city. Hierocles asks us to draw the outer circles of humanity ever closer to the centre.",
    tags: ["cosmopolitanism", "equality"],
  },
  {
    slug: "freedom",
    title: "Freedom & Autonomy",
    description:
      "No one is free who is a slave to the body, to fortune or to desire. Stoic freedom is the independence of a mind that wants only what is its own.",
    tags: ["freedom"],
  },
  {
    slug: "justice",
    title: "Justice & Fellowship",
    description:
      "Justice binds human society together. Harm no one, serve the common good, and keep faith even with those who wrong you.",
    tags: ["justice"],
  },
  {
    slug: "gratitude",
    title: "Gratitude & Reverence",
    description:
      "Give thanks for teachers, for kindness received, for the order of the world itself. Seneca devotes a whole treatise to giving and receiving well.",
    tags: ["gratitude"],
  },
  {
    slug: "reason",
    title: "Reason & Wisdom",
    description:
      "Reason is what makes us human and what we share with the divine. Wisdom is knowing what is good, bad and neither — and acting on it.",
    tags: ["reason", "wisdom"],
  },
];

export function getTheme(slug: string) {
  return THEMES.find((t) => t.slug === slug);
}

export function quotesForTheme(theme: Theme): Quote[] {
  return QUOTES.filter((q) => q.themes.some((t) => theme.tags.includes(t)));
}
