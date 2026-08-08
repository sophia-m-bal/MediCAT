// Month -> organ-system theme labels. Structural taxonomy only (no medical
// content), so the dashboard header can state the month's focus even before any
// month file is authored. Keep in sync with month files' `theme` when authored.

export interface MonthThemeInfo {
  name: string;
  emoji: string;
  /** Squishy organ diagram, served from /public/organs/. */
  image: string;
}

export const MONTH_THEMES: MonthThemeInfo[] = [
  { name: 'The Brain & Mind', emoji: '🧠', image: '/organs/brain.png' },          // Jan
  { name: 'The Heart', emoji: '❤️', image: '/organs/heart.png' },                  // Feb
  { name: 'The Gut', emoji: '🍽️', image: '/organs/gut.png' },                     // Mar
  { name: 'The Lungs', emoji: '🫁', image: '/organs/lungs.png' },                  // Apr
  { name: 'The Skin', emoji: '🧴', image: '/organs/skin.png' },                    // May
  { name: 'The Blood', emoji: '🩸', image: '/organs/blood.png' },                  // Jun
  { name: 'Muscles & Bones', emoji: '💪', image: '/organs/muscles-bones.png' },    // Jul
  { name: 'The Eyes & Ears', emoji: '👁️', image: '/organs/eyes-ears.png' },        // Aug
  { name: 'The Kidneys & Urinary', emoji: '🫘', image: '/organs/kidneys.png' },    // Sep
  { name: 'The Immune System', emoji: '🛡️', image: '/organs/immune.png' },         // Oct
  { name: 'The Endocrine System', emoji: '⚗️', image: '/organs/endocrine.png' },   // Nov
  { name: 'The Liver & Detox', emoji: '🧪', image: '/organs/liver.png' },          // Dec
];

export const themeForMonth = (monthIndex0: number): MonthThemeInfo =>
  MONTH_THEMES[monthIndex0] ?? MONTH_THEMES[0];
