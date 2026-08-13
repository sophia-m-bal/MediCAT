// Node port of scripts/validate_month.py — same [AUTO] rules from AUTHORING.md,
// runnable without Python:  node scripts/validate_month.mjs src/data/months/2026-08.ts
// (The .py file is the canonical spec for CI. This mirrors it for local use.)
// Note: only works on flat-literal month files (the authoring standard), not
// computed/generated ones.
import { readFileSync } from 'fs';

const CATEGORY = ["Wellness & Research","Degenerative/Chronic","Infectious","Genetic/Congenital","Autoimmune/Inflammatory","Acute/Traumatic","Wellness & Research"];
const FORBIDDEN = ["child abuse","shaken baby","non-accidental","crib death","sids","sudden infant death","stillbirth","miscarriage","abortion","suicide","self-harm","self harm","overdose","anorexia","bulimia","binge eating","diabulimia","eating disorder"];
const SYMPTOM = ["headache","rash","nausea","wheezing","vertigo","dyspnea","hearing loss","scales","macule","fainting","cough","fatigue","pain","itching","swelling","fever","dizziness"];

function loadDays(src) {
  const marker = 'MonthData = ';
  const i = src.indexOf(marker);
  const rest = src.slice(i + marker.length);
  const body = rest.slice(0, rest.indexOf('\nexport default')).replace(/^\s*\/\/.*$/gm, '').trim().replace(/;\s*$/, '');
  return new Function('return (' + body + ')')();
}
const utcDay = (iso) => { const [y, m, d] = iso.split('-').map(Number); return new Date(Date.UTC(y, m - 1, d)).getUTCDay(); };

function check(path) {
  const src = readFileSync(path, 'utf-8');
  const md = loadDays(src);
  const errors = [], warnings = [];
  const monthId = md.id;
  const [Y, M] = monthId.split('-').map(Number);
  const nDays = new Date(Date.UTC(Y, M, 0)).getUTCDate();
  for (let n = 1; n <= nDays; n++) { const iso = `${monthId}-${String(n).padStart(2, '0')}`; if (!md.days[iso]) errors.push(`missing day ${iso}`); }

  for (const [iso, d] of Object.entries(md.days)) {
    const cat = CATEGORY[utcDay(iso)];
    const wellness = cat === 'Wellness & Research';
    const expected = wellness ? 'wellness' : 'diagnose';
    if (d.mode !== expected) errors.push(`${iso}: mode '${d.mode}' expected '${expected}' (${cat})`);
    if (d.curriculumYear === undefined) errors.push(`${iso}: missing curriculumYear`);
    if (d.accepts === undefined) errors.push(`${iso}: missing accepts`);
    if (d.symptoms.length !== 5) errors.push(`${iso}: ${d.symptoms.length} clues (need 5)`);
    if (new Set(d.symptoms).size !== d.symptoms.length) errors.push(`${iso}: duplicate clues`);
    d.symptoms.forEach((c) => { if (c.length < 15) warnings.push(`${iso}: very short clue ${JSON.stringify(c)}`); });
    const markers = (d.narrative.match(/\[BLANK\]/g) || []).length;
    if (markers !== d.blanks.length) errors.push(`${iso}: ${markers} markers vs ${d.blanks.length} blanks`);
    if (d.blanks.length !== 5) warnings.push(`${iso}: ${d.blanks.length} blanks (house style 5)`);
    for (const b of d.blanks) if (!d.wordBank.includes(b)) errors.push(`${iso}: answer '${b}' absent from wordBank`);
    const dup = [...new Set(d.wordBank.filter((x, i, a) => a.indexOf(x) !== i))];
    if (dup.length) errors.push(`${iso}: duplicate wordBank chips ${JSON.stringify(dup)}`);
    const extras = new Set(d.wordBank).size - new Set(d.blanks).size;
    if (extras < 3) errors.push(`${iso}: ${extras} distractors (need >=3)`);
    if (wellness && d.accepts.length) warnings.push(`${iso}: wellness day has non-empty accepts`);
    if (!wellness) {
      const hay = (d.title + ' ' + (d.accepts || []).join(' ')).toLowerCase();
      for (const t of FORBIDDEN) if (hay.includes(t)) errors.push(`${iso}: forbidden term '${t}'`);
      const base = d.title.replace(/\s*\(.*?\)/g, '').trim().toLowerCase();
      if (SYMPTOM.includes(base)) errors.push(`${iso}: '${d.title}' is a symptom not a diagnosis`);
      const root = base.split(/[\s(]/)[0];
      if (root.length >= 5) { const stem = root.slice(0, 5); d.symptoms.forEach((c, i) => { if (c.toLowerCase().includes(stem)) errors.push(`${iso}: clue ${i + 1} leaks root '${stem}'`); }); }
    }
  }
  const pending = (src.match(/\/\/\s*VERIFY:/g) || []).length;
  if (pending) warnings.push(`${pending} unresolved // VERIFY flag(s)`);
  return { errors, warnings };
}

const paths = process.argv.slice(2);
if (!paths.length) { console.log('usage: node scripts/validate_month.mjs <month.ts> [...]'); process.exit(2); }
let totalE = 0, totalW = 0;
for (const p of paths) {
  let errors = [], warnings = [];
  try { ({ errors, warnings } = check(p)); }
  catch (e) { errors = [`could not parse (computed/non-literal file?): ${e.message}`]; }
  totalE += errors.length; totalW += warnings.length;
  console.log(`\n${p}  [${errors.length ? 'FAIL' : 'PASS'}]`);
  errors.forEach((e) => console.log('  x ' + e));
  warnings.forEach((w) => console.log('  ! ' + w));
  if (!errors.length && !warnings.length) console.log('  ok - all automated rules pass');
}
console.log(`\n${totalE} error(s), ${totalW} warning(s)`);
process.exit(totalE ? 1 : 0);
