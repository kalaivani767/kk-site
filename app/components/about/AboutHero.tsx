import Image from "next/image";
import { IconArrowRight } from "./Icons";
import { getT } from "../../lib/i18n/server";

export default async function AboutHero() {
  const t = await getT();
  return (
    <section className="relative overflow-hidden bg-[#151a2d] lg:min-h-[520px]">
      {/* Text */}
      <div className="relative z-10 mx-auto max-w-7xl px-6 pb-10 pt-14 lg:px-12 lg:py-24">
        <div className="max-w-md">
          <p className="mb-4 flex items-center gap-3 text-[13px] font-medium tracking-[0.15em] text-[#c8974a]">
            {t("ABOUT US")}
            <span className="h-px w-8 bg-[#c8974a]" />
          </p>

          <h1 className="font-serif text-4xl leading-[1.1] text-white sm:text-6xl">
            {t("Building Trust.")}
            <br />
            {t("Creating")}{" "}<span className="text-[#c8974a]">{t("Value.")}</span>
          </h1>

          <span className="mt-6 block h-px w-16 bg-[#c8974a]" />

          <p className="mt-6 max-w-sm text-[16px] leading-relaxed text-white/80">
            {t("Kalaivani Real Estate is a trusted name in real estate development, known for delivering spaces that inspire and stand the test of time.")}
          </p>

          <a
            href="#story"
            className="mt-8 inline-flex items-center gap-2 bg-[#c8974a] px-7 py-4 text-[14px] font-semibold tracking-[0.1em] text-[#151a2d] transition hover:bg-[#d9a95c]"
          >
            {t("DISCOVER OUR STORY")}
            <IconArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>

      {/* Image, diagonally clipped on large screens */}
      <div className="relative h-72 w-full sm:h-96 lg:absolute lg:inset-y-0 lg:right-0 lg:h-full lg:w-[64%] lg:[clip-path:polygon(30%_0,100%_0,100%_100%,0%_100%)]">
        <Image
          src="/site/about-hero.jpg"
          alt="Quiet residential street of independent South Indian houses after rain in overcast evening light"
          fill
          priority
          className="object-cover"
        />
      </div>
    </section>
  );
}
