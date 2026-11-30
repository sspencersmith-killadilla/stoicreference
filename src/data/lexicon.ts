export type Concept = {
  slug: string;
  title: string;
  original: string;
  category: string;
  definition: string;
  explanation: string;
  misconception: string;
  example: string;
  sources: { work: string; chapter: string; label: string }[];
  related: string[];
};
const source = (work: string, chapter: string, label: string) => ({ work, chapter, label });
export const LEXICON: Concept[] = [
  {
    slug: "virtue",
    title: "Virtue",
    original: "aretē · ἀρετή",
    category: "Ethics",
    definition:
      "Excellence of character: the knowledge and disposition to act wisely, justly, courageously, and with self-restraint.",
    explanation:
      "The Stoics hold that virtue is the only unconditional good. Health and wealth can be used well or badly; virtue concerns the quality of their use. Their ideal is demanding: wisdom is not merely a collection of useful habits, but a coherent understanding of how to live.",
    misconception:
      "Virtue is not productivity, social status, or being agreeable. Justice can require opposing an unjust demand.",
    example: "Tell the truth about a mistake even when hiding it would protect your reputation.",
    sources: [
      source("letters", "76", "Seneca, Letter 76"),
      source("meditations", "3", "Marcus Aurelius, Meditations 3"),
    ],
    related: ["wisdom", "justice", "courage", "temperance"],
  },
  {
    slug: "wisdom",
    title: "Wisdom",
    original: "phronēsis · φρόνησις",
    category: "Virtues",
    definition: "Practical understanding of what is good, what is bad, and what is neither.",
    explanation:
      "Wisdom guides judgment and action. For a Stoic, moral good and evil belong to character; external circumstances do not settle whether someone is living well. This does not remove the need to understand facts, consequences, and obligations.",
    misconception:
      "Wisdom is not cleverness or knowing many quotations. It includes acting consistently with what one understands.",
    example:
      "Before responding to criticism, ask whether it is accurate and what a fair response requires.",
    sources: [source("letters", "71", "Seneca, Letter 71")],
    related: ["virtue", "assent", "indifferents"],
  },
  {
    slug: "justice",
    title: "Justice",
    original: "dikaiosynē · δικαιοσύνη",
    category: "Virtues",
    definition:
      "The virtue governing fair treatment, social responsibility, and our obligations to others.",
    explanation:
      "Stoicism is a social ethic. Marcus repeatedly describes human beings as made for cooperation. Other people’s wrongdoing does not release us from our own duties, though justice may require boundaries, accountability, or collective action.",
    misconception:
      "Stoicism does not mean tolerating abuse or retreating into private serenity while ignoring injustice.",
    example:
      "Use your influence to give someone a fair hearing, even when there is no reward for you.",
    sources: [
      source("meditations", "2", "Marcus Aurelius, Meditations 2.1"),
      source("letters", "95", "Seneca, Letter 95"),
    ],
    related: ["cosmopolitanism", "oikeiosis", "appropriate-action"],
  },
  {
    slug: "courage",
    title: "Courage",
    original: "andreia · ἀνδρεία",
    category: "Virtues",
    definition:
      "Sound judgment about what deserves fear and the steadiness to do what is right in difficulty.",
    explanation:
      "Courage is not attraction to danger. It means refusing to trade character for safety or approval, while still taking sensible precautions. A courageous action can be quiet, deliberate, and compassionate.",
    misconception:
      "Feeling fear does not prove a failure of character; courage concerns how one judges and acts.",
    example: "Have a difficult but necessary conversation without threats or evasion.",
    sources: [
      source("letters", "67", "Seneca, Letter 67"),
      source("on-providence", "2", "Seneca, On Providence 2"),
    ],
    related: ["virtue", "premeditation", "passions"],
  },
  {
    slug: "temperance",
    title: "Temperance",
    original: "sōphrosynē · σωφροσύνη",
    category: "Virtues",
    definition:
      "Reasonable self-restraint: ordering desires and actions in proportion to what a good life requires.",
    explanation:
      "Temperance is not a contest in deprivation. It concerns how pleasure, consumption, ambition, and impulse fit within a life of reason and care for others. Sometimes restraint means stopping; sometimes it means choosing an appropriate enjoyment without excess.",
    misconception:
      "Stoics need not reject all comfort or pleasure. They reject treating pleasure as the highest good.",
    example: "Enjoy a meal without making indulgence or restriction the measure of your worth.",
    sources: [
      source("letters", "18", "Seneca, Letter 18"),
      source("on-a-happy-life", "8", "Seneca, On the Happy Life 8"),
    ],
    related: ["virtue", "indifferents", "desire"],
  },
  {
    slug: "prohairesis",
    title: "Prohairesis",
    original: "προαίρεσις · moral choice",
    category: "Agency",
    definition:
      "In Epictetus, the faculty or disposition of reflective moral choice, especially our use of impressions.",
    explanation:
      "Translations include “will,” “choice,” and “moral purpose.” None captures every use. Prohairesis is not the power to obtain any result; it concerns the character of our judgments, intentions, and choices.",
    misconception:
      "It is not a modern claim that all thoughts or feelings can be switched off at will.",
    example:
      "You cannot guarantee that an apology is accepted, but you can choose to make it sincerely.",
    sources: [
      source("discourses", "1-1", "Epictetus, Discourses 1.1"),
      source("discourses", "1-29", "Epictetus, Discourses 1.29"),
    ],
    related: ["control", "assent", "impressions"],
  },
  {
    slug: "control",
    title: "What Depends on Us",
    original: "eph’ hēmin · ἐφ’ ἡμῖν",
    category: "Agency",
    definition:
      "Epictetus’ distinction between what depends on us and what does not: our moral agency versus outcomes and external possessions.",
    explanation:
      "“Dichotomy of control” is a modern label. “Depends on us” can be more helpful than “control,” which suggests command over events. You can influence health, relationships, and politics without guaranteeing them. That influence can still be part of your duty.",
    misconception: "“Not up to me” does not mean “not worth caring about” or “no action required.”",
    example:
      "Prepare carefully for an interview, but do not make the hiring decision the measure of your character.",
    sources: [
      source("enchiridion", "1", "Epictetus, Enchiridion 1"),
      source("discourses", "1-1", "Epictetus, Discourses 1.1"),
    ],
    related: ["prohairesis", "reservation", "appropriate-action"],
  },
  {
    slug: "impressions",
    title: "Impressions",
    original: "phantasiai · φαντασίαι",
    category: "Mind",
    definition:
      "The appearances presented to the mind: how an event initially seems, before or as we judge it.",
    explanation:
      "An impression may arrive uninvited. Stoic practice asks us to examine the claim it makes rather than immediately adopting it. “Someone interrupted me” and “They deliberately humiliated me” are not the same statement.",
    misconception:
      "An initial startle, pain, or emotional movement is not identical to a considered moral judgment.",
    example: "Notice “This feels insulting,” then check what was actually said before responding.",
    sources: [
      source("discourses", "2-18", "Epictetus, Discourses 2.18"),
      source("enchiridion", "1", "Epictetus, Enchiridion 1"),
    ],
    related: ["assent", "passions", "prohairesis"],
  },
  {
    slug: "assent",
    title: "Assent",
    original: "synkatathesis · συγκατάθεσις",
    category: "Mind",
    definition:
      "Accepting an impression or proposition as true; a central point of responsibility in Stoic accounts of judgment.",
    explanation:
      "We can pause, test evidence, and withhold assent when a claim is unclear. This is not endless skepticism: action often requires a reasonable judgment under uncertainty. The practice is to avoid mistaking a first impression for settled fact.",
    misconception:
      "Withholding assent is not denying a real injury or pretending that difficult circumstances do not exist.",
    example:
      "Before accepting “I always fail,” examine the evidence and distinguish one setback from an entire life.",
    sources: [
      source("discourses", "1-28", "Epictetus, Discourses 1.28"),
      source("discourses", "2-18", "Epictetus, Discourses 2.18"),
    ],
    related: ["impressions", "wisdom", "passions"],
  },
  {
    slug: "indifferents",
    title: "Indifferents",
    original: "adiaphora · ἀδιάφορα",
    category: "Ethics",
    definition:
      "Things that are neither moral good nor moral evil in themselves, such as health, wealth, reputation, and their opposites.",
    explanation:
      "The term concerns moral value, not emotional indifference. Many externals have selective value and are normally worth pursuing. A person can seek medical care, protect a livelihood, and care deeply for family without claiming these are the sole conditions of a good life.",
    misconception: "“Indifferent” does not mean worthless, irrelevant, or undeserving of care.",
    example:
      "Seek good treatment for an illness while recognizing that illness does not make you a worse person.",
    sources: [
      source("letters", "82", "Seneca, Letter 82"),
      source("discourses", "2-5", "Epictetus, Discourses 2.5"),
    ],
    related: ["preferred-indifferents", "virtue", "appropriate-action"],
  },
  {
    slug: "preferred-indifferents",
    title: "Preferred Indifferents",
    original: "proēgmena · προηγμένα",
    category: "Ethics",
    definition:
      "Externals with natural selective value, such as health and adequate resources, that are ordinarily reasonable to choose.",
    explanation:
      "A preference is conditional on virtue and circumstances. Wealth is normally preferable to poverty, but not when obtaining it requires injustice. Stoic ethics therefore combines concern for practical outcomes with limits on what may be done to obtain them.",
    misconception: "A preferred indifferent is not a secret second highest good alongside virtue.",
    example: "Pursue a promotion, but refuse to sabotage a colleague to secure it.",
    sources: [
      source("letters", "92", "Seneca, Letter 92"),
      source("discourses", "2-5", "Epictetus, Discourses 2.5"),
    ],
    related: ["indifferents", "reservation", "justice"],
  },
  {
    slug: "appropriate-action",
    title: "Appropriate Action",
    original: "kathēkon · καθῆκον",
    category: "Ethics",
    definition:
      "An action for which a reasonable justification can be given, fitting one’s nature, circumstances, and relationships.",
    explanation:
      "Stoic duties are concrete: a parent, friend, citizen, and colleague have obligations shaped by those roles. A fitting action is not automatically the perfectly virtuous action of the sage; intention and understanding matter as well as outward behavior.",
    misconception: "Stoic duty is not blind obedience to every social expectation or authority.",
    example: "Check on a vulnerable neighbor because your shared circumstances call for care.",
    sources: [
      source("discourses", "2-10", "Epictetus, Discourses 2.10"),
      source("enchiridion", "30", "Epictetus, Enchiridion 30"),
    ],
    related: ["justice", "oikeiosis", "cosmopolitanism"],
  },
  {
    slug: "oikeiosis",
    title: "Oikeiosis",
    original: "οἰκείωσις · affiliation",
    category: "Social Life",
    definition:
      "The process of recognizing something as one’s own or belonging with oneself, used in Stoic accounts of self-preservation and social concern.",
    explanation:
      "It begins with an organism’s orientation toward its own constitution. In human ethical development it helps explain expanding concern for others. Hierocles’ circles are a later illustration of bringing wider groups into closer concern, not a slogan about abandoning every special relationship.",
    misconception:
      "Oikeiosis is not simple selfishness, nor does universal concern erase particular responsibilities.",
    example:
      "Extend the consideration you give your household to a coworker or stranger affected by your choices.",
    sources: [
      source("letters", "121", "Seneca, Letter 121"),
      source("letters", "95", "Seneca, Letter 95"),
    ],
    related: ["justice", "cosmopolitanism", "sympatheia"],
  },
  {
    slug: "cosmopolitanism",
    title: "Cosmopolitanism",
    original: "kosmopolitēs · citizen of the world",
    category: "Social Life",
    definition:
      "The idea that human beings belong to a wider moral community beyond local citizenship or group identity.",
    explanation:
      "Shared rational nature grounds obligations across borders and social divisions. Ancient Stoics did not consistently live up to modern egalitarian ideals; the surviving texts should be read alongside their historical exclusions and hierarchies.",
    misconception:
      "Being a citizen of the world does not mean having no duties to the people immediately around you.",
    example: "Consider how a purchasing decision affects workers you will never meet.",
    sources: [
      source("discourses", "1-9", "Epictetus, Discourses 1.9"),
      source("meditations", "4", "Marcus Aurelius, Meditations 4.4"),
    ],
    related: ["oikeiosis", "justice", "nature"],
  },
  {
    slug: "sympatheia",
    title: "Sympatheia",
    original: "συμπάθεια · interconnectedness",
    category: "Nature",
    definition:
      "The mutual connectedness of parts of the cosmos within ancient Stoic natural philosophy.",
    explanation:
      "The Stoics understood nature as an ordered, living whole. Marcus draws ethical reminders from the dependence of parts on the whole. Modern ecological analogies can illuminate this idea but should not be mistaken for the ancient physical theory itself.",
    misconception:
      "It is not simply empathy, nor scientific proof that the universe arranges personal rewards.",
    example:
      "Notice the network of people, materials, and natural processes behind an ordinary meal.",
    sources: [
      source("meditations", "6", "Marcus Aurelius, Meditations 6.38"),
      source("meditations", "7", "Marcus Aurelius, Meditations 7.9"),
    ],
    related: ["logos", "nature", "cosmopolitanism"],
  },
  {
    slug: "logos",
    title: "Logos",
    original: "λόγος · reason",
    category: "Nature",
    definition:
      "Reason or rational account; in Stoic physics, the rational principle organizing the cosmos.",
    explanation:
      "The word has multiple uses across Greek philosophy. Ancient Stoicism links human reasoning to a providential cosmic order and a corporeal divine principle. Modern secular Stoics may retain the ethical emphasis without accepting that cosmology.",
    misconception:
      "Logos is not interchangeable with every later religious use of the word, or with “positive thinking.”",
    example: "Seek reasons for an action rather than treating impulse or popularity as enough.",
    sources: [
      source("meditations", "4", "Marcus Aurelius, Meditations 4"),
      source("on-providence", "1", "Seneca, On Providence 1"),
    ],
    related: ["nature", "fate", "sympatheia"],
  },
  {
    slug: "nature",
    title: "Living According to Nature",
    original: "kata physin · κατὰ φύσιν",
    category: "Nature",
    definition:
      "Living consistently with rational and social human nature within the wider order of the cosmos.",
    explanation:
      "For Stoics, nature is not a command to copy every instinct. Human beings are capable of reflection and cooperation, and living well develops those capacities. Ancient claims about providence and natural order remain open to philosophical criticism.",
    misconception:
      "“Natural” does not automatically mean morally right, and Stoicism is not a justification for every existing social arrangement.",
    example:
      "Use reason to settle a disagreement and remember that the other person belongs to your human community.",
    sources: [
      source("on-a-happy-life", "3", "Seneca, On the Happy Life 3"),
      source("meditations", "2", "Marcus Aurelius, Meditations 2.1"),
    ],
    related: ["logos", "justice", "virtue"],
  },
  {
    slug: "fate",
    title: "Fate",
    original: "heimarmenē · εἱμαρμένη",
    category: "Nature",
    definition: "The ordered causal sequence of events in ancient Stoic accounts of the universe.",
    explanation:
      "Stoics combine causal determinism with responsibility for action: our deliberation is itself part of the causal world, not outside it. Modern readers can distinguish accepting what has happened from accepting every ancient claim about providence.",
    misconception: "Fate is not a reason to stop trying, neglect prevention, or excuse wrongdoing.",
    example:
      "Accept that a missed train has already happened; make a responsible plan for what follows.",
    sources: [
      source("enchiridion", "52", "Epictetus, Enchiridion, Long §52"),
      source("letters", "107", "Seneca, Letter 107"),
    ],
    related: ["reservation", "amor-fati", "logos"],
  },
  {
    slug: "reservation",
    title: "The Reserve Clause",
    original: "hupexairesis · ὑπεξαίρεσις",
    category: "Agency",
    definition:
      "Undertaking an intention with the qualification that its outcome depends on circumstances beyond one’s agency.",
    explanation:
      "The familiar paraphrase is “if nothing prevents.” One aims seriously at an appropriate result while remaining prepared to revise the plan. This preserves effort without turning an external success into an unconditional demand.",
    misconception:
      "A reserve clause is not a halfhearted commitment or an excuse for poor preparation.",
    example:
      "Plan to help a friend move, while recognizing that illness or an emergency may require a different form of help.",
    sources: [
      source("enchiridion", "4", "Epictetus, Enchiridion 4"),
      source("meditations", "6", "Marcus Aurelius, Meditations 6.50"),
    ],
    related: ["control", "preferred-indifferents", "fate"],
  },
  {
    slug: "passions",
    title: "Passions",
    original: "pathē · πάθη",
    category: "Mind",
    definition:
      "Excessive or irrational impulses, associated with mistaken judgments about good and evil.",
    explanation:
      "Stoic categories include distress, fear, appetite, and pleasure understood as irrational elation. These are technical categories, not a denial of every feeling. Ancient accounts differ from modern psychology and should not replace clinical advice.",
    misconception:
      "The Stoic aim is not emotional numbness or suppressing distress instead of seeking help.",
    example:
      "Examine the judgment “I must be admired to be worth anything” rather than merely hiding the anxiety it creates.",
    sources: [
      source("on-anger", "2-1", "Seneca, On Anger 2.1"),
      source("discourses", "3-2", "Epictetus, Discourses 3.2"),
    ],
    related: ["apatheia", "good-feelings", "assent"],
  },
  {
    slug: "apatheia",
    title: "Apatheia",
    original: "ἀπάθεια · freedom from passions",
    category: "Mind",
    definition:
      "Freedom from the disordered passions of Stoic theory, not freedom from all feeling.",
    explanation:
      "The ideal wise person can experience rational joy, wish, and caution. A Stoic can love, care, and participate in relationships without making another person a possession. Apatheia describes an ethical ideal, not a demand to shame oneself for ordinary emotional difficulty.",
    misconception: "Apatheia is not apathy, coldness, or refusing to grieve.",
    example:
      "Respond to someone’s suffering with care without allowing panic to determine your action.",
    sources: [
      source("letters", "9", "Seneca, Letter 9"),
      source("on-anger", "2-3", "Seneca, On Anger 2.3"),
    ],
    related: ["passions", "good-feelings", "justice"],
  },
  {
    slug: "good-feelings",
    title: "Good Feelings",
    original: "eupatheiai · εὐπάθειαι",
    category: "Mind",
    definition:
      "Rational affective responses associated with the wise person: joy, wish, and caution.",
    explanation:
      "These categories make clear that Stoic ethics is not a theory of total emotional elimination. The distinction concerns the judgments supporting a feeling and the object toward which it is directed.",
    misconception:
      "A pleasant feeling is not automatically a eupatheia; the ancient term refers to a rationally grounded ethical response.",
    example: "Take quiet joy in an honest action rather than needing praise to make it satisfying.",
    sources: [
      source("letters", "23", "Seneca, Letter 23"),
      source("letters", "59", "Seneca, Letter 59"),
    ],
    related: ["apatheia", "passions", "virtue"],
  },
  {
    slug: "askesis",
    title: "Askesis",
    original: "ἄσκησις · training",
    category: "Practice",
    definition:
      "Deliberate exercise or training through which philosophical understanding becomes a way of acting.",
    explanation:
      "Stoic exercises work on desire, action, and judgment. Epictetus warns against conspicuous or purposeless difficulty. Training should serve character and our relationships, not become a performance of toughness.",
    misconception: "More discomfort is not automatically more virtue.",
    example: "Practice pausing before assent in a familiar irritation, then review what changed.",
    sources: [
      source("discourses", "3-12", "Epictetus, Discourses 3.12"),
      source("enchiridion", "47", "Epictetus, Enchiridion 47"),
    ],
    related: ["assent", "premeditation", "virtue"],
  },
  {
    slug: "premeditation",
    title: "Premeditation of Adversity",
    original: "premeditatio malorum · anticipating difficulties",
    category: "Practice",
    definition:
      "Considering possible difficulties in advance so that preparation and judgment can replace surprise or panic.",
    explanation:
      "Seneca encourages rehearsing adversity and recognizing that fortune can change. A useful modern exercise is limited, practical, and ends with a response plan. It is not repeated catastrophic visualization. If it increases distress, stop and choose a grounding exercise instead.",
    misconception:
      "This practice does not mean expecting the worst constantly or blaming yourself for anxiety.",
    example:
      "Before a journey, consider one plausible disruption and decide on a sensible backup plan.",
    sources: [
      source("letters", "91", "Seneca, Letter 91"),
      source("enchiridion", "4", "Epictetus, Enchiridion 4"),
    ],
    related: ["reservation", "courage", "askesis"],
  },
  {
    slug: "memento-mori",
    title: "Memento Mori",
    original: "remember that you will die",
    category: "Practice",
    definition:
      "A reminder of mortality used to clarify priorities and the responsible use of time.",
    explanation:
      "The Latin phrase is a conventional label, not the title of a single ancient Stoic doctrine. Marcus and Seneca repeatedly reflect on death. The point is to live well now, not to deny grief or make life feel pointless.",
    misconception:
      "Remembering death is not a command to be morbid or indifferent to the preservation of life.",
    example: "Make time for a conversation you keep postponing with someone you love.",
    sources: [
      source("meditations", "2", "Marcus Aurelius, Meditations 2"),
      source("letters", "26", "Seneca, Letter 26"),
    ],
    related: ["virtue", "premeditation", "fate"],
  },
  {
    slug: "amor-fati",
    title: "Amor Fati",
    original: "love of fate · a later label",
    category: "Later Terminology",
    definition:
      "A later phrase, especially associated with Nietzsche, often used today for an attitude of embracing life’s circumstances.",
    explanation:
      "Ancient Stoics teach willing acceptance of what occurs and cooperation with nature. Calling this “amor fati” can be useful shorthand, but the Latin slogan is not a technical term used by Epictetus or Marcus. Acceptance need not mean approving harm or injustice.",
    misconception: "It is inaccurate to present the phrase itself as an ancient Stoic quotation.",
    example:
      "Work constructively with an unwanted change while still addressing its preventable harms.",
    sources: [
      source("enchiridion", "8", "Epictetus, Enchiridion 8"),
      source("meditations", "4", "Marcus Aurelius, Meditations 4.23"),
    ],
    related: ["fate", "reservation", "justice"],
  },
  {
    slug: "ataraxia",
    title: "Ataraxia",
    original: "ἀταραξία · undisturbedness",
    category: "Related Traditions",
    definition:
      "Freedom from disturbance, especially prominent as an ideal in Epicurean and Pyrrhonian philosophy.",
    explanation:
      "The word also occurs in discussions of Stoic tranquility, but it should not displace virtue as the Stoic highest good. Different schools give different accounts of how tranquility is obtained and what role it plays in a good life.",
    misconception:
      "Stoicism, Epicureanism, and skepticism are not interchangeable systems of stress management.",
    example:
      "When comparing schools, ask whether tranquility is the goal itself or a result of another kind of life.",
    sources: [
      source("on-peace-of-mind", "2", "Seneca, On Tranquillity of Mind 2"),
      source("letters", "9", "Seneca, Letter 9"),
    ],
    related: ["apatheia", "virtue", "passions"],
  },
];
