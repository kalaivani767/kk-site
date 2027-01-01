import Image from "next/image";
import Link from "next/link";
import { getT } from "../lib/i18n/server";

type Feature = {
  icon: string;
  label: [string, string];
};

const features: Feature[] = [
  { icon: "/icons/home.svg", label: ["Property", "Buying & Selling"] },
  { icon: "/icons/crane.svg", label: ["Construction", "Services"] },
  { icon: "/icons/interior.svg", label: ["Interior", "Designing"] },
  { icon: "/icons/key.svg", label: ["End-to-End", "Solutions"] },
];

export default async function Hero() {
  const t = await getT();
  return (
<section className="relative overflow-hidden bg-[#faf8f3] lg:min-h-[680px]">
      <Image
            src="/site/home-hero.jpg"
            alt="Newly built two-storey South Indian family home in soft early morning light with coconut palms and distant hills"
            fill
            priority
            className="object-cover"


          />

           <div className="absolute inset-0 bg-[#faf8f3]/85 lg:bg-transparent lg:bg-gradient-to-r lg:from-[#faf8f3] lg:via-[#faf8f3]/50 lg:to-transparent" />

      <div className="mx-auto grid max-w-7xl grid-cols-1 lg:grid-cols-2 ">
        {/* Text column */}
        <div className="relative z-10 flex flex-col justify-center px-6 py-16 lg:px-12 lg:py-24">
          

          <h1 className="font-serif text-4xl leading-[1.1] text-[#151a2d] sm:text-6xl">
            {t("Your Dream Property,")}
            <br />
            <span className="text-[#8a601e]">{t("Our Commitment.")}</span>
          </h1>

          <p className="mt-6 max-w-md text-[16px] leading-relaxed text-[#151a2d]/75">
            {t("From finding the perfect property to complete construction and interiors – we provide end-to-end real estate solutions tailored to your needs.")}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 bg-[#151a2d] px-7 py-4 text-[13px] font-semibold tracking-[0.1em] text-[#c8974a] transition hover:bg-[#1f2540]"
            >
              {t("EXPLORE PROJECTS")}{" "}<span aria-hidden>→</span>
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 border border-[#c8974a] px-7 py-4 text-[13px] font-semibold tracking-[0.1em] text-[#151a2d] transition hover:bg-[#c8974a]/10"
            >
              {t("CONTACT US")}{" "}<span aria-hidden>→</span>
            </Link>
          </div>

          <div className="mt-14 grid grid-cols-2 gap-y-8 sm:grid-cols-4 sm:gap-x-6">
            {features.map((f) => (
              <div key={f.label.join(" ")} className="flex flex-col items-start gap-1 ">
                <Image src={f.icon} alt="" width={32} height={32} className="h-12 w-12 scale-[1.8]" />
                <p className="text-[13px] font-medium leading-snug tracking-[0.02em] text-[#151a2d]">
                  {t(f.label[0])}
                  <br />
                  {t(f.label[1])}
                </p>
              </div>
            ))}
          </div>
        </div>

        
      </div>
    </section>
  );
}
