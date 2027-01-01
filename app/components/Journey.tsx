import Link from "next/link";
import { SITE } from "../lib/site";
import { getT } from "../lib/i18n/server";

const highlights = [
  { title: "18 Months of Trust", description: "Serving customers with dedication and integrity." },
  { title: "Dreams into Reality", description: "Helping families find their ideal properties." },
  { title: "Smart Investment Opportunities", description: "Connecting investors with promising real estate options." },
  { title: "Customer First", description: "Providing personalized guidance at every step." },
  { title: "Committed to Growth", description: "Building lasting relationships and brighter futures." },
];

const actions = [
  { label: "EXPLORE PROPERTIES", href: "/projects" },
  { label: "INVEST WITH US", href: "/contact#investor" },
  { label: "CONTACT US", href: "/contact" },
];

export default async function Journey() {
  const t = await getT();
  return (
    <section className="bg-[#f3ece0] py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <h2 className="text-center font-serif text-4xl leading-tight text-[#151a2d] sm:text-5xl">
          {t("Our Journey")}
        </h2>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {highlights.map((item) => (
            <div key={item.title} className="border border-[#c8974a]/30 bg-white p-6">
              <h3 className="text-[16px] font-semibold text-[#151a2d]">{t(item.title)}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-[#151a2d]/75">{t(item.description)}</p>
            </div>
          ))}
        </div>

        <div className="mt-14 text-center">
          <p className="font-serif text-2xl text-[#151a2d] sm:text-3xl">
            {t("Your Property. Your Investment.")}{" "}<span className="text-[#8a601e]">{t("Our Commitment.")}</span>
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            {actions.map((action) => (
              <Link
                key={action.label}
                href={action.href}
                className="bg-[#151a2d] px-7 py-4 text-[13px] font-semibold tracking-[0.1em] text-[#c8974a] transition hover:bg-[#1f2540]"
              >
                {t(action.label)}
              </Link>
            ))}
          </div>
          <p className="mt-8 text-[16px] text-[#151a2d]/75">
            {t("Together, let's build your next dream.")}
          </p>
          <p className="mt-2 text-[16px] font-medium text-[#151a2d]">
            <a href={`tel:${SITE.officePhone.tel}`} className="hover:text-[#8a601e]">
              095142 26547
            </a>
            {" | "}
            <a href={SITE.website.href} className="hover:text-[#8a601e]">
              {SITE.website.display}
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
