import Image from "next/image";
import Link from "next/link";
import { SITE } from "../lib/site";
import { getT } from "../lib/i18n/server";

export default async function CTA() {
  const t = await getT();
  return (
    <section className="relative overflow-hidden">
      <div className="relative min-h-[420px] w-full">
        <Image
          src="/site/cta-home.jpg"
          alt="Row of newly built contemporary South Indian houses with coconut palms along a paved street in late afternoon"
          fill
          className="object-cover"
        />
<div className="absolute inset-0 bg-gradient-to-r from-[#151a2d]/95 via-[#151a2d]/75 to-[#151a2d]/30" />
        <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col items-start justify-center px-6 py-24 lg:px-12">
          <p className="mb-3 flex items-center gap-3 text-[13px] font-medium tracking-[0.15em] text-[#c8974a]">
            {t("LET'S GET STARTED")}
            <span className="h-px w-8 bg-[#c8974a]" />
          </p>
          <h2 className="max-w-xl font-serif text-4xl leading-tight text-white sm:text-5xl">
            {t("Ready to Find Your Dream Property?")}
          </h2>
          <p className="mt-5 max-w-md text-[16px] leading-relaxed text-white/80">
            {t("Talk to our team today and take the first step toward buying, building, or selling with confidence.")}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link
              href="/contact#form"
              className="inline-flex items-center gap-2 bg-[#c8974a] px-8 py-4 text-[13px] font-semibold tracking-[0.1em] text-[#151a2d] transition hover:bg-[#d9a95c]"
            >
              {t("ENQUIRE NOW")}
            </Link>
            <a
              href={`tel:${SITE.officePhone.tel}`}
              className="inline-flex items-center gap-2 border border-white/40 px-8 py-4 text-[13px] font-semibold tracking-[0.1em] text-white transition hover:bg-white/10"
            >
              {t("CALL US")}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
