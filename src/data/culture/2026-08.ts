// CULTURE & SOCIETY — August 2026 · 👁️ The Eyes & Ears
//
// Keyed to the MONTH, not the day. There is no film about dry eye and no famous
// face known for a stye. Deafness, blindness and Deaf culture, by contrast, have
// a deep body of film, memoir and documentary. Entries that map to a specific
// case carry `relatedDay`, so those days can highlight a pick; every other day
// inherits the month's collection.
//
// FAMOUS FACES rules (AUTHORING.md §2.3):
//  1. Living people require documented public SELF-DISCLOSURE — never inference,
//     never tabloid sourcing. `source` is the accountability mechanism; the UI
//     only shows entries with verified === true.
//  2. Never infer from appearance or behaviour (Bono's sunglasses are the
//     cautionary tale — assumed for 20 years, wrong until he said so himself).
//  3. Present the person, not the specimen. De-stigmatisation is the point.
//  4. Historical figures need a well-documented public record.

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

export const august2026Faces: FamousFace[] = [
  {
    name: "Bono",
    knownFor: "Singer, U2",
    condition: "Glaucoma",
    relatedDay: "2026-08-10",
    disclosure: "self-disclosed",
    verified: true,
    source: "https://www.nbcnews.com/health/bono-explains-sunglasses-u2-singer-says-he-has-glaucoma-1D80225189",
    story:
      "For two decades people assumed the sunglasses were a rock-star affectation. In 2014, on The Graham Norton Show, Bono said plainly that he'd had glaucoma for twenty years, that he had good treatment, and that he was going to be fine — then joked that everyone would now think of him as poor old blind Bono. Glaucoma can make eyes painfully sensitive to light and camera flash, which is the practical reason for the shades.",
  },
  {
    name: "Judi Dench",
    knownFor: "Actor — Shakespeare in Love, the James Bond films",
    condition: "Age-related macular degeneration",
    relatedDay: "2026-08-17",
    disclosure: "self-disclosed",
    verified: true,
    source: "https://deadline.com/2025/11/judi-dench-worsening-eyesight-macular-degeneration-1236631158/",
    story:
      "Diagnosed in 2012 and open about it ever since. She can no longer read a script, so friends repeat her lines to her until she has them. When the first reports appeared she asked that it not be overblown — this was something thousands of people were contending with, she said, and something she had learned to adapt to. She has gone on working.",
  },
  {
    name: "Claude Monet",
    lived: "1840–1926",
    knownFor: "Painter — the Water Lilies series",
    condition: "Cataracts",
    relatedDay: "2026-08-03",
    disclosure: "historical record",
    verified: true,
    source: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4408507/",
    story:
      "Monet's cataracts are visible in his paintings. From his sixties the cool end of the spectrum drained away — he complained that colours had lost their intensity, that reds looked muddy, that his work was growing darker. He began labelling his paint tubes and keeping them in a fixed order on the palette so he could find them by position rather than colour. His brushwork broadened; his palette ran hot with reds and yellows. He refused surgery for a decade, badly shaken when an operation ended Mary Cassatt's career. He finally had one eye done in 1923 — and afterwards destroyed many of the canvases he'd made at his worst.",
  },
  {
    name: "John Dalton",
    lived: "1766–1844",
    knownFor: "Chemist — atomic theory",
    condition: "Colour vision deficiency",
    relatedDay: "2026-08-05",
    disclosure: "historical record",
    verified: true,
    source: "https://www.science.org/doi/10.1126/science.7863342",
    story:
      "The first scientific paper on colour blindness, written in 1794, was Dalton writing about himself. He guessed the cause was a blue tint in the fluid of his eye and asked for them to be examined after his death; the 1844 autopsy found the fluid perfectly clear, so he was wrong. The eye was kept anyway. In 1995, DNA extracted from it showed he lacked the gene for the green pigment. The condition was called Daltonism for a century.",
  },
  {
    name: "Ludwig van Beethoven",
    lived: "1770–1827",
    knownFor: "Composer",
    condition: "Progressive hearing loss",
    relatedDay: "2026-08-16",
    disclosure: "historical record",
    verified: false, // VERIFY: Heiligenstadt Testament 1802; conversation books
    source: "",
    story:
      "He noticed it in his late twenties and hid it for years, terrified of what it would mean for a working musician. In 1802 he wrote a despairing letter to his brothers — never sent, found after his death — describing the humiliation of asking people to shout and of standing near an orchestra without hearing the woodwind. He kept composing anyway, latterly through written conversation books, and wrote some of his most celebrated work after his hearing had largely gone.",
  },
  {
    name: "Helen Keller",
    lived: "1880–1968",
    knownFor: "Author, lecturer, political activist",
    condition: "Deafblindness",
    relatedDay: "2026-08-15",
    disclosure: "historical record",
    verified: false, // VERIFY: illness at 19 months; Radcliffe 1904
    source: "",
    story:
      "An illness in infancy left her both deaf and blind. With Anne Sullivan she learned to read, write and speak, went to Radcliffe, and became the first deafblind person to earn a bachelor's degree. She then spent fifty years as a writer and campaigner — which is the part usually left out of the story, where she is more often frozen at the water pump aged seven.",
  },
  {
    name: "Marlee Matlin",
    knownFor: "Actor — Children of a Lesser God, CODA",
    condition: "Deafness",
    relatedDay: "2026-08-09",
    disclosure: "self-disclosed",
    verified: false, // VERIFY: Academy Award 1987; deaf since infancy
    source: "",
    story:
      "Deaf since infancy, and the youngest winner of the Best Actress Oscar when she took it for her first film. She has spent the decades since pushing for deaf actors to play deaf roles and for captioning as a default rather than an accommodation — including testifying before Congress on it.",
  },
  {
    name: "Evelyn Glennie",
    knownFor: "Solo percussionist",
    condition: "Profound deafness",
    relatedDay: "2026-08-08",
    disclosure: "self-disclosed",
    verified: false, // VERIFY: hearing loss from age 8; performs barefoot
    source: "",
    story:
      "One of the world's leading percussionists, profoundly deaf since childhood. She performs barefoot in order to feel pitch through the floor and through her body, and has spent a career objecting — politely and repeatedly — to being described as a deaf musician who overcame something, rather than as a musician who listens differently.",
  },
];

// Blurbs written from scratch, not adapted from synopses. Verify title, year and
// creator against TMDb or Open Library before shipping. No poster art — licensed.
export const august2026Media: MediaPick[] = [
  {
    title: "Sound of Metal",
    year: 2019,
    medium: "Film",
    creator: "Darius Marder",
    condition: "Sudden hearing loss",
    relatedDay: "2026-08-08",
    blurb:
      "A drummer loses his hearing over the course of days. The film's real subject is the argument that follows — whether this is a problem to be fixed or a life to be learned. Its sound design puts you inside his ears, and it is the most convincing depiction of hearing loss on film.",
  },
  {
    title: "CODA",
    year: 2021,
    medium: "Film",
    creator: "Siân Heder",
    condition: "Deafness",
    relatedDay: "2026-08-09",
    blurb:
      "The hearing daughter of deaf parents wants to leave home and sing. Won Best Picture, and cast deaf actors in the deaf roles — which is why it plays as a family drama rather than a lesson.",
  },
  {
    title: "Sound and Fury",
    year: 2000,
    medium: "Documentary",
    creator: "Josh Aronson",
    condition: "Cochlear implants",
    relatedDay: "2026-08-09",
    blurb:
      "Two branches of one family reach opposite conclusions about whether to give a deaf child a cochlear implant. Essential viewing alongside the implant case: it takes seriously the position that deafness is a culture and a language rather than a deficit to be corrected.",
    note: "The strongest counterweight in this collection to a purely medical framing of deafness.",
  },
  {
    title: "Notes on Blindness",
    year: 2016,
    medium: "Documentary",
    creator: "Peter Middleton and James Spinney",
    condition: "Blindness",
    blurb:
      "Built from the audio diaries John Hull recorded as he went blind in the 1980s. Quiet, unsentimental, and more interested in what a world without sight is actually like than in whether it is sad.",
  },
  {
    title: "The Miracle Worker",
    year: 1962,
    medium: "Film",
    creator: "Arthur Penn",
    condition: "Deafblindness",
    relatedDay: "2026-08-15",
    blurb:
      "Anne Sullivan teaching the young Helen Keller that things have names. Two Oscars, and still the version most people picture — worth pairing with the fact that Keller then had a fifty-year public career the film never reaches.",
  },
  {
    title: "Children of a Lesser God",
    year: 1986,
    medium: "Film",
    creator: "Randa Haines",
    condition: "Deafness",
    blurb:
      "A teacher at a school for the deaf and a former student who has no interest in learning to speak. Marlee Matlin won the Oscar for it at twenty-one.",
  },
  {
    title: "Ray",
    year: 2004,
    medium: "Film",
    creator: "Taylor Hackford",
    condition: "Blindness",
    blurb:
      "Ray Charles lost his sight in childhood and built one of the most influential careers in American music. The film is a straightforward biopic, but it's good on how ordinary his blindness was to him.",
  },
  {
    title: "Audible",
    year: 2021,
    medium: "Documentary",
    creator: "Matt Ogens",
    condition: "Deafness",
    blurb:
      "A season with the football team at a school for the deaf in Maryland. Short, and more about grief and adolescence than about hearing.",
  },
  {
    title: "The Mind's Eye",
    year: 2010,
    medium: "Book",
    creator: "Oliver Sacks",
    condition: "Vision loss and visual perception",
    relatedDay: "2026-08-07",
    blurb:
      "Case studies of people who lose the ability to read, or to recognise faces, or to see in depth — and a chapter on Sacks losing sight in one eye to a tumour, written as it happened. The best single book on what vision actually does.",
  },
  {
    title: "Seeing Voices",
    year: 1989,
    medium: "Book",
    creator: "Oliver Sacks",
    condition: "Deafness and sign language",
    blurb:
      "On deafness as a linguistic community rather than a medical condition, and on sign languages as full languages with their own grammar. Changed how a lot of hearing people think about this.",
  },
  {
    title: "Touching the Rock",
    year: 1990,
    medium: "Book",
    creator: "John Hull",
    condition: "Blindness",
    blurb:
      "The journals behind Notes on Blindness. Hull writes about rain giving a garden its shape, and about slowly losing the ability to picture his own children's faces.",
  },
  {
    title: "Planet of the Blind",
    year: 1998,
    medium: "Book",
    creator: "Stephen Kuusisto",
    condition: "Retinopathy of prematurity",
    blurb:
      "A memoir of growing up legally blind and spending years pretending otherwise — bluffing through school, walking into things, refusing a cane. Very good on the cost of passing.",
  },
];

export const august2026Culture = { faces: august2026Faces, media: august2026Media };
export default august2026Culture;
