export type Exercise = {
  slug: string;
  title: string;
  duration: string;
  description: string;
  source: { work: string; chapter: string; label: string };
  fields: { key: string; label: string; prompt: string }[];
};
export const EXERCISES: Exercise[] = [
  {
    slug: "morning",
    title: "Morning Preparation",
    duration: "5 minutes",
    description:
      "Begin with the day as it may actually be, and decide what kind of person you intend to be within it.",
    source: { work: "meditations", chapter: "2", label: "Meditations 2.1" },
    fields: [
      {
        key: "encounters",
        label: "The day ahead",
        prompt: "What demands or difficult encounters are likely today?",
      },
      {
        key: "virtue",
        label: "A quality to practice",
        prompt: "Where will you need wisdom, justice, courage, or restraint?",
      },
      {
        key: "intention",
        label: "Your intention",
        prompt: "What specific action will you take, even if the day does not go to plan?",
      },
    ],
  },
  {
    slug: "evening",
    title: "Evening Review",
    duration: "5 minutes",
    description:
      "Review the day honestly, without either self-excuse or self-punishment. The aim is correction, not a verdict on your worth.",
    source: { work: "on-anger", chapter: "3-36", label: "On Anger 3.36" },
    fields: [
      {
        key: "well",
        label: "What went well?",
        prompt: "When did your actions match the person you want to become?",
      },
      {
        key: "missed",
        label: "What needs correction?",
        prompt: "What judgment or action would you handle differently?",
      },
      {
        key: "repair",
        label: "What can you repair?",
        prompt: "Is an apology, a boundary, or a practical correction needed?",
      },
      {
        key: "tomorrow",
        label: "Tomorrow’s practice",
        prompt: "Choose one small adjustment for tomorrow.",
      },
    ],
  },
  {
    slug: "control",
    title: "What Depends on You",
    duration: "10 minutes",
    description:
      "Distinguish your judgments, intentions, and choices from outcomes you cannot guarantee. Influence is real; responsibility does not require certainty.",
    source: { work: "enchiridion", chapter: "1", label: "Enchiridion 1" },
    fields: [
      {
        key: "situation",
        label: "The situation",
        prompt: "Describe the concern in concrete terms, without a verdict about yourself.",
      },
      {
        key: "action",
        label: "Your next appropriate action",
        prompt: "What will you do? What outcome will you pursue without demanding that it occur?",
      },
    ],
  },
  {
    slug: "premeditation",
    title: "Preparing for Adversity",
    duration: "7 minutes",
    description:
      "Consider one plausible difficulty, prepare a proportionate response, then return to the present. Stop if the exercise intensifies anxiety; this is not a substitute for mental-health care.",
    source: { work: "enchiridion", chapter: "4", label: "Enchiridion 4" },
    fields: [
      {
        key: "plan",
        label: "Your plan",
        prompt: "What worthwhile action or event are you preparing for?",
      },
      {
        key: "difficulty",
        label: "One plausible difficulty",
        prompt: "Name a realistic disruption, not every imaginable catastrophe.",
      },
      {
        key: "prevention",
        label: "Preparation",
        prompt: "What reasonable precaution can you take?",
      },
      {
        key: "response",
        label: "If it happens",
        prompt: "What resources, people, and choices would help you respond?",
      },
      {
        key: "return",
        label: "Return to today",
        prompt: "What useful action can you take now, before setting this concern aside?",
      },
    ],
  },
  {
    slug: "view-from-above",
    title: "The View from Above",
    duration: "6 minutes",
    description:
      "Widen your perspective without minimizing your responsibilities. Marcus’ changes of scale invite a less self-centered view, not the belief that your life does not matter.",
    source: { work: "meditations", chapter: "7", label: "Meditations 7.48" },
    fields: [
      { key: "concern", label: "From here", prompt: "What currently fills your attention?" },
      {
        key: "wider",
        label: "A wider view",
        prompt: "How might other people involved see this situation?",
      },
      {
        key: "whole",
        label: "Your place in the whole",
        prompt: "What shared human need or larger responsibility becomes visible?",
      },
      {
        key: "return",
        label: "Back on the ground",
        prompt: "What compassionate, proportionate action will you take?",
      },
    ],
  },
];
export const PERSPECTIVES = [
  {
    title: "The room",
    text: "Notice your breathing and the space around you. Let the concern be present without making it the whole of your attention.",
  },
  {
    title: "The neighborhood",
    text: "Imagine the people nearby going about their lives. Each carries concerns you cannot see. Your situation belongs to a wider human setting.",
  },
  {
    title: "The world",
    text: "Consider the many communities sharing this day: people caring, working, resting, and grieving. What connects your experience to theirs?",
  },
  {
    title: "The passage of time",
    text: "Place this moment within the years before and after it. What deserves your care now? What can be given less weight?",
  },
  {
    title: "Return",
    text: "Come back to the room. Perspective does not remove your duties. Choose one kind, just, and practical action within reach.",
  },
];
