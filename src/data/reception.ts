import { LIBRARY } from "@/data/library-catalog";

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
  sources: { title: string; url: string; locator: string; note: string }[];
  published: string;
  reviewed: string;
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
      "Published in 1998, A Man in Full is Wolfe’s second novel, after The Bonfire of the Vanities (1987), not his second book: his earlier career included journalism and nonfiction collections. It follows Charlie Croker, an ageing Atlanta developer sinking under debt, and Conrad Hensley, a young Californian laid off from a frozen-food warehouse. Conrad’s run of bad luck ends in a county jail, where a book of Stoic writings reaches him almost by accident.",
      "The novel quotes and paraphrases Epictetus at length. Conrad reads him not as a classic but as practical instruction, and his attempt to live by what he reads carries him into the novel’s main plot. The ending is best left to the reader; this study discusses Conrad’s reading, not where it leads.",
    ],
    concepts: ["prohairesis", "control", "impressions", "courage"],
    analysis: [
      "What Conrad finds in Epictetus is the distinction between what is “in our power” and what is not. Imprisonment exposes his vulnerability in the external goods Epictetus lists: body, property, reputation and office. Wolfe dramatises Epictetus’ claim that prohairesis, the faculty of moral choice and judgement, is not itself a possession a jailer can seize. This is an ethical account of agency, not a medical claim that trauma cannot impair thinking or action.",
      "Conrad’s reading can be understood as askesis: repeated practice in examining impressions rather than merely adopting a tough mood. Wolfe combines this genuine engagement with Epictetus with a satirist’s attention to the language of status and masculinity; the novel is not a straightforward manual of Stoic doctrine.",
    ],
    parallels: [
      {
        text: "Of things some are in our power, and others are not.",
        author: "Epictetus",
        citation: "Epictetus, Enchiridion 1 (opening paragraph)",
        work: "enchiridion",
        chapter: "1",
        paragraph: 1,
        note: "The opening division of the handbook: the framework Conrad applies to his cell. This complete opening sentence avoids the transcription’s parenthetical Greek tags; the full paragraph remains available in the Library. Its term for aversion is transliterated ekklisis. These parallels quote Long’s edition, not Wolfe’s wording.",
      },
      {
        text: "I must be put in chains. Must I then also lament? I must go into exile. Does any man then hinder me from going with smiles and cheerfulness and contentment?",
        author: "Epictetus",
        citation: "Epictetus, Discourses 1.1.22",
        work: "discourses",
        chapter: "1-1",
        paragraph: 6,
        note: "Imprisonment as Epictetus’ own test case for what remains ours.",
      },
      {
        text: "You may fetter my leg, but my will not even Zeus himself can overpower.",
        author: "Epictetus",
        citation: "Epictetus, Discourses 1.1.23–24",
        work: "discourses",
        chapter: "1-1",
        paragraph: 6,
        note: "“Will” here translates prohairesis, or moral choice. This passage belongs to the Discourses, not the Enchiridion. Long’s wording here is offered as ancient context, not as a transcription of Wolfe’s quotation.",
      },
    ],
    divergence: {
      heading: "Freedom of the will is not the whole of Stoic ethics",
      paragraphs: [
        "Wolfe blends genuine engagement with Epictetus and sharp social satire. Conrad’s discipline is one strand; the temptation to seize on philosophical fragments and turn inner freedom into a dramatic public posture is another, particularly in Croker’s later appropriation of Stoic rhetoric. This is an interpretive reading, not a claim that Wolfe simply endorses or dismisses Stoicism.",
        "Ancient Stoicism held more than personal endurance: the right use of prohairesis issues in justice and appropriate action toward others, not only in calm or commanding speech. A character’s adoption of Stoic rhetoric is therefore not, by itself, evidence of Stoic virtue.",
        "Popular readings of the novel sometimes treated it as an advertisement for “stoic” toughness. Epictetus does not ask his students to stop feeling; he asks them to stop assenting to false judgements about what is good and bad. The difference is between the suppression of emotion and its reformation by reason.",
      ],
    },
    sources: [
      { title: "Tom Wolfe, A Man in Full (Farrar, Straus and Giroux, 1998)", url: "https://www.hoover.org/research/god-and-man-full", locator: "Primary work; linked contemporary review by P. J. O’Rourke (1999)", note: "The review corroborates Conrad’s and Croker’s engagement with Epictetus. Novel plot details here were cross-checked through published criticism, not a full page-by-page inspection of Wolfe’s text." },
      { title: "Gregory Hays, “Tune Out & Lean In”", url: "https://www.nybooks.com/articles/2021/03/11/tune-out-lean-in-stoic-philosophy/", locator: "The New York Review of Books, 11 March 2021; opening discussion", note: "A classicist’s account of Conrad’s imprisonment and discovery of Epictetus; distinguishes the Discourses from the handbook." },
      { title: "“A Man in Full” review", url: "https://ew.com/article/1998/11/13/man-full-2/", locator: "Entertainment Weekly, 13 November 1998", note: "Contemporary evidence for publication sequence, the warehouse subplot, and the novel’s comic, satirical register." },
    ],
    published: "2026-12-02",
    reviewed: "2026-12-02",
  },
  {
    slug: "james-stockdale",
    title: "James B. Stockdale in Vietnam",
    medium: "Historical biography",
    year: "1965–1973",
    creator: "James B. Stockdale",
    type: "Historical Practice",
    categories: ["historical"],
    summary:
      "Commander (later Vice Admiral) James B. Stockdale used the Enchiridion, studied years earlier at Stanford, to guide his conduct and duty to fellow captives through seven and a half years as a prisoner of war in North Vietnam.",
    context: [
      "On 9 September 1965 Commander James B. Stockdale ejected from his damaged A-4 over North Vietnam. In Courage Under Fire (1993, p. 7), he recalls whispering: “Five years down there, at least. I’m leaving the world of technology and entering the world of Epictetus.” This is his later account of his thoughts, not a contemporaneous recording. Held until 12 February 1973, including long periods of solitary confinement, he led resistance as the senior naval officer among the prisoners. He received the Medal of Honor in 1976 and retired as a vice admiral in 1979.",
      "Stockdale had been introduced to Epictetus by Philip Rhinelander as a graduate student at Stanford and had kept reading the Enchiridion while on active duty. Courage Under Fire: Testing Epictetus’s Doctrines in a Laboratory of Human Behavior (1993) is a standalone essay; Thoughts of a Philosophical Fighter Pilot (1995) is a collection of essays. Both discuss the practical demands of Stoic ethics.",
      "Jim Collins popularised the “Stockdale Paradox” in Good to Great (2001). In Collins’s published account of their conversation, Stockdale distinguishes faith in ultimately prevailing from refusal to confront brutal present facts. That reported conversation should be distinguished from Stockdale’s own account of Epictetus in Courage Under Fire.",
    ],
    concepts: ["control", "prohairesis", "courage", "indifferents", "premeditation"],
    analysis: [
      "Stockdale treated the distinction between what is up to us and what is not as an operating rule, with moral purpose rather than physical invulnerability at its centre. He also acknowledged that torture could force prisoners to make statements against their commitments. His leadership stressed realistic resistance, mutual support and recovery after breaking, not an accusation that coerced captives had simply chosen badly.",
      "Stockdale says his leg was badly broken in the beating immediately after he landed, not by the landing itself (Courage Under Fire, p. 11). He explicitly recalls Enchiridion 9 in connection with that injury. Collins’s paradox has an affinity with Stoic preparation for adversity, but confidence in eventual release is an expectation about an external outcome, not something Stoic philosophy guarantees.",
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
        text: "Men are disturbed not by the things which happen, but by the opinions about the things; for example, death is nothing terrible, for if it were it would have seemed so to Socrates; for the opinion about death that it is terrible, is the terrible thing.",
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
        note: "Acceptance concerns what happens, not passive acquiescence in injustice. This is a philosophical parallel to the unrealistic release-date hopes described in Collins’s account, not Stockdale’s exact wording.",
      },
    ],
    divergence: {
      heading: "Endurance was a means, not the end",
      paragraphs: [
        "Collins’s framing highlights psychological endurance and realistic expectation-setting; abbreviated business summaries can obscure the ethical core. Stockdale’s own account centres on duty to fellow captives, resistance to interrogation and propaganda, and preserving conscience. His practical code emphasised “Unity over Self,” while recognising that torture could break anyone and that solidarity mattered afterwards (Courage Under Fire, pp. 13–15).",
        "In Stoic terms survival is a preferred indifferent: worth pursuing, but not the moral good itself. That does not mean life is worthless, nor that a person coerced under torture should be blamed for failing to display superhuman control. Stockdale’s account combines demanding moral purpose with an unusually candid recognition of human fragility.",
        "Lowercase-s stoicism imagines a man who feels nothing. Stockdale wrote openly about fear, guilt and breaking under torture. What Epictetus gave him was not numbness but a way to recover his own judgement afterwards and act again.",
      ],
    },
    sources: [
      { title: "James Bond Stockdale, Courage Under Fire (Hoover Institution, 1993)", url: "https://people.ucsc.edu/~jbowin/Ancient/Stockdale1993.pdf", locator: "Printed pp. 1–2, 7–15 and 19–21 (not PDF viewer page numbers)", note: "Primary first-person source for Rhinelander, the parachute recollection (p. 7), the injury (p. 11), coercion, solidarity and resistance. Quotation punctuation is typographically normalised; words are unchanged." },
      { title: "James Bond Stockdale — Medal of Honor citation", url: "https://www.usnamemorialhall.org/moh/james-bond-stockdale/", locator: "U.S. Naval Academy Virtual Memorial Hall", note: "Records his rank at capture, captivity dates, and leadership against interrogation and propaganda exploitation." },
      { title: "Vice Admiral James B. Stockdale", url: "https://www.usna.edu/Ethics/bios/index.php", locator: "U.S. Naval Academy, Stockdale Center for Ethical Leadership", note: "Biographical context for his Stanford degree, Medal of Honor in 1976 and subsequent career." },
      { title: "An Evening with Vice Admiral James B. Stockdale", url: "https://www.usna.edu/Ethics/_files/documents/EveningStockdalePP1-36_Final.pdf", locator: "U.S. Naval Academy, biographical introduction", note: "Records retirement in 1979, his final rank, and the 1995 essay collection Thoughts of a Philosophical Fighter Pilot." },
      { title: "Jim Collins, The Stockdale Paradox", url: "https://www.jimcollins.com/concepts/Stockdale-Concept.html?utm=", locator: "Author’s published excerpts from Good to Great (2001)", note: "Primary source for Collins’s framing and his report of the conversation; not independent evidence that optimism caused particular prisoners’ deaths." },
    ],
    published: "2026-12-02",
    reviewed: "2026-12-02",
  },
  {
    slug: "gladiator",
    title: "Gladiator",
    medium: "Film",
    year: "2000",
    creator: "Ridley Scott",
    type: "Thematic Parallel",
    categories: ["film"],
    summary:
      "Ridley Scott’s epic casts Marcus Aurelius as a weary philosopher-emperor, but its hero’s path of vengeance runs directly against the Meditations’ teaching on anger.",
    context: [
      "Gladiator opens on the Germanic frontier in 180 CE, during Marcus Aurelius’ last campaign. Its Marcus (Richard Harris), portrayed as a reflective philosopher-emperor, asks his general Maximus (Russell Crowe) to become Rome’s protector and return power to the Senate, rather than establish a new dynasty. Commodus kills his father, Maximus’ family is murdered, and the fictional general rises as a gladiator toward a reckoning in the Colosseum.",
      "The film takes broad liberties. Commodus was already co-emperor from 177; there is no reliable evidence that Marcus planned to replace him with a general and restore the Republic. Herodian describes Marcus’ final illness in 180; Cassius Dio instead reports a story that physicians hastened his death to please Commodus. Neither supports the film’s scene of Commodus personally smothering his father. Historically, Commodus died in 192, not in a duel with Maximus in 180.",
      "The connection to Stoicism is thematic and biographical, not a verbatim quotation of a passage from the Meditations. Jon Solomon’s study of the film identifies the dialogue about four virtues as inspired by Meditations 3.6. That specific adaptation warrants discussion, but not an “Explicit Citation” badge for the film as a whole.",
    ],
    concepts: ["appropriate-action", "justice", "passions", "cosmopolitanism", "memento-mori"],
    analysis: [
      "The portrayal of Marcus can be read beside the Meditations’ concern with duty and the dangers of imperial power. Maximus’ roles as soldier, husband, father and servant of Rome invite comparison with kathēkon, appropriate action fitted to one’s situation. This is an interpretive parallel, not evidence that the character consciously follows a Stoic doctrine.",
      "The famous line “What we do in life echoes in eternity” belongs to Maximus’ speech in the film, not to Marcus’ Meditations. Read as a promise of lasting fame, it contrasts with Marcus’ repeated reminders that remembrance is brief; read as a claim about the consequences of action, it is not simply the opposite of Stoicism. Memento mori is Latin for “remember that you will die”: a later conventional label for mortality reflection, not a Greek technical term or the title of a doctrine Marcus formulated.",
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
        text: "I can neither be injured by any of them, for no one can fix on me what is ugly, nor can I be angry with my kinsman, nor hate him. For we are made for cooperation, like feet, like hands, like eyelids, like the rows of the upper and lower teeth.",
        author: "Marcus Aurelius",
        citation: "Marcus Aurelius, Meditations 2.1",
        work: "meditations",
        chapter: "2",
        paragraph: 1,
        note: "The morning resolution: wrongdoers are kin, and anger toward them is excluded.",
      },
      {
        text: "Eighth, consider how much more pain is brought on us by the anger and vexation caused by such acts than by the acts themselves, at which we are angry and vexed.",
        author: "Marcus Aurelius",
        citation: "Marcus Aurelius, Meditations 11.18",
        work: "meditations",
        chapter: "11",
        paragraph: 33,
        note: "The eighth consideration in 11.18: anger compounds the injury. Long’s section is split across paragraphs here; this sentence is paragraph 33, not ancient section 11.33.",
      },
    ],
    divergence: {
      heading: "Justice need not take the form of revenge",
      paragraphs: [
        "The film links Maximus’ vengeance with the restoration of justice. Marcus’ reflections resist treating anger as the proper response to another person’s wrongdoing: in Meditations 11.18 he recalls our kinship, the role of ignorance, the additional suffering caused by anger, and the strength of genuine kindness. Rejecting anger does not require abandoning resistance to injustice or all punishment.",
        "Maximus’ loyalty and composure are compatible with Stoic virtues, but are not sufficient to establish that he is a Stoic. A desire for retribution sits in tension with Marcus’ ethical approach. We cannot know what the historical Marcus would have advised a fictional general; the narrower philosophical point is that a Stoic justification for opposing tyranny would have to rest on justice and the common good, not on satisfying personal hatred.",
      ],
    },
    sources: [
      { title: "Jon Solomon, “Gladiator from Screenplay to Screen”", url: "https://www.blackwellpublishing.com/content/BPL_Images/Content_store/Sample_chapter/9781405110433/Winkler_sample%20chapter_Gladiator.pdf", locator: "In Martin M. Winkler (ed.), Gladiator: Film and History (Blackwell, 2004), chapter 1", note: "Academic comparison of screenplay drafts and the released film; discusses the invented death scene, the four-virtue dialogue and Meditations 3.6, and Maximus’ “echoes in eternity” speech." },
      { title: "Herodian, History of the Empire 1.3", url: "https://www.livius.org/sources/content/herodian-s-roman-history/herodian-1.3/", locator: "1.3.1–4; English translation by Edward C. Echols", note: "Ancient account of Marcus’ final illness and concern about his son’s impending rule; not a contemporary medical record." },
      { title: "Cassius Dio, Roman History, Book 73 (alternative numbering: 72)", url: "https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Cassius_Dio/73*.html", locator: "73.1 and 73.22; Earnest Cary translation, Loeb Classical Library", note: "Reports an alternative account of Marcus’ death and Commodus’ later murder by Narcissus. The physician story is reported testimony, not an established cause of death." },
      { title: "Allen E. Larsen, “Gladiator: Why Did Commodus Become Emperor?”", url: "https://aelarsen.wordpress.com/2014/07/22/gladiator-why-did-commodus-become-emperor/", locator: "An Historian Goes to the Movies, 22 July 2014", note: "Historian’s contextual discussion of Commodus’ co-emperorship in 177 and the film’s fictional succession plan." },
    ],
    published: "2026-12-02",
    reviewed: "2026-12-02",
  },
];

export const receptionFor = {
  chapter: (work: string, chapter: string) =>
    RECEPTION.filter((s) => s.parallels.some((p) => p.work === work && p.chapter === chapter)),
  concept: (slug: string) => RECEPTION.filter((s) => s.concepts.includes(slug)),
};

export function citationText(p: ReceptionParallel, site = "https://askthestoics.org") {
  const url = `${site}/library/${p.work}/${p.chapter}#p-${p.paragraph}`;
  const translator = LIBRARY.find((w) => w.slug === p.work)?.translator;
  const credit = translator ? `Translation: ${translator}` : "";
  return {
    plain: `“${p.text}”\n— ${p.citation}\n${credit}\nSource: Ask the Stoics (${url})`,
    markdown: `> ${p.text}\n>\n> — [${p.citation}](${url}), via Ask the Stoics\n> ${credit}`,
  };
}
