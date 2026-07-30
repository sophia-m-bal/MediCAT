// Month -> organ-system theme labels. Structural taxonomy only (no medical
// content), so the dashboard header can state the month's focus even before any
// month file is authored. Keep in sync with month files' `theme` when authored.

export interface MonthThemeInfo {
  name: string;
  emoji: string;
}

export const MONTH_THEMES: MonthThemeInfo[] = [
  { name: 'The Brain & Mind', emoji: '🧠' },      // Jan
  { name: 'The Heart', emoji: '❤️' },              // Feb
  { name: 'The Gut', emoji: '🍽️' },               // Mar
  { name: 'The Lungs', emoji: '🫁' },              // Apr
  { name: 'The Skin', emoji: '🧴' },               // May
  { name: 'The Blood', emoji: '🩸' },              // Jun
  { name: 'Muscles & Bones', emoji: '💪' },        // Jul
  { name: 'The Eyes & Ears', emoji: '👁️' },        // Aug
  { name: 'The Kidneys & Urinary', emoji: '🫘' },  // Sep
  { name: 'The Immune System', emoji: '🛡️' },      // Oct
  { name: 'The Endocrine System', emoji: '⚗️' },   // Nov
  { name: 'The Liver & Detox', emoji: '🧪' },      // Dec
];

export const themeForMonth = (monthIndex0: number): MonthThemeInfo =>
  MONTH_THEMES[monthIndex0] ?? MONTH_THEMES[0];
