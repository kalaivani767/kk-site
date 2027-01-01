import Image from "next/image";
import { IconArrowRight } from "./Icons";
import { getT } from "../../lib/i18n/server";

const milestones = [
  {
    image: "/timeline/foundation.png",
    year: "July 2025",
    title: "Foundation",
    description: "Built on trust, integrity and commitment.",
  },
  {
    image: "/timeline/growth.png",
    year: "December 2025",
    title: "Growth",
    description: "Empowering customers with property solutions.",
  },
  {
    image: "/timeline/expansion.png",
    year: "March 2026",
    title: "Expansion",
    description: "Connecting more people with land opportunities.",
  },
  {
    image: "/timeline/excellence.png",
    year: "June 2026",
    title: "Excellence",
    description: "Delivering professional and customer-focused service.",
  },
];

export default async function Timeline() {
  const t = await getT();
  return (
    <section className="bg-[#f3ece0] py-16 lg:py-24">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 px-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12 lg:px-12">
        {/* Text */}
        <div>
          <p className="mb-3 flex items-center gap-3 text-[13px] font-medium tracking-[0.15em] text-[#8a601e]">
            {t("OUR EXPERIENCE")}
            <span className="h-px w-8 bg-[#c8974a]" />
          </p>
          <h2 className="font-serif text-4xl leading-tight text-[#151a2d] sm:text-5xl">
            {t("A Legacy of")}
            <br />
            <span className="text-[#8a601e]">{t("Excellence")}</span>
          </h2>
          <p className="mt-6 max-w-sm text-[16px] leading-relaxed text-[#151a2d]/75">
            {t("From humble beginnings to becoming a reliable real estate brand, our journey reflects our dedication, hard work and the trust of our customers.")}
          </p>
          <a
            href="/projects"
            className="mt-8 inline-flex items-center gap-2 bg-[#151a2d] px-7 py-4 text-[13px] font-semibold tracking-[0.1em] text-[#c8974a] transition hover:bg-[#1f2540]"
          >
            {t("EXPLORE OUR PROJECTS")}
            <IconArrowRight className="h-4 w-4" />
          </a>
        </div>

        {/* Timeline */}
        <div className="relative grid grid-cols-2 gap-y-12 sm:grid-cols-4 sm:gap-y-0">
          <div className="pointer-events-none absolute left-[12.5%] right-[12.5%] top-8 hidden h-px bg-[#c8974a]/40 sm:block" />

          {milestones.map((m) => (
            <div key={m.year} className="relative flex flex-col items-center text-center">
              <span className="relative z-10 h-16 w-24 overflow-hidden border border-[#c8974a]/40 bg-black">
                <Image src={m.image} alt="" fill sizes="96px" className="object-contain p-1" />
              </span>
              <p className="mt-4 text-[16px] font-semibold text-[#151a2d]">
                {t(m.year)}
              </p>
              <p className="text-[14px] font-medium tracking-[0.04em] text-[#8a601e]">
                {t(m.title)}
              </p>
              <p className="mt-2 max-w-[140px] text-[14px] leading-relaxed text-[#151a2d]/75">
                {t(m.description)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
