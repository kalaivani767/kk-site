"use client";

import { useTransition } from "react";
import { setLanguage } from "../lib/i18n/actions";
import { LANGUAGES } from "../lib/i18n/config";
import { useLang, useT } from "./LanguageProvider";

export default function LanguageSwitcher() {
  const lang = useLang();
  const t = useT();
  const [pending, startTransition] = useTransition();

  return (
    <select
      key={lang}
      aria-label={t("Choose language")}
      defaultValue={lang}
      disabled={pending}
      onChange={(e) => {
        const next = e.target.value;
        startTransition(() => setLanguage(next));
      }}
      className="h-11 cursor-pointer border border-[#c8974a]/50 bg-transparent px-1.5 text-[14px] font-medium text-[#151a2d] transition hover:border-[#c8974a] disabled:opacity-60 sm:px-2.5"
    >
      {LANGUAGES.map(({ code, label }) => (
        <option key={code} value={code} lang={code}>
          {label}
        </option>
      ))}
    </select>
  );
}
