export type ReadingStep = {
  title: string;
  work: string;
  chapter: string;
  reading: string;
  context: string;
  prompt: string;
};
export type ReadingGuide = {
  slug: string;
  title: string;
  description: string;
  audience: string;
  steps: ReadingStep[];
};
function step(
  title: string,
  work: string,
  chapter: string,
  reading: string,
  context: string,
  prompt: string,
): ReadingStep {
  return { title, work, chapter, reading, context, prompt };
}
export const GUIDES: ReadingGuide[] = [
  {
    slug: "beginner",
    title: "A 14-Day Introduction",
    audience: "Begin here",
    description:
      "Two weeks of primary-source reading, moving from agency and judgment to social duty and sustained practice. Read at your own pace; a day is a suggested session, not a deadline.",
    steps: [
      step(
        "What depends on you",
        "enchiridion",
        "1",
        "Enchiridion 1",
        "Begin with Epictetus’ distinction between moral agency and external circumstances. Notice what the older translation means by “power.”",
        "What are you trying to guarantee that can only be influenced?",
      ),
      step(
        "Events and judgments",
        "enchiridion",
        "5",
        "Enchiridion 5",
        "Read the distinction between what happens and the judgments we form. This is not a denial of material harm.",
        "Separate one recent event from your interpretation of it.",
      ),
      step(
        "Prepare, with reservation",
        "enchiridion",
        "4",
        "Enchiridion 4",
        "The example of visiting the baths shows how to pursue an ordinary goal without surrendering your character to a disruption.",
        "What difficulty could you anticipate without dwelling on it?",
      ),
      step(
        "Acceptance and action",
        "enchiridion",
        "8",
        "Enchiridion 8",
        "Acceptance concerns what occurs; it does not cancel prevention, justice, or future effort.",
        "What fact can you acknowledge today while still acting responsibly?",
      ),
      step(
        "Roles and relationships",
        "enchiridion",
        "30",
        "Enchiridion 30",
        "Read ancient role-based duties critically. Their historical assumptions are not all binding on a modern reader.",
        "Which relationship calls for care, accountability, or a boundary?",
      ),
      step(
        "Recover your time",
        "letters",
        "1",
        "Letter 1",
        "Seneca opens his correspondence with the resource we most readily surrender. Compare wasted time with necessary rest.",
        "What commitment deserves a protected hour?",
      ),
      step(
        "Friendship and trust",
        "letters",
        "3",
        "Letter 3",
        "Seneca advises careful judgment before friendship and trust within it. Consider how candor and discretion belong together.",
        "What would make you a more reliable friend?",
      ),
      step(
        "Imagined suffering",
        "letters",
        "13",
        "Letter 13",
        "Distinguish evidence of danger from anticipatory fear. Seneca’s counsel is philosophical, not a replacement for clinical support.",
        "What do you know, and what are you currently predicting?",
      ),
      step(
        "Training, not performance",
        "letters",
        "18",
        "Letter 18",
        "Voluntary simplicity is a rehearsal in perspective, not proof that poverty or hardship is easy. Avoid unsafe deprivation.",
        "Which small habit could help you depend less on comfort or approval?",
      ),
      step(
        "Joy and character",
        "letters",
        "23",
        "Letter 23",
        "Seneca distinguishes stable joy from chasing a succession of external rewards.",
        "What honest action could be satisfying without recognition?",
      ),
      step(
        "Made for cooperation",
        "meditations",
        "2",
        "Meditations, Book 2",
        "Read Marcus’ morning preparation within the whole book. His reminder of kinship limits the temptation to treat others as enemies.",
        "How can you prepare for a difficult person without dehumanizing them?",
      ),
      step(
        "An inner retreat",
        "meditations",
        "4",
        "Meditations, Book 4",
        "Notice the recurring movements between inward judgment and the needs of the wider community.",
        "What would a brief inward pause make possible in your next interaction?",
      ),
      step(
        "The work of a human being",
        "meditations",
        "5",
        "Meditations, Book 5",
        "Marcus’ morning struggle leads into reflections on social contribution. Rest and care for health remain reasonable.",
        "What useful task are you avoiding, and what is one proportionate next step?",
      ),
      step(
        "Build a continuing practice",
        "on-anger",
        "3-36",
        "On Anger 3.36",
        "Seneca describes reviewing his day. Aim for an honest account followed by repair rather than self-condemnation.",
        "What went well, what needs correction, and what will you practice tomorrow?",
      ),
    ],
  },
  {
    slug: "grief",
    title: "Grief & Loss",
    audience: "Care and perspective",
    description:
      "Read ancient consolations with care. Their tone can be demanding and their historical assumptions unfamiliar. There is no Stoic deadline for grief, and support from others matters.",
    steps: [
      step(
        "Permission to feel",
        "letters",
        "63",
        "Letter 63",
        "Seneca’s consolation contains both acknowledgment of tears and stringent advice. Take the tension seriously rather than turning it into a prohibition on feeling.",
        "What support would help you carry this loss today?",
      ),
      step(
        "Remembering a friend",
        "letters",
        "9",
        "Letter 9",
        "Self-sufficiency is not the refusal of friendship. Read how affection remains part of a philosophical life.",
        "What memory or relationship would you like to honor?",
      ),
      step(
        "Consolation in its setting",
        "to-marcia-on-consolation",
        "1",
        "Consolation to Marcia 1",
        "An ancient rhetorical consolation is not a universal treatment plan. Notice its intended audience and assumptions.",
        "Which parts feel helpful, and which do not fit your experience?",
      ),
      step(
        "The time we share",
        "meditations",
        "2",
        "Meditations, Book 2",
        "Mortality can clarify care for the living without making the person who died replaceable.",
        "What act of care is possible without pretending the loss is resolved?",
      ),
      step(
        "Return without forgetting",
        "letters",
        "99",
        "Letter 99",
        "Read critically: Seneca’s demanding language need not be adopted as a verdict on your grief.",
        "How might daily life and remembrance coexist?",
      ),
    ],
  },
  {
    slug: "leadership",
    title: "Work, Leadership & Duty",
    audience: "Responsibility without status",
    description:
      "A reading path on power, fairness, cooperation, and the temptation to confuse achievement with character.",
    steps: [
      step(
        "Cooperation first",
        "meditations",
        "2",
        "Meditations, Book 2",
        "Begin with the claim that we are made for one another.",
        "Whose perspective is missing from a decision you are making?",
      ),
      step(
        "Power and restraint",
        "on-clemency",
        "1-1",
        "On Clemency 1.1",
        "Seneca writes to Nero. Read the political rhetoric critically while examining the responsibilities created by power.",
        "Where can you use authority without humiliation or revenge?",
      ),
      step(
        "Status is not character",
        "meditations",
        "6",
        "Meditations, Book 6",
        "Marcus warns against being transformed by the imperial role.",
        "Which incentive at work threatens your better judgment?",
      ),
      step(
        "A shared humanity",
        "letters",
        "47",
        "Letter 47",
        "Seneca challenges some attitudes toward enslaved people while writing within a slave society. Acknowledge both the ethical insight and its limits.",
        "How are people with less power treated in your organization?",
      ),
      step(
        "Giving without a ledger",
        "on-benefits",
        "1-1",
        "On Benefits 1.1",
        "Consider how gratitude and benefit differ from transactions and control.",
        "What help can you offer without demanding loyalty in return?",
      ),
    ],
  },
  {
    slug: "anxiety",
    title: "Fear & Uncertainty",
    audience: "Preparation and judgment",
    description:
      "A bounded reading path for uncertainty: distinguish predictions from facts, prepare reasonably, and act without demanding certainty. Philosophy complements—not replaces—mental-health care.",
    steps: [
      step(
        "What is actually happening?",
        "letters",
        "13",
        "Letter 13",
        "Seneca examines anticipatory fear. Keep the distinction between warranted caution and imagined certainty.",
        "Write one fact and one prediction about your concern.",
      ),
      step(
        "Your sphere of agency",
        "enchiridion",
        "1",
        "Enchiridion 1",
        "Name your choices without claiming control over every thought, symptom, or outcome.",
        "What small action is available now?",
      ),
      step(
        "A proportionate backup",
        "enchiridion",
        "4",
        "Enchiridion 4",
        "Rehearsal should end in a practical plan. Stop if it becomes repeated catastrophe.",
        "What one precaution is enough for today?",
      ),
      step(
        "Do not add a verdict",
        "discourses",
        "1-28",
        "Discourses 1.28",
        "Examine assent: a first impression is not always a sound account.",
        "What claim could you hold more tentatively?",
      ),
      step(
        "Back to a human task",
        "meditations",
        "5",
        "Meditations, Book 5",
        "Return attention to a worthwhile action and the people it serves.",
        "What useful task can you do without first feeling perfectly certain?",
      ),
    ],
  },
  {
    slug: "illness",
    title: "Illness & Physical Pain",
    audience: "Care under constraint",
    description:
      "Primary texts on bodily limitation, dignity, and support. Ancient medical and psychological claims are historical material, not medical advice. Seek appropriate care and do not measure virtue by pain tolerance.",
    steps: [
      step(
        "A body is not a moral verdict",
        "enchiridion",
        "9",
        "Enchiridion 9",
        "Read the distinction between bodily limitation and character without denying the real restrictions of illness.",
        "What limitation deserves acknowledgment rather than self-blame?",
      ),
      step(
        "Living with illness",
        "letters",
        "54",
        "Letter 54",
        "Seneca describes his own breathing difficulties. His interpretations are not a diagnosis or treatment recommendation.",
        "What care or accommodation would help you today?",
      ),
      step(
        "Support and endurance",
        "letters",
        "78",
        "Letter 78",
        "Notice the role of friendship and encouragement alongside Seneca’s demanding advice about pain.",
        "Who can support you, and how can you ask concretely?",
      ),
      step(
        "Choose care",
        "discourses",
        "2-5",
        "Discourses 2.5",
        "Externally “indifferent” things still call for careful use. Health has practical value even when it is not the moral good.",
        "What responsible step toward treatment, rest, or assistance is available?",
      ),
      step(
        "A fitting contribution",
        "meditations",
        "6",
        "Meditations, Book 6",
        "Contribution need not be large or physically strenuous. Let action fit your real circumstances.",
        "What small act of care is possible without exceeding your capacity?",
      ),
    ],
  },
];
