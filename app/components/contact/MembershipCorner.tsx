import { SITE } from "../../lib/site";
import { getT } from "../../lib/i18n/server";

const benefits = [
  { title: "Trusted Connections", description: "Build meaningful relationships in real estate." },
  { title: "Property Opportunities", description: "Explore residential plots and land opportunities." },
  { title: "Investor Networking", description: "Connect with property owners and investors." },
  { title: "Professional Guidance", description: "Get support for your property requirements." },
  { title: "Growth Opportunities", description: "Explore collaborations and joint ventures." },
  { title: "Personalized Support", description: "Receive guidance tailored to your goals." },
];

export default async function MembershipCorner() {
  const t = await getT();
  return (
    <section id="membership" className="scroll-mt-20 bg-[#faf8f3] py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-3 flex items-center justify-center gap-3 text-[13px] font-medium tracking-[0.15em] text-[#8a601e]">
            <span className="h-px w-8 bg-[#c8974a]" />
            {t("MEMBERSHIP CORNER")}
            <span className="h-px w-8 bg-[#c8974a]" />
          </p>
          <h2 className="font-serif text-4xl leading-tight text-[#151a2d] sm:text-5xl">
            {t("The Kalaivani Circle")}
          </h2>
          <p className="mt-3 text-[17px] font-medium text-[#8a601e]">
            {t("Where Property Dreams Grow 🏡")}
          </p>
          <p className="mt-6 text-[17px] font-semibold text-[#151a2d]">
            {t("🤝 Become a Member – Kalaivani Real Estate")}
          </p>
          <p className="mt-1 text-[16px] text-[#151a2d]/75">{t("Connect. Collaborate. Grow.")}</p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((item) => (
            <div key={item.title} className="border border-[#c8974a]/30 bg-white p-6">
              <h3 className="text-[16px] font-semibold text-[#151a2d]">{t(item.title)}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-[#151a2d]/75">{t(item.description)}</p>
            </div>
          ))}
        </div>

        <div className="mx-auto mt-14 max-w-2xl text-center">
          <h3 className="font-serif text-3xl text-[#151a2d]">{t("Join Our Membership Network")}</h3>
          <p className="mt-4 text-[16px] leading-relaxed text-[#151a2d]/75">
            {t("Connect with Kalaivani Real Estate and explore new possibilities in property and investment.")}
          </p>
          <a
            href={`tel:${SITE.officePhone.tel}`}
            className="mt-8 inline-flex bg-[#151a2d] px-7 py-4 text-[13px] font-semibold tracking-[0.1em] text-[#c8974a] transition hover:bg-[#1f2540]"
          >
            {t("CONTACT US")} – +91 95142 26547
          </a>
        </div>
      </div>
    </section>
  );
}
