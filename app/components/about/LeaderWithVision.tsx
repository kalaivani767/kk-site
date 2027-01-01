import Image from "next/image";
import { getT } from "../../lib/i18n/server";

const leaders = [
  { name: "KALAIVANI", role: "Founder & Director", photo: "/team/kalaivani.jpg" },
  { name: "PALANI MURUGA", role: "Founder & Managing Director", photo: "/team/palani-muruga.jpg" },
];

const about = {
  bio: [
    "Under their guidance, Kalaivani Real Estate has grown into a trusted name in Krishnagiri, helping families and investors find, build and own property with confidence.",
    "They believe real estate is built on trust — clear titles, approved layouts and honest dealings from the first site visit to the final handover.",
  ],
  highlights: ["DTCP & RERA approved projects", "Transparent dealings", "Customer-first approach"],
};

export default async function LeaderWithVision() {
  const t = await getT();
  return (
    <section className="bg-[#faf8f3] py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <div className="mx-auto max-w-xl text-center">
          <p className="mb-3 flex items-center justify-center gap-3 text-[13px] font-medium tracking-[0.15em] text-[#8a601e]">
            <span className="h-px w-8 bg-[#c8974a]" />
            {t("OUR LEADERS")}
            <span className="h-px w-8 bg-[#c8974a]" />
          </p>
          <h2 className="font-serif text-4xl leading-tight text-[#151a2d] sm:text-5xl">
            {t("Leader with Vision")}
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="grid grid-cols-2 gap-6">
            {leaders.map((leader) => (
              <div key={leader.name}>
                <div className="relative aspect-[4/5] w-full overflow-hidden border border-black/5">
                  <Image src={leader.photo} alt={leader.name} fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover" />
                </div>
                <p className="mt-4 font-serif text-xl text-[#151a2d] sm:text-2xl">{leader.name}</p>
                <p className="mt-1 text-[13px] font-medium tracking-[0.12em] text-[#8a601e]">
                  {t(leader.role).toUpperCase()}
                </p>
              </div>
            ))}
          </div>

          <div>
            <span className="block h-px w-16 bg-[#c8974a]" />
            <div className="mt-6 space-y-4">
              {about.bio.map((paragraph) => (
                <p key={paragraph} className="text-[16px] leading-relaxed text-[#151a2d]/75">
                  {t(paragraph)}
                </p>
              ))}
            </div>
            <ul className="mt-8 flex flex-wrap gap-3">
              {about.highlights.map((item) => (
                <li
                  key={item}
                  className="border border-[#c8974a]/40 px-4 py-2 text-[13px] font-semibold tracking-[0.04em] text-[#151a2d]"
                >
                  {t(item)}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
