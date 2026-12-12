/**
 * The age is worked out at build time. The birth date is deliberately not in
 * this repository: it lives in the repository's Actions secrets as BIRTH_DATE
 * (YYYY-MM-DD) and reaches the build as an environment variable. Only the
 * resulting number is ever written to the page, the meta tags or any feed.
 *
 * The deploy workflow rebuilds every day, so the age turns over on the
 * birthday itself without anyone editing the copy.
 */
declare const process: { env: Record<string, string | undefined> };

const FALLBACK_AGE = 18;

type Birth = { year: number; month: number; day: number };

function readBirth(value: string | undefined): Birth | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec((value ?? '').trim());
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (!year || month < 1 || month > 12 || day < 1 || day > 31) return null;
  return { year, month, day };
}

function ageOn(birth: Birth, date: Date): number {
  const year = date.getUTCFullYear();
  const month = date.getUTCMonth() + 1;
  const day = date.getUTCDate();
  const hadBirthday = month > birth.month || (month === birth.month && day >= birth.day);
  return year - birth.year - (hadBirthday ? 0 : 1);
}

const birth = readBirth(process.env.BIRTH_DATE);
if (!birth && process.env.CI) {
  console.warn('BIRTH_DATE is not set; falling back to a fixed age.');
}

// Dates are judged in Cairo time, where the site's owner actually lives.
const cairoNow = new Date(Date.now() + 2 * 60 * 60 * 1000);

export const age = birth ? ageOn(birth, cairoNow) : FALLBACK_AGE;

/** English needs "a 17-year-old" but "an 18-year-old". */
export const ageArticle = /^(8|11|18)/.test(String(age)) ? 'an' : 'a';

/** The same article at the start of a sentence. */
export const ageArticleCap = ageArticle === 'an' ? 'An' : 'A';

/** Local builds may not have the secret; CI always does. */
export const ageIsEstimated = birth === null;
