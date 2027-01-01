import Navbar from "./Navbar";
import Footer from "./Footer";
import { SITE } from "../lib/site";
import { getT } from "../lib/i18n/server";

export type LegalSection = { heading: string; body: string[] };

export default async function LegalPage({
  title,
  updated,
  intro,
  sections,
}: {
  title: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
}) {
  const translate = await getT();
  const t = (text: string) =>
    translate(text)
      .replaceAll("{email}", SITE.email)
      .replaceAll("{phone}", SITE.officePhone.display)
      .replaceAll("{address}", SITE.addressLines.map(translate).join(" "));
  return (
    <>
      <Navbar />
      <section className="bg-[#faf8f3] py-16 lg:py-24">
        <div className="mx-auto max-w-3xl px-6 lg:px-12">
          <p className="mb-3 text-[13px] font-medium tracking-[0.15em] text-[#8a601e]">
            {t("LEGAL")}
          </p>
          <h1 className="font-serif text-4xl leading-tight text-[#151a2d] sm:text-5xl">
            {t(title)}
          </h1>
          <p className="mt-3 text-[14px] text-[#151a2d]/75">{t("Last updated:")}{" "}{t(updated)}</p>
          <p className="mt-8 text-[16px] leading-relaxed text-[#151a2d]/75">{t(intro)}</p>

          <div className="mt-10 space-y-10">
            {sections.map((section, i) => (
              <div key={section.heading}>
                <h2 className="font-serif text-2xl text-[#151a2d]">
                  {i + 1}. {t(section.heading)}
                </h2>
                <div className="mt-3 space-y-3">
                  {section.body.map((p) => (
                    <p key={p} className="text-[16px] leading-relaxed text-[#151a2d]/75">
                      {t(p)}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}
