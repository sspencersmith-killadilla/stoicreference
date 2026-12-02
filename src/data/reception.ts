import { LIBRARY } from "@/data/library-catalog";

export type ReceptionType = "Explicit Citation" | "Thematic Parallel" | "Historical Practice" | "Critical Contrast";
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
  {
    slug: "the-martian",
    title: "The Martian",
    medium: "Novel and film",
    year: "2011 / 2015",
    creator: "Andy Weir (novel); Ridley Scott (film)",
    type: "Thematic Parallel",
    categories: ["film", "literature"],
    summary:
      "Stranded alone on Mars, astronaut Mark Watney turns a fatal predicament into a sequence of solvable problems. The story shows a recognisably Stoic method of work and composure, though its stakes are survival rather than moral character.",
    context: [
      "Andy Weir’s The Martian began as a serial on his own website, was self-published in 2011, and was republished by Crown in 2014. Ridley Scott’s film adaptation followed in 2015. During a dust storm on Mars, astronaut Mark Watney is struck by debris and presumed dead; his crew evacuates without him. Watney survives with limited food, damaged equipment and no direct means of contacting Earth.",
      "The story follows his effort to stay alive by cataloguing what he has, ranking the threats, and solving them one at a time, while keeping his spirits up with dry humour. This study concerns that method and temperament; it does not describe how the crisis is resolved.",
      "Nothing in the novel or film presents Watney as a Stoic, and this study does not claim that Weir drew on Stoic writings. The comparison is a thematic parallel: a modern reader may recognise in Watney’s routine something close to what the ancient texts recommend.",
    ],
    concepts: ["control", "assent", "premeditation", "reservation", "preferred-indifferents"],
    analysis: [
      "Watney cannot alter the Martian atmosphere, the distance to Earth or the failure of a supply plan. He can control his next calculation, his repair and his rationing. This is close to the opening division of the Enchiridion between what is “in our power” and what is not, but it is an illustration of the distinction, not a demonstration that the character has read Epictetus.",
      "His repeated planning for failure resembles Seneca’s advice to send the mind forward to meet misfortune, and his refusal to treat every setback as a verdict on his situation can be compared with Stoic assent: withholding agreement from the judgement that a bad event makes his case hopeless. His humour is not itself a Stoic technique, though it often helps him keep that judgement from hardening. Because his plans keep being disrupted, the pattern also matches the Stoic habit of acting “with reservation”: aiming at an outcome while remembering that events may prevent it.",
    ],
    parallels: [
      {
        text: "Of things some are in our power, and others are not.",
        author: "Epictetus",
        citation: "Epictetus, Enchiridion 1 (opening sentence)",
        work: "enchiridion",
        chapter: "1",
        paragraph: 1,
        note: "The sorting rule behind Watney’s inventories: separate what he can act on from what he cannot. This opening sentence avoids the transcription’s parenthetical Greek tags; the whole paragraph remains available in the Library.",
      },
      {
        text: "Therefore, nothing ought to be unexpected by us. Our minds should be sent forward in advance to meet all problems, and we should consider, not what is wont to happen, but what can happen.",
        author: "Seneca",
        citation: "Seneca, Letter 91 (library paragraph 4)",
        work: "letters",
        chapter: "91",
        paragraph: 4,
        note: "Anticipating failure in advance, parallel to the redundancy planning that surrounds spaceflight. Cited by library paragraph, not by the section numbering of other editions.",
      },
      {
        text: "for the mind converts and changes every hindrance to its activity into an aid; and so that which is a hindrance is made a furtherance to an act; and that which is an obstacle on the road helps us on this road.",
        author: "Marcus Aurelius",
        citation: "Marcus Aurelius, Meditations 5.20",
        work: "meditations",
        chapter: "5",
        paragraph: 20,
        note: "Obstacles become material for action. Marcus is speaking of the mind’s response to hindrance, not of improvised engineering, so the parallel is one of attitude.",
      },
    ],
    divergence: {
      heading: "Technical problem-solving is not the whole of Stoic virtue",
      paragraphs: [
        "The Martian presents composure and rational focus under pressure, but its stakes are physical survival. For the ancient Stoics life, health and safety are preferred indifferents: reasonable things to pursue, yet not the good itself. Virtue, the right use of one’s own judgement and actions, is the only good. A story in which the hero’s aim is to stay alive therefore resembles Stoic practice in method without setting the Stoic question about what that life is for.",
        "This is not a fault in the story. Stoics did not counsel passivity in the face of danger; they endorsed preserving life where appropriate, and a reader can see Watney’s persistence and cooperation with others as consistent with that. The narrower point is that engineering competence and cheerfulness are not themselves virtue. Stoic ethics asks how a person treats others and what he chooses when what is useful and what is just diverge, and the story rarely poses that test to its hero.",
      ],
    },
    sources: [
      { title: "The Martian (Weir novel)", url: "https://en.wikipedia.org/wiki/The_Martian_(Weir_novel)", locator: "Publication history and plot summary", note: "Used for publication facts (self-published 2011; Crown, 2014) and the premise. Not used for interpretation." },
      { title: "The Martian (film)", url: "https://en.wikipedia.org/wiki/The_Martian_(film)", locator: "Plot summary and release information", note: "Used for the film’s director and 2015 release." },
    ],
    published: "2026-12-02",
    reviewed: "2026-12-02",
  },
  {
    slug: "the-shawshank-redemption",
    title: "The Shawshank Redemption",
    medium: "Film and novella",
    year: "1994 / 1982",
    creator: "Frank Darabont (film); Stephen King (novella)",
    type: "Thematic Parallel",
    categories: ["film", "literature"],
    summary:
      "A wrongly convicted banker keeps his dignity, his curiosity and his willingness to serve others inside a corrupt prison. The film echoes Stoic claims about inner freedom, while its plot of covert escape and retaliation raises questions the ancient texts would put differently.",
    context: [
      "Stephen King’s novella “Rita Hayworth and Shawshank Redemption” appeared in the 1982 collection Different Seasons. Frank Darabont’s film adaptation was released in 1994. In 1947 Andy Dufresne, a Portland banker, is sentenced to two consecutive life terms for the murder of his wife and her lover. At Shawshank State Prison he befriends the inmate Red and endures a harsh regime under a corrupt warden.",
      "Over many years he builds a prison library, helps other inmates with their education and finances, and refuses to adopt the prison’s cynicism. The film also contains a famous exchange about hope, and a scene in which Andy broadcasts music over the prison loudspeakers and is punished for it. This study avoids describing how the story ends.",
      "Neither the novella nor the film refers to Stoicism. The comparison is thematic, and the choice of passages is the editors’ own.",
    ],
    concepts: ["prohairesis", "control", "indifferents", "ataraxia", "justice"],
    analysis: [
      "Andy’s conviction removes his liberty, reputation and ordinary life, which Epictetus would classify among things not in our power. What the film dramatises is the claim that one’s own judgement and choices are not in the jailer’s gift. His remark that there is something inside that cannot be touched can be read beside Epictetus on prohairesis, the faculty of moral choice, and beside Marcus’ image of retreating into oneself.",
      "The comparison has limits. Marcus’ “retreat” is not an escape from reality but a rehearsal of sound principles, and the Stoics’ inner freedom does not depend on the outcome. Andy’s outward acts, including tutoring and organising a library, resemble the Stoic emphasis on fulfilling one’s role towards others even in unpromising circumstances. They are a more plausible parallel than his famous musical broadcast, which the film presents as an act of defiance and personal freedom, not as a doctrine.",
    ],
    parallels: [
      {
        text: "You may fetter my leg, but my will not even Zeus himself can overpower.",
        author: "Epictetus",
        citation: "Epictetus, Discourses 1.1.23–24",
        work: "discourses",
        chapter: "1-1",
        paragraph: 6,
        note: "“Will” translates prohairesis. The passage is the same one discussed in the study of A Man in Full; it is offered here as ancient context, not as a source for the film.",
      },
      {
        text: "it is in thy power whenever thou shalt choose to retire into thyself. For nowhere either with more quiet or more freedom from trouble does a man retire than into his own soul",
        author: "Marcus Aurelius",
        citation: "Marcus Aurelius, Meditations 4.3",
        work: "meditations",
        chapter: "4",
        paragraph: 3,
        note: "The inner retreat. Marcus writes it as an everyday discipline of an emperor, not as a response to confinement.",
      },
      {
        text: "“He is a slave.” His soul, however, may be that of a freeman. “He is a slave.” But shall that stand in his way? Show me a man who is not a slave; one is a slave to lust, another to greed, another to ambition, and all men are slaves to fear.",
        author: "Seneca",
        citation: "Seneca, Letter 47 (library paragraph 10)",
        work: "letters",
        chapter: "47",
        paragraph: 10,
        note: "Seneca’s point concerns the ethical standing of slaves, and a fair reading of the film does not equate prison with Roman slavery. The parallel is that legal status is not the same as moral freedom, including for those who hold power.",
      },
    ],
    divergence: {
      heading: "Inner freedom is not a plan of escape",
      paragraphs: [
        "The film is not a Stoic parable, and several of its central choices do not map neatly onto Stoic doctrine. Andy’s decades-long covert escape and his laundering of the warden’s money under a false identity are presented as the cunning of an innocent man against a corrupt system. A Stoic analysis would not condemn resisting injustice or leaving unjust confinement; Epictetus’ Socratic hero says he will leave prison when summoned, and Stoics did not demand passive submission to tyranny. It would ask instead what justice and honesty require of Andy in each act, and whether his reasons were sound, not whether his plan succeeded.",
        "The film also gives hope a central place. Ancient Stoic writers, Seneca among them, tend to pair hope with fear as responses to a future that is not up to us, and recommend attending to present action. That does not make Andy’s hope unreasonable, and Stoics did not counsel despair; it means “hope is a good thing” belongs to the film’s own philosophy, not to a Stoic one. Socrates and Cato the Younger are often cited as Stoic exemplars of open resistance to injustice, and the contrast between their public stance and Andy’s covert one is an interpretive observation, not a defect in the film.",
      ],
    },
    sources: [
      { title: "The Shawshank Redemption", url: "https://en.wikipedia.org/wiki/The_Shawshank_Redemption", locator: "Plot summary and production details", note: "Used for the film’s release year, premise, characters and the loudspeaker scene. Not used for interpretation." },
      { title: "Rita Hayworth and Shawshank Redemption", url: "https://en.wikipedia.org/wiki/Rita_Hayworth_and_Shawshank_Redemption", locator: "Publication details", note: "Used for the novella’s place in Different Seasons (1982)." },
    ],
    published: "2026-12-02",
    reviewed: "2026-12-02",
  },
  {
    slug: "the-remains-of-the-day",
    title: "The Remains of the Day",
    medium: "Novel",
    year: "1989",
    creator: "Kazuo Ishiguro",
    type: "Critical Contrast",
    categories: ["literature"],
    summary:
      "Ishiguro’s Booker Prize-winning novel is a study of restraint without judgement: a butler who takes dignity for duty and composure for virtue. It is useful here as a counter-example to what Stoicism actually asks.",
    context: [
      "The Remains of the Day won the Booker Prize in 1989. The narrator, Stevens, is the head butler of Darlington Hall. In 1956 he takes a motoring trip across England and reflects on decades of service to Lord Darlington, whose interwar diplomacy involved sympathy with appeasing Germany. Stevens treats emotional restraint as the core of professional dignity, and the novel gradually shows what that costs him.",
      "Among the events he recalls are Darlington’s instruction to dismiss two housemaids because they were Jewish, and an evening on which he continues to serve at an important gathering while his father lies dying elsewhere in the house. Stevens is an unreliable narrator, so the reader must read around his self-justifications. The novel does not mention Stoicism.",
      "This entry is typed a Critical Contrast, not a Thematic Parallel: it presents a portrait of restraint that resembles popular “stoicism,” and the contrast is the point.",
    ],
    concepts: ["appropriate-action", "justice", "passions", "wisdom", "apatheia"],
    analysis: [
      "Stevens does carry out his role scrupulously, and the Stoic idea of appropriate action (kathēkon) is concerned with roles and obligations. But the Stoics did not equate a role with whatever an employer demands. In Epictetus’ account, being a son or a citizen of a particular place sits within a prior identity as a human being with a rational will and a share in the community of the world.",
      "Stevens’ suppression of grief and affection also differs from what the Stoics aimed at. They sought freedom from the passions (pathē), understood as mistaken judgements about good and bad, not an absence of all feeling; this is why the lexicon distinguishes apatheia from numbness. Stevens’ composure is closer to a social discipline than to a reformed judgement, and the novel shows him unable to name what he feels.",
    ],
    parallels: [
      {
        text: "Consider who you are. In the first place, you are a man and this is one who has nothing superior to the faculty of the will, but all other things subjected to it; and the faculty itself he possesses unenslaved and free from subjection.",
        author: "Epictetus",
        citation: "Epictetus, Discourses 2.10",
        work: "discourses",
        chapter: "2-10",
        paragraph: 1,
        note: "Roles come after the basic identity. Epictetus then lists the duties of a son, a brother and a citizen; the passage does not say that these duties license obedience to wrongdoing, but it puts the rational will first.",
      },
      {
        text: "I am rising to the work of a human being. Why then am I dissatisfied if I am going to do the things for which I exist and for which I was brought into the world?",
        author: "Marcus Aurelius",
        citation: "Marcus Aurelius, Meditations 5.1",
        work: "meditations",
        chapter: "5",
        paragraph: 1,
        note: "Marcus places the work of a human being before the work of an emperor. The contrast with Stevens’ conception of his work is an interpretive one.",
      },
      {
        text: "Our relations with one another are like a stone arch, which would collapse if the stones did not mutually support each other, and which is upheld in this very way.",
        author: "Seneca",
        citation: "Seneca, Letter 95 (library paragraph 25)",
        work: "letters",
        chapter: "95",
        paragraph: 25,
        note: "The Stoic picture of mutual obligation among people, which sits uneasily with Stevens’ confinement of his loyalty to one household.",
      },
    ],
    divergence: {
      heading: "Restraint without justice is not Stoicism",
      paragraphs: [
        "The novel is a sustained portrait of what can be called lowercase-s stoicism: composure treated as virtue, regardless of what it serves. Stevens’ failure is not that he feels too little in a way Stoicism would condemn; it is that his judgement about what is good has been handed over to his employer. For the ancient Stoics that is precisely the faculty that cannot be delegated.",
        "A Stoic would add a second criticism: dignity as Stevens understands it concerns appearance, whereas the Stoics located the good in character and action. The distinction does not require that a Stoic would have felt more, or acted dramatically. It requires that he judge what he serves. Stevens’ eventual regret is therefore not a refutation of Stoicism but of a counterfeit of it.",
        "The novel is a work of fiction about English service culture and not a commentary on the ancient texts. These parallels are the editors’ reading of it.",
      ],
    },
    sources: [
      { title: "The Remains of the Day (novel)", url: "https://en.wikipedia.org/wiki/The_Remains_of_the_Day_(novel)", locator: "Plot summary and publication history", note: "Used for the Booker Prize (1989), the 1956 frame, the dismissal of two housemaids on Lord Darlington’s instruction, and the film adaptation. Not used for interpretation." },
    ],
    published: "2026-12-02",
    reviewed: "2026-12-02",
  },
  {
    slug: "star-trek-the-next-generation",
    title: "Star Trek: The Next Generation",
    medium: "Television series",
    year: "1987–1994",
    creator: "Gene Roddenberry",
    type: "Thematic Parallel",
    categories: ["film"],
    summary:
      "Captain Jean-Luc Picard is often described as a model of reasoned leadership. The series sets him against caricatures of emotionless logic, but its most Stoic-seeming episode ends by admitting how far a person can be broken.",
    context: [
      "Star Trek: The Next Generation ran from 1987 to 1994. Its protagonist, Captain Jean-Luc Picard (Patrick Stewart), commands the starship Enterprise-D and repeatedly faces diplomatic standoffs, ethical dilemmas and personal trauma, including his assimilation by the Borg in “The Best of Both Worlds” (1990) and his torture in “Chain of Command” (1992).",
      "This study draws on three episodes: “The Measure of a Man” (1989), in which Picard argues for the legal personhood of the android Data; “The Drumhead” (1991), in which he opposes an investigation that slides into a witch-hunt; and “Chain of Command” (1992).",
      "The series does not present Picard as a Stoic. The comparison is a thematic parallel, and Picard’s leadership can also be read through other traditions, such as liberal and Enlightenment ideals of justice.",
    ],
    concepts: ["justice", "cosmopolitanism", "oikeiosis", "assent", "prohairesis"],
    analysis: [
      "Picard’s resistance to institutional zeal in “The Drumhead” and his reasoning about rights in “The Measure of a Man” can be compared with Stoic ideas about justice and about duties that extend beyond one’s own group. Hierocles’ image of concentric circles, in which one draws outer circles inward, is about how moral concern is extended; applying it to an artificial person goes beyond what Hierocles wrote, which names the whole human race as the outermost circle.",
      "Picard’s interrogation in “Chain of Command” is sometimes cited as an image of refusing false assent. That is a partial reading. He holds out against Gul Madred’s demand to say that he sees five lights where there are four, but afterwards admits that he was close to breaking and, by the end, had come to believe he could see five. The episode therefore resembles Stoic discussions of what lies in our power while also recognising that coercion can overwhelm a person.",
    ],
    parallels: [
      {
        text: "Take care that thou art not made into a Caesar, that thou art not dyed with this dye; for such things happen. Keep thyself then simple, good, pure, serious, free from affectation, a friend of justice, a worshipper of the gods, kind, affectionate, strenuous in all proper acts.",
        author: "Marcus Aurelius",
        citation: "Marcus Aurelius, Meditations 6.30",
        work: "meditations",
        chapter: "6",
        paragraph: 30,
        note: "A warning against the corruption of office. Picard holds a military command, not an empire, so the parallel is one of character under authority.",
      },
      {
        text: "I have learned to see that everything which happens, if it be independent of my will, is nothing to me.",
        author: "Epictetus",
        citation: "Epictetus, Discourses 1.29 (library paragraph 4)",
        work: "discourses",
        chapter: "1-29",
        paragraph: 4,
        note: "Epictetus on being dragged to prison. The line concerns what can and cannot touch one’s own will; as noted above, the episode tests that claim more than it confirms it.",
      },
      {
        text: "it is the province of him who strives to conduct himself properly in each of these connections to collect, in a certain respect, the circles, as it were, to one centre, and always to endeavour earnestly to transfer himself from the comprehending circles to the several particulars which they comprehend.",
        author: "Hierocles",
        citation: "Hierocles, Ethical Fragments, “Kindred”",
        work: "hierocles-ethical-fragments",
        chapter: "kindred",
        paragraph: 3,
        note: "Hierocles describes drawing the outer circles of kinship inward. He lists them up to “the whole human race,” and does not discuss non-human persons.",
      },
    ],
    divergence: {
      heading: "Picard is not a Vulcan, and neither is the Stoic",
      paragraphs: [
        "Popular culture often treats the Vulcans of the franchise, who belong chiefly to the original series, as Stoics because they suppress emotion for the sake of logic. That is lowercase-s stoicism. Ancient Stoic doctrine aims at freedom from the passions, meaning mistaken judgements about good and bad, while recognising healthy feelings such as joy, caution and goodwill. It does not aim at removing feeling altogether. Picard, who values friendship, art and argument, fits that picture better than the Vulcan caricature, though the writers did not set out to portray a Stoic.",
        "Two cautions apply. First, “Chain of Command” is more candid than a Stoic slogan about the limits of endurance, and in that respect it parallels how James Stockdale wrote about breaking under torture. Second, the series’ ethics are a modern, liberal humanism. Its commitment to individual rights and legal personhood has no precise ancient Stoic counterpart, and treating Picard as a disguised Marcus Aurelius would flatten both.",
      ],
    },
    sources: [
      { title: "Star Trek: The Next Generation", url: "https://en.wikipedia.org/wiki/Star_Trek:_The_Next_Generation", locator: "Series overview", note: "Used for the broadcast years and creator. Not used for interpretation." },
      { title: "Chain of Command (Star Trek: The Next Generation)", url: "https://en.wikipedia.org/wiki/Chain_of_Command_(Star_Trek:_The_Next_Generation)", locator: "Plot summary", note: "Used for the interrogation scene, the four-lights exchange and Picard’s later admission to Counselor Troi." },
      { title: "The Measure of a Man (Star Trek: The Next Generation)", url: "https://en.wikipedia.org/wiki/The_Measure_of_a_Man_(Star_Trek:_The_Next_Generation)", locator: "Plot summary", note: "Used for the legal question of Data’s personhood." },
      { title: "The Drumhead (Star Trek: The Next Generation)", url: "https://en.wikipedia.org/wiki/The_Drumhead_(Star_Trek:_The_Next_Generation)", locator: "Plot summary", note: "Used for the investigation plot and Picard’s opposition." },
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
