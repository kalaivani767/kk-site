import { cookies } from "next/headers";
import { createTranslate, isLang, LANG_COOKIE, type Lang, type Messages } from "./config";
import { translations } from "./translations";

export async function getLang(): Promise<Lang> {
  const value = (await cookies()).get(LANG_COOKIE)?.value;
  return isLang(value) ? value : "en";
}

export function getMessages(lang: Lang): Messages {
  if (lang === "en") return {};
  return Object.fromEntries(
    Object.entries(translations).map(([english, t]) => [english.toLowerCase(), t[lang]])
  );
}

/** Translator for server components. Client components use `useT`. */
export async function getT() {
  return createTranslate(getMessages(await getLang()));
}
