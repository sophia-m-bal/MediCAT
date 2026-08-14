// Monthly ethical dilemmas for the Ethics Lab (Culture & Society tab).
// One per organ-system month, indexed 0 = January .. 11 = December.
// These are discussion prompts, not medical claims — kept balanced and
// respectful. Poll tallies in the UI are illustrative for now.

export interface EthicsDilemma {
  question: string;
  optionA: string; // the "yes / for" side
  optionB: string; // the "no / against" side
}

export const ETHICS: EthicsDilemma[] = [
  { // Jan — The Brain & Mind
    question: "If a brain scan could flag a child's high risk of a mental illness years early, should the parents be told?",
    optionA: "Yes — early support outweighs the worry.",
    optionB: "No — a label can become a burden the child never escapes.",
  },
  { // Feb — The Heart
    question: "When two patients need the only donor heart available, should the younger one always get priority?",
    optionA: "Yes — save the most years of life.",
    optionB: "No — need and time waiting should decide, not age.",
  },
  { // Mar — The Gut
    question: "Should sugary foods carry cigarette-style health warnings on the label?",
    optionA: "Yes — people deserve clear information.",
    optionB: "No — it's an overreach into personal choice.",
  },
  { // Apr — The Lungs
    question: "Should a lifelong smoker be lower priority for a lung transplant than a non-smoker?",
    optionA: "Yes — organs should go where they'll last longest.",
    optionB: "No — care shouldn't be a moral judgment.",
  },
  { // May — The Skin
    question: "Should tanning beds be banned for everyone, not just minors?",
    optionA: "Yes — the skin-cancer risk is well established.",
    optionB: "No — adults can weigh their own risks.",
  },
  { // Jun — The Blood
    question: "Should people be allowed to be paid for donating blood plasma?",
    optionA: "Yes — it increases a life-saving supply.",
    optionB: "No — it pressures the poor to sell their bodies.",
  },
  { // Jul — Muscles & Bones
    question: "If gene therapy could safely make muscles stronger, should athletes be allowed to use it?",
    optionA: "Yes — it's just the next step in training.",
    optionB: "No — it breaks the fairness at the heart of sport.",
  },
  { // Aug — The Eyes & Ears
    question: "Should all deaf infants receive cochlear implants, when many in Deaf culture see deafness as an identity, not a defect?",
    optionA: "Yes — give every child early access to sound.",
    optionB: "No — that profound choice should be the child's to make later.",
  },
  { // Sep — The Kidneys & Urinary
    question: "Should people be allowed to sell one of their two kidneys?",
    optionA: "Yes — it could end the transplant waiting list.",
    optionB: "No — the human body shouldn't be a marketplace.",
  },
  { // Oct — The Immune System
    question: "Should vaccines be required to attend public school?",
    optionA: "Yes — it protects everyone, including those who can't be vaccinated.",
    optionB: "No — medical decisions should stay with families.",
  },
  { // Nov — The Endocrine System
    question: "Should healthy but very short children be given growth hormone purely to be taller?",
    optionA: "Yes — height genuinely affects how people are treated.",
    optionB: "No — we shouldn't medicalize a normal difference.",
  },
  { // Dec — The Liver & Detox
    question: "Should someone whose liver failure was caused by drinking get equal priority for a transplant?",
    optionA: "Yes — addiction is an illness, not a crime.",
    optionB: "No — priority should favor the likeliest good outcome.",
  },
];

export const ethicsForMonth = (monthIndex0: number): EthicsDilemma =>
  ETHICS[monthIndex0] ?? ETHICS[0];
