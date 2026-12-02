export type ReceptionType = "Explicit Citation" | "Thematic Parallel" | "Historical Practice";
export type ReceptionCategory = "explicit" | "historical" | "film" | "literature";

export const RECEPTION_CATEGORIES: { id: ReceptionCategory | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "explicit", label: "Explicit Stoic Works" },
  { id: "historical", label: "Historical Figures" },
  { id: "film", label: "Film & Television" },
  { id: "literature", label: "Literature" },
];

export type ReceptionParallel = {
  /** Exact excerpt of the library paragraph (verified by test). */
  text: string;
  author: string;
  citation: string;
  work: string;
  chapter: string;
  paragraph: number;
  note: string;
};

export type ReceptionStudy = {
  slug: string;
  title: string;
  medium: string;
  year: string;
  creator: string;
  type: ReceptionType;
  categories: ReceptionCategory[];
  summary: string;
  context: string[];
  concepts: string[];
  analysis: string[];
  parallels: ReceptionParallel[];
  divergence: { heading: string; paragraphs: string[] };
  published: string;
};

export const RECEPTION: ReceptionStudy[] = [
  {
    slug: "a-man-in-full",
    title: "A Man in Full",
    medium: "Novel",
    year: "1998",
    creator: "Tom Wolfe",
    type: "Explicit Citation",
    categories: ["explicit", "literature"],
    summary:
      "Tom Wolfe’s Atlanta novel gives Epictetus to a young warehouse worker in jail, and makes the Discourses the moral hinge of a book otherwise about money, status and ruin.",
    context: [
      "Wolfe’s second novel follows Charlie Croker, an ageing Atlanta developer sinking under debt, and Conrad Hensley, a young Californian laid off from a frozen-food warehouse. Conrad’s run of bad luck ends in a county jail, where a book of Stoic writings reaches him almost by accident.",
      "The novel quotes and paraphrases Epictetus at length. Conrad reads him not as a classic but as practical instruction, and his attempt to live by what he reads carries him into the novel’s main plot. The ending is best left to the reader; this study discusses Conrad’s reading, not where it leads.",
    ],
    concepts: ["prohairesis", "control", "impressions", "courage"],
    analysis: [
      "What Conrad finds in Epictetus is the distinction between what is “in our power” and what is not. Locked up, he has lost nearly everything Epictetus lists as outside us: body, property, reputation, office. Wolfe dramatises the discovery that a person’s prohairesis, the faculty of choice and judgement, is the one thing that remains entirely his.",
      "The novel is unusually faithful in one respect: Conrad’s Stoicism is a daily discipline of judging impressions, not a mood. He rehearses passages under threat in the way Epictetus’ students were meant to, which is closer to ancient askesis than most modern portrayals manage.",
    ],
    parallels: [
      {
        text: "Of things some are in our power, and others are not. In our power are opinion (hupolaepsis), movement towards a thing ([Greek: hormae]), desire, aversion (echchlisis), turning from a thing; and in a word, whatever are our acts. Not in our power are the body, property, reputation, offices (magisterial power), and in a word, whatever are not our own acts.",
        author: "Epictetus",
        citation: "Epictetus, Enchiridion 1.1",
        work: "enchiridion",
        chapter: "1",
        paragraph: 1,
        note: "The opening division of the handbook: the framework Conrad applies to his cell.",
      },
      {
        text: "I must be put in chains. Must I then also lament? I must go into exile. Does any man then hinder me from going with smiles and cheerfulness and contentment?",
        author: "Epictetus",
        citation: "Epictetus, Discourses 1.1",
        work: "discourses",
        chapter: "1-1",
        paragraph: 6,
        note: "Imprisonment as Epictetus’ own test case for what remains ours.",
      },
      {
        text: "You may fetter my leg, but my will not even Zeus himself can overpower.",
        author: "Epictetus",
        citation: "Epictetus, Discourses 1.1",
        work: "discourses",
        chapter: "1-1",
        paragraph: 6,
        note: "“Will” here translates prohairesis: the faculty no jailer reaches.",
      },
    ],
    divergence: {
      heading: "Freedom of the will is not the whole of Stoic ethics",
      paragraphs: [
        "Wolfe’s Conrad finds in Epictetus a philosophy of inner freedom, and the novel sometimes reads it as a philosophy of personal endurance. Ancient Stoicism held more than that: the right use of prohairesis issues in justice and appropriate action toward others, not only in calm.",
        "Popular readings of the novel sometimes treated it as an advertisement for “stoic” toughness. Epictetus does not ask his students to stop feeling; he asks them to stop assenting to false judgements about what is good and bad. The difference is between the suppression of emotion and its reformation by reason.",
      ],
    },
    published: "2026-12-02",
  },
  {
    slug: "james-stockdale",
    title: "Vice Admiral James Stockdale in Vietnam",
    medium: "Historical biography",
    year: "1965–1973",
    creator: "James B. Stockdale",
    type: "Historical Practice",
    categories: ["historical"],
    summary:
      "A U.S. Navy pilot shot down over North Vietnam used the Enchiridion, studied years earlier at Stanford, to organise his conduct through seven and a half years as a prisoner of war.",
    context: [
      "On 9 September 1965 Commander James Stockdale ejected from his damaged A-4 over North Vietnam. He later wrote that as he parachuted down he told himself he was leaving the world of technology and entering the world of Epictetus. He was held until February 1973, much of it in solitary confinement, and as the senior naval officer among the prisoners he led their resistance. He received the Medal of Honor in 1976.",
      "Stockdale had been introduced to Epictetus as a graduate student at Stanford and had kept reading the Enchiridion while on active duty. His essays, collected in Courage Under Fire: Testing Epictetus’s Doctrines in a Laboratory of Human Behavior (1993) and Thoughts of a Philosophical Fighter Pilot (1995), are first-person accounts of applying the handbook under torture and isolation.",
      "The management writer Jim Collins later popularised the “Stockdale Paradox” in Good to Great (2001), from an interview in which Stockdale said that prisoners must never lose faith that they would prevail in the end while confronting the most brutal facts of their present reality.",
    ],
    concepts: ["control", "prohairesis", "courage", "indifferents", "premeditation"],
    analysis: [
      "Stockdale treated the dichotomy of control as an operating rule. His captors controlled his body, his food and his correspondence; they did not control his judgement of what he would and would not do. He described the prisoners’ code of conduct as an attempt to keep that small domain intact for everyone in the camp.",
      "His injury on landing left him with a badly damaged leg, which gives Enchiridion 9 a literal application he himself noted. The so-called paradox is close to Stoic premeditation: anticipate hardship accurately, refuse false comfort about timelines, and keep confidence only in what lies within one’s own conduct.",
    ],
    parallels: [
      {
        text: "Disease is an impediment to the body, but not to the will, unless the will itself chooses. Lameness is an impediment to the leg, but not to the will.",
        author: "Epictetus",
        citation: "Epictetus, Enchiridion 9",
        work: "enchiridion",
        chapter: "9",
        paragraph: 1,
        note: "A passage with a literal meaning for a pilot crippled on capture.",
      },
      {
        text: "Men are disturbed not by the things which happen, but by the opinions about the things",
        author: "Epictetus",
        citation: "Epictetus, Enchiridion 5",
        work: "enchiridion",
        chapter: "5",
        paragraph: 1,
        note: "The discipline of judgement that distinguishes facing facts from despairing at them.",
      },
      {
        text: "Seek not that the things which happen should happen as you wish; but wish the things which happen to be as they are, and you will have a tranquil flow of life.",
        author: "Epictetus",
        citation: "Epictetus, Enchiridion 8",
        work: "enchiridion",
        chapter: "8",
        paragraph: 1,
        note: "Against the false optimism Stockdale saw break other prisoners.",
      },
    ],
    divergence: {
      heading: "Endurance was a means, not the end",
      paragraphs: [
        "The “Stockdale Paradox” is now often cited as a business maxim about resilience. That framing keeps the toughness and drops the ethics. Stockdale’s own essays stress duty to fellow prisoners, refusal to collaborate, and the shame of betraying others: the Stoic good was right conduct, and survival was an indifferent.",
        "Lowercase-s stoicism imagines a man who feels nothing. Stockdale wrote openly about fear, guilt and breaking under torture. What Epictetus gave him was not numbness but a way to recover his own judgement afterwards and act again.",
      ],
    },
    published: "2026-12-02",
  },
  {
    slug: "gladiator",
    title: "Gladiator",
    medium: "Film",
    year: "2000",
    creator: "Ridley Scott",
    type: "Explicit Citation",
    categories: ["explicit", "film"],
    summary:
      "Ridley Scott’s epic casts Marcus Aurelius as a weary philosopher-emperor, but its hero’s path of vengeance runs directly against the Meditations’ teaching on anger.",
    context: [
      "Gladiator opens on the Danube frontier in the last campaign of Marcus Aurelius (Richard Harris). The emperor, seen writing at night, asks his general Maximus (Russell Crowe) to succeed him and return power to the Senate. Marcus’ son Commodus kills him, Maximus’ family is murdered, and Maximus rises as a gladiator toward a reckoning in the Colosseum.",
      "The film takes broad liberties: the historical Marcus died in 180, probably of illness, named Commodus as co-emperor years earlier, and never planned to restore the Republic. Its portrait of a tired ruler bound by duty, however, draws directly on the Meditations.",
    ],
    concepts: ["appropriate-action", "justice", "passions", "cosmopolitanism", "memento-mori"],
    analysis: [
      "The film’s Marcus carries the Meditations’ burden of rule: an emperor who must act within his role while doubting the worth of the power he holds. Maximus is framed through kathēkon, appropriate action fitted to one’s station: soldier, husband, father, servant of Rome.",
      "The famous line “What we do in life echoes in eternity” belongs to the screenplay, not to Marcus. The Meditations repeatedly argue the opposite about fame, that remembrance itself is brief. The film borrows the Stoic setting more readily than its view of glory.",
    ],
    parallels: [
      {
        text: "Take care that thou art not made into a Caesar, that thou art not dyed with this dye; for such things happen. Keep thyself then simple, good, pure, serious, free from affectation, a friend of justice, a worshipper of the gods, kind, affectionate, strenuous in all proper acts.",
        author: "Marcus Aurelius",
        citation: "Marcus Aurelius, Meditations 6.30",
        work: "meditations",
        chapter: "6",
        paragraph: 30,
        note: "The burden of rule as Marcus actually wrote it: power as a danger to character.",
      },
      {
        text: "I can neither be injured by any of them, for no one can fix on me what is ugly, nor can I be angry with my kinsman, nor hate him. For we are made for cooperation",
        author: "Marcus Aurelius",
        citation: "Marcus Aurelius, Meditations 2.1",
        work: "meditations",
        chapter: "2",
        paragraph: 1,
        note: "The morning resolution: wrongdoers are kin, and anger toward them is excluded.",
      },
      {
        text: "consider how much more pain is brought on us by the anger and vexation caused by such acts than by the acts themselves, at which we are angry and vexed.",
        author: "Marcus Aurelius",
        citation: "Marcus Aurelius, Meditations 11.18",
        work: "meditations",
        chapter: "11",
        paragraph: 33,
        note: "From Marcus’ rules for meeting offence: anger compounds the injury.",
      },
    ],
    divergence: {
      heading: "Revenge is the one thing Marcus would not have advised",
      paragraphs: [
        "Hollywood frames Maximus’ vengeance as justice restored. Marcus Aurelius regarded anger as a passion, a false judgement that someone else’s wrong has harmed one’s own good. In Meditations 11.18 he lists rules for meeting offence: remember we are made for one another, that wrongdoers act from ignorance, that anger hurts more than the act, and that kindness is invincible.",
        "The film’s Stoicism is therefore partial. Maximus’ loyalty and composure under suffering are recognisably Stoic; his motive is not. A Stoic Maximus would still have opposed Commodus’ tyranny as a duty of justice, but without making the death of his enemy the measure of his life.",
      ],
    },
    published: "2026-12-02",
  },
];

export const receptionFor = {
  chapter: (work: string, chapter: string) =>
    RECEPTION.filter((s) => s.parallels.some((p) => p.work === work && p.chapter === chapter)),
  concept: (slug: string) => RECEPTION.filter((s) => s.concepts.includes(slug)),
};

export function citationText(p: ReceptionParallel, site = "https://askthestoics.org") {
  const url = `${site}/library/${p.work}/${p.chapter}#p-${p.paragraph}`;
  return {
    plain: `“${p.text}”\n— ${p.citation}\nSource: Ask the Stoics (${url})`,
    markdown: `> ${p.text}\n>\n> — [${p.citation}](${url}), via Ask the Stoics`,
  };
}
