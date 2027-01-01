import { getT } from "../../lib/i18n/server";

export default async function InvestorCorner() {
  const t = await getT();
  return (
    <section id="investor" className="scroll-mt-20 bg-[#151a2d] py-16 lg:py-24">
      <div className="mx-auto max-w-3xl px-6 text-center lg:px-12">
          <p className="mb-3 flex items-center justify-center gap-3 text-[13px] font-medium tracking-[0.15em] text-[#c8974a]">
            <span className="h-px w-8 bg-[#c8974a]" />
            {t("INVESTOR CORNER")}
            <span className="h-px w-8 bg-[#c8974a]" />
          </p>
        <h2 className="font-serif text-4xl leading-tight text-white sm:text-5xl">
          {t("Invest Today. Own Tomorrow. Build Your Legacy.")}
        </h2>
        <p className="mt-4 text-[16px] text-white/80">{t("Kalaivani Real Estate Private Limited")}</p>

        <div className="mt-12 border border-[#c8974a]/40 bg-white/[0.03] p-8 sm:p-10">
          <p className="text-[16px] font-semibold text-[#c8974a]">
            {t("⭐ Exclusive Investment Opportunity")}
          </p>
          <p className="mt-4 font-serif text-2xl text-white sm:text-[26px]">
            {t("₹2,00,000 Investment | 2 Years | Your Own Plot")}
          </p>
          <p className="mt-4 text-[15px] font-semibold tracking-[0.04em] text-white">
            {t("INVEST ₹2 LAKHS TODAY AND RECEIVE A PLOT AFTER 2 YEARS.")}
          </p>
          <p className="mt-4 text-[15px] leading-relaxed text-[#c8974a]">
            {t("Proposed offer, subject to confirmed project details, applicable approvals and a written agreement.")}
          </p>
          <p className="mt-6 text-[16px] leading-relaxed text-white/80">
            {t("Turn your investment into a tangible property asset through Kalaivani Real Estate Private Limited's proposed land ownership programme.")}
          </p>
          <p className="mt-4 text-[16px] leading-relaxed text-white/80">
            {t("Under this programme, an individual who invests ₹2,00,000 (Two Lakh Rupees) will receive a plot of land after completing 24 months, in accordance with the agreed terms and conditions.")}
          </p>
        </div>
      </div>
    </section>
  );
}
