"use client";

import { createContext, useContext, useMemo } from "react";
import { createTranslate, type Lang, type Messages } from "../lib/i18n/config";

const LanguageContext = createContext<{ lang: Lang; messages: Messages }>({
  lang: "en",
  messages: {},
});

export default function LanguageProvider({
  lang,
  messages,
  children,
}: {
  lang: Lang;
  messages: Messages;
  children: React.ReactNode;
}) {
  const value = useMemo(() => ({ lang, messages }), [lang, messages]);
  return <LanguageContext value={value}>{children}</LanguageContext>;
}

export const useLang = () => useContext(LanguageContext).lang;

/** Translator for client components. Server components use `getT`. */
export function useT() {
  const { messages } = useContext(LanguageContext);
  return useMemo(() => createTranslate(messages), [messages]);
}
