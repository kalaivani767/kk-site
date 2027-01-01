import Image from "next/image";
import { IconCheck } from "./Icons";
import Link from "next/link";
import { getT } from "../lib/i18n/server";

const points = [
  "Transparent dealings, no hidden costs",
  "End-to-end support from search to handover",
  "Premium quality construction materials",
  "On-time project delivery, always",
];

export default async function AboutUs() {
  const t = await getT();
  return (
    <section className="bg-white py-16 lg:py-24">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-6 lg:grid-cols-2 lg:gap-20 lg:px-12">
        {/* Image */}
        <div className="relative">
          <div className="relative h-[420px] w-full overflow-hidden sm:h-[480px]">
            <Image
              src="/site/about-home.jpg"
              alt="Family seen from behind standing at the open gate of a new South Indian house in morning light with a rangoli on the ground"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          {/* Floating stat card */}
          <div className="absolute -bottom-8 right-0 flex items-center gap-4 bg-[#151a2d] px-7 py-6 shadow-xl sm:-right-8">
            <p className="font-serif text-4xl text-[#c8974a]">1.5</p>
            <p className="max-w-[110px] text-[13px] font-medium leading-snug tracking-[0.02em] text-white/80">
              {t("Years of Building Trust")}
            </p>
          </div>
        </div>

        {/* Text */}
        <div>
          <p className="mb-3 flex items-center gap-3 text-[13px] font-medium tracking-[0.15em] text-[#8a601e]">
            {t("WHO WE ARE")}
            <span className="h-px w-8 bg-[#c8974a]" />
          </p>
          <h2 className="font-serif text-4xl leading-tight text-[#151a2d] sm:text-5xl">
            {t("1.5 Years of")}
            <br />
            {t("Building Dreams.")}
          </h2>
          <p className="mt-4 text-[17px] font-medium text-[#8a601e]">
            {t("Building Trust. Creating Opportunities. Shaping Futures.")}
          </p>
          <p className="mt-6 max-w-lg text-[16px] leading-relaxed text-[#151a2d]/75">
            {t("At Kalaivani Real Estate Private Limited, we proudly celebrate 1.5 years of turning property dreams into reality. Our journey reflects trust, transparency, commitment, and a passion for creating valuable investment opportunities.")}
          </p>

          <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {points.map((point) => (
              <li key={point} className="flex items-start gap-3">
                <span className="mt-0.5 flex h-6 w-6 flex-none items-center justify-center rounded-full bg-[#c8974a]/10 text-[#c8974a]">
                  <IconCheck className="h-3.5 w-3.5" />
                </span>
                <span className="text-[15px] leading-snug text-[#151a2d]/80">
                  {t(point)}
                </span>
              </li>
            ))}
          </ul>

          <Link
            href="/about"
            className="mt-10 inline-flex items-center gap-2 bg-[#151a2d] px-7 py-4 text-[13px] font-semibold tracking-[0.1em] text-[#c8974a] transition hover:bg-[#1f2540]"
          >
            {t("LEARN MORE ABOUT US")}
          </Link>
        </div>
      </div>
    </section>
  );
}
