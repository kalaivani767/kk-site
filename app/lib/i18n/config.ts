export const LANGUAGES = [
  { code: "en", label: "English" },
  { code: "ta", label: "தமிழ்" },
  { code: "kn", label: "ಕನ್ನಡ" },
  { code: "hi", label: "हिन्दी" },
] as const;

export type Lang = (typeof LANGUAGES)[number]["code"];

export const LANG_COOKIE = "lang";

export const isLang = (value: unknown): value is Lang =>
  LANGUAGES.some((l) => l.code === value);

/** Lower-cased English text -> translated text. Empty for English. */
export type Messages = Record<string, string>;

export type Translate = (english: string) => string;

/** Lookup ignores case, so "CONTACT US" and "Contact Us" share one entry. */
export const createTranslate =
  (messages: Messages): Translate =>
  (english) =>
    messages[english.toLowerCase()] ?? english;
