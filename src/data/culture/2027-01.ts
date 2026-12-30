// CULTURE & SOCIETY — January 2027 · 🧠 The Brain & Mind
//
// SAVE THIS AS:  src/data/culture/2027-01.ts
//
// MONTH-LEVEL, not day-level. Entries that map to a specific case carry
// `relatedDay` so those days can surface a highlighted pick; every other day
// inherits the month's collection.
//
// Unlike September — where there is no body of film about kidney disease —
// January is the richest month in the project for this section. Neurology has
// a deep literature, several landmark films, and an unusual number of people
// who chose to be public about their diagnosis.
//
// ── RULES FOR FAMOUS FACES (AUTHORING.md §2.3) ──────────────────────────────
//
// 1. LIVING PEOPLE REQUIRE DOCUMENTED PUBLIC SELF-DISCLOSURE, with the source
//    stored in the entry. Not "reportedly", not tabloid, not inference.
//    Attributing a condition to a living person who has not disclosed it is a
//    privacy violation and potentially defamatory.
// 2. NEVER INFER FROM APPEARANCE OR BEHAVIOUR.
// 3. PRESENT THE PERSON, NOT THE SPECIMEN. The purpose is de-stigmatisation.
// 4. HISTORICAL FIGURES need a well-documented public record.
//
// ⚠️ Entries with `verified: false` and an empty `source` have NOT been
// checked. Filter on `verified` before display:
//      const faces = january2027Faces.filter(f => f.verified);
// ─────────────────────────────────────────────────────────────────────────────

export type Disclosure = "self-disclosed" | "historical record";

export type FamousFace = {
  name: string;
  lived?: string;
  knownFor: string;
  condition: string;
  relatedDay?: string;
  story: string;
  disclosure: Disclosure;
  source: string;
  verified: boolean;
};

export type MediaPick = {
  title: string;
  year: number;
  medium: "Film" | "Documentary" | "Series" | "Book";
  creator: string;
  condition: string;
  relatedDay?: string;
  blurb: string;
  note?: string;
};

export type EthicsPrompt = {
  title: string;
  relatedDay?: string;
  setup: string;
  question: string;
  tension: string; // the strongest argument on each side, kept balanced
};

// ═══════════════════════════════════════════════════════════════════════════
// FAMOUS FACES
// ═══════════════════════════════════════════════════════════════════════════

export const january2027Faces: FamousFace[] = [
  {
    name: "Michael J. Fox",
    knownFor: "Actor — Back to the Future, Family Ties, Spin City",
    condition: "Young-onset Parkinson's disease",
    relatedDay: "2027-01-11",
    disclosure: "self-disclosed",
    verified: true,
    source: "https://www.michaeljfox.org/michaels-story",
    story:
      "He was 29, filming Doc Hollywood, when a tremor appeared in his little finger. He kept the diagnosis private for seven years and went public in 1998, during the third season of Spin City, once hiding it had become impossible. He has since said the decision was partly forced on him by press attention, and that it was hardest on his wife rather than on him. The foundation he started in 2000 has become one of the largest private funders of Parkinson's research in the world.",
  },
  {
    name: "Terry Pratchett",
    lived: "1948–2015",
    knownFor: "Author — the Discworld novels",
    condition: "Posterior cortical atrophy, a rare form of Alzheimer's",
    relatedDay: "2027-01-04",
    disclosure: "self-disclosed",
    verified: true,
    source: "https://www.alzheimers.org.uk/blog/terry-pratchett-alzheimers",
    story:
      "He announced it in 2007, aged 59, and called it an embuggerance — which is about as Pratchett a response as the English language allows. His was an unusual variant: posterior cortical atrophy, where Alzheimer's begins at the back of the brain rather than the middle, so the first thing to go is not memory but the ability to make sense of what the eyes are seeing. He went on writing, campaigned loudly, and said he never regretted going public for a single iota of a moment.",
  },
  {
    name: "Christopher Reeve",
    lived: "1952–2004",
    knownFor: "Actor — Superman",
    condition: "Spinal cord injury",
    relatedDay: "2027-01-22",
    disclosure: "self-disclosed",
    verified: false, // VERIFY: 1995 riding accident; C1-C2 injury; advocacy record
    source: "",
    story:
      "A fall from a horse in 1995 left him paralysed below the neck and dependent on a ventilator. He spent the rest of his life as the most visible advocate for spinal cord research there has ever been, and was candid about the early period when he did not want to continue. The foundation in his name still funds research and, deliberately, practical support for people living with paralysis now rather than only cures later.",
  },
  {
    name: "Selma Blair",
    knownFor: "Actor — Cruel Intentions, Legally Blonde",
    condition: "Multiple sclerosis",
    relatedDay: "2027-01-07",
    disclosure: "self-disclosed",
    verified: false, // VERIFY: 2018 Instagram disclosure; documentary Introducing, Selma Blair
    source: "",
    story:
      "She announced her diagnosis publicly in 2018, and has been unusually direct since about the parts that are rarely shown — the years of being told nothing was wrong, the fatigue, the speech difficulty, and the use of a cane as a practical object rather than a tragedy. A documentary followed her through treatment. Much of its value is in how ordinary it makes the day-to-day look.",
  },
  {
    name: "Ronald Reagan",
    lived: "1911–2004",
    knownFor: "40th President of the United States",
    condition: "Alzheimer's disease",
    relatedDay: "2027-01-04",
    disclosure: "self-disclosed",
    verified: false, // VERIFY: the handwritten November 1994 letter to the American people
    source: "",
    story:
      "In 1994 he announced his own diagnosis in a handwritten letter to the American public, written while he could still write it. He said he intended to live the remainder of his years doing the things he had always done, and that he hoped the openness might prompt greater awareness. It remains one of the most consequential acts of public disclosure about dementia by anyone, anywhere.",
  },
  {
    name: "Woody Guthrie",
    lived: "1912–1967",
    knownFor: "Folk musician — This Land Is Your Land",
    condition: "Huntington's disease",
    relatedDay: "2027-01-06",
    disclosure: "historical record",
    verified: false, // VERIFY: diagnosis history; his mother's illness; years hospitalised
    source: "",
    story:
      "His symptoms were put down to alcoholism for years before anyone recognised the disease that had also affected his mother. He spent his final years in hospital, by which point a generation of younger musicians were visiting him. His case did more than any other to make the condition visible, and his family later became central to the research effort that located the gene.",
  },
  {
    name: "Muhammad Ali",
    lived: "1942–2016",
    knownFor: "Boxer, three-time world heavyweight champion",
    condition: "Parkinson's disease",
    relatedDay: "2027-01-11",
    disclosure: "historical record",
    verified: false, // VERIFY: 1984 diagnosis; the debated link to head trauma
    source: "",
    story:
      "Diagnosed a few years after he stopped fighting, and visibly affected for three decades afterwards. Whether the boxing caused it is genuinely debated rather than settled, which is itself the point worth making — the question of how much repeated head trauma contributes is still open. He chose to remain in public throughout, including lighting the Olympic flame in 1996 with a visible tremor in front of several billion people.",
  },
];

// ═══════════════════════════════════════════════════════════════════════════
// MEDIA & FILM PICKS
//
// Blurbs are written from scratch, not adapted from synopses. Verify title,
// year and creator against TMDb or Open Library before shipping — those are
// facts and free to state. Don't ship poster art; it's licensed.
// ═══════════════════════════════════════════════════════════════════════════

export const january2027Media: MediaPick[] = [
  {
    title: "Still Alice",
    year: 2014,
    medium: "Film",
    creator: "Richard Glatzer and Wash Westmoreland",
    condition: "Young-onset Alzheimer's disease",
    relatedDay: "2027-01-04",
    blurb:
      "A linguistics professor in her fifties loses the thing her whole life was built on. It is told from inside her experience rather than from the family's, which is rarer than it should be, and it is very good on the specific indignity of knowing what is happening while it happens.",
  },
  {
    title: "Awakenings",
    year: 1990,
    medium: "Film",
    creator: "Penny Marshall",
    condition: "Encephalitis lethargica",
    relatedDay: "2027-01-12",
    blurb:
      "Based on Oliver Sacks's account of giving L-DOPA to survivors of the 1920s encephalitis epidemic who had been frozen in place for decades. They woke. Then, for most of them, it stopped working. The film is honest about that second part, which is why it lasts.",
  },
  {
    title: "My Left Foot",
    year: 1989,
    medium: "Film",
    creator: "Jim Sheridan",
    condition: "Cerebral palsy",
    relatedDay: "2027-01-13",
    blurb:
      "Christy Brown, the Irish writer and painter who had control of one foot and used it. Sharp, funny and completely unsentimental about him as a person — difficult, gifted, and not remotely interested in being an inspiration.",
  },
  {
    title: "The Diving Bell and the Butterfly",
    year: 2007,
    medium: "Film",
    creator: "Julian Schnabel",
    condition: "Locked-in syndrome after a stroke",
    relatedDay: "2027-01-01",
    blurb:
      "A magazine editor has a massive brainstem stroke and wakes able to move one eyelid. He dictated a book by blinking as an assistant read the alphabet aloud. Much of the film is shot from inside his eye, which sounds like a gimmick and is not.",
  },
  {
    title: "The Father",
    year: 2020,
    medium: "Film",
    creator: "Florian Zeller",
    condition: "Dementia",
    relatedDay: "2027-01-04",
    blurb:
      "The most effective thing ever made about dementia, because it refuses to let you stand outside it. Rooms change, actors playing the same person change, the chronology will not hold still. You are not watching confusion — you are being confused, deliberately.",
  },
  {
    title: "STILL: A Michael J. Fox Movie",
    year: 2023,
    medium: "Documentary",
    creator: "Davis Guggenheim",
    condition: "Parkinson's disease",
    relatedDay: "2027-01-11",
    blurb:
      "Fox on the seven years he hid it, the drinking, and what it is like to have a condition that takes away stillness from someone whose entire comic gift was movement. Funnier than it has any business being.",
  },
  {
    title: "Memento",
    year: 2000,
    medium: "Film",
    creator: "Christopher Nolan",
    condition: "Anterograde amnesia",
    blurb:
      "A man who cannot form new memories, told backwards so that the audience never knows what just happened either. The neurology is dramatised rather than accurate, but the structural trick teaches something real about what memory is for.",
    note: "Good paired with The Father: both use form rather than dialogue to put you inside a deficit.",
  },
  {
    title: "Brain on Fire",
    year: 2012,
    medium: "Book",
    creator: "Susannah Cahalan",
    condition: "Autoimmune encephalitis",
    relatedDay: "2027-01-12",
    blurb:
      "A journalist reconstructs the month she lost to an autoimmune attack on her own brain, from hospital records and video she has no memory of. She was nearly committed to a psychiatric ward before someone asked a different question. Among the best accounts of being misdiagnosed from the inside.",
  },
  {
    title: "The Man Who Mistook His Wife for a Hat",
    year: 1985,
    medium: "Book",
    creator: "Oliver Sacks",
    condition: "Neurological case studies",
    blurb:
      "The book that made neurology readable. Case studies of people whose brains fail in extremely specific ways — a man who cannot recognise objects, a woman who loses her sense of where her limbs are — written with more interest in the person than the deficit.",
  },
  {
    title: "Do No Harm",
    year: 2014,
    medium: "Book",
    creator: "Henry Marsh",
    condition: "Neurosurgery",
    blurb:
      "A neurosurgeon on his own mistakes, told without the usual self-flattery. Unusually honest about operating near the edge of what a person is, and about the days it goes wrong.",
  },
];

// ═══════════════════════════════════════════════════════════════════════════
// ETHICS LAB
//
// Dilemmas with genuine disagreement on both sides. These are not quizzes —
// there is no scored answer, and the `tension` field deliberately gives the
// strongest version of each position rather than a preferred one.
//
// January produces the best set in the project so far, because neurology
// repeatedly asks what a person is and who gets to decide for them.
// ═══════════════════════════════════════════════════════════════════════════

export const january2027Ethics: EthicsPrompt[] = [
  {
    title: "The test you cannot untake",
    relatedDay: "2027-01-06",
    setup:
      "Huntington's disease is caused by a single gene. A test can tell someone in their twenties, with near certainty, whether they will develop it decades from now — and there is nothing anyone can currently do to prevent it.",
    question: "Would you want to know? And should a parent's result be told to their children?",
    tension:
      "For: people make different lives with that information — about children, careers, time. Not knowing is its own kind of weight. Against: a result cannot be returned, there is no treatment to act on, and a positive test has reshaped lives for the worse. In practice a substantial majority of people at risk choose not to be tested, which is itself an answer worth taking seriously.",
  },
  {
    title: "The dial that changes who you are",
    relatedDay: "2027-01-03",
    setup:
      "Deep brain stimulation can quiet the tremor of Parkinson's dramatically. A small number of people have reported changes in mood, impulsivity or sense of self alongside it — and some have said they preferred themselves with the device on, while their family preferred them with it off.",
    question: "If a device changes someone's personality and they like the change, whose judgment counts?",
    tension:
      "For the patient: it is their brain, their symptoms, and their life to assess. For the family: the person judging the change is the person the change produced, which makes that judgment hard to treat as independent. Nobody has a clean answer to this and the literature openly says so.",
  },
  {
    title: "Reading intention",
    relatedDay: "2027-01-17",
    setup:
      "A brain-computer interface works by decoding the pattern produced when someone intends to move. Current systems are medical and consented. The underlying capability is the ability to read something from inside a person's head.",
    question: "Does thought need a legal protection of its own, separate from privacy and speech?",
    tension:
      "For: no existing right clearly covers data taken directly from neural activity, and protections written after a technology arrives tend to arrive late. Against: current devices decode narrow motor intention, not thoughts, and legislating against a capability nobody has yet can hamper the medical work that is actually helping people now.",
  },
  {
    title: "Who decides, and when",
    relatedDay: "2027-01-04",
    setup:
      "A person with dementia made clear wishes while they could. Years later, visibly content, they now want something those earlier wishes ruled out — or refuse something they once insisted on.",
    question: "Which version of the person should be honoured: the one who wrote it, or the one who is here?",
    tension:
      "For the earlier self: advance decisions exist precisely so that a person's settled values survive their capacity to defend them, and ignoring them makes the whole instrument worthless. For the present self: the person in front of you has interests now, and binding them to a stranger's instructions — even their own former self's — can mean overriding their evident wellbeing.",
  },
  {
    title: "A child who wants to play",
    relatedDay: "2027-01-16",
    setup:
      "Repeated head impacts in youth contact sport carry a risk that is real but hard to quantify for any individual child. The child wants to play, and the sport brings them friendship, exercise and discipline.",
    question: "Who should carry this decision — the child, the parent, the club, or the regulator?",
    tension:
      "For allowing it: risk exists in everything children do, the benefits of team sport are well evidenced, and families are generally the right people to weigh their own child's life. For restricting it: a twelve-year-old cannot meaningfully consent to a risk that may present in their fifties, and leaving it to parents puts the least informed families at the greatest disadvantage.",
  },
];

// ═══════════════════════════════════════════════════════════════════════════
// EDITORIAL NOTE
//
// January's diagnose days are deliberately all neurology — no mental health
// condition is the answer to a guessing game (see the month file's header for
// the reasoning). This section is where the mind half of "The Brain & Mind"
// does its work instead: the ethics prompts, the media picks, and the people
// who chose to speak publicly about conditions that are still whispered about.
//
// That split is intentional. If it ever stops feeling right, the thing to
// change is this section's weight, not the diagnose-day rule.
// ═══════════════════════════════════════════════════════════════════════════

export default {
  faces: january2027Faces,
  media: january2027Media,
  ethics: january2027Ethics,
};
