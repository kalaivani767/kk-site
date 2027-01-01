import { IconStar } from "./Icons";
import { getT } from "../lib/i18n/server";

type Testimonial = {
  name: string;
  location: string;
  quote: string;
};

const testimonials: Testimonial[] = [
  {
    name: "manoj 0805",
    location: "Google Review",
    quote: "Excellent response and works",
  },
  {
    name: "Lokesh .k",
    location: "Google Review",
    quote:
      "A trustworthy and professional team that puts customer satisfaction first. Everything from site visits to legal documentation was handled efficiently and with complete clarity. Truly one of the best real estate experiences I have had.",
  },
  {
    name: "srinivaasan m",
    location: "Google Review",
    quote:
      "TRUSTED REAL-ESTATE COMPANY I AM VERY HAPPY WITH DEALING WITH THIS COMPANY. LEGALLY PLOTS SALE I AM HAPPILY DTCP APPROVED PLOTS",
  },
];

const happyCustomers = [
  { name: "Muskan.S", place: "Krishnagiri" },
  { name: "Ganeshan", place: "Krishnagiri" },
];

export default async function Testimonials() {
  const t = await getT();
  return (
    <section className="bg-[#151a2d] py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <div className="mx-auto max-w-xl text-center">
          <p className="mb-3 flex items-center justify-center gap-3 text-[13px] font-medium tracking-[0.15em] text-[#c8974a]">
            <span className="h-px w-8 bg-[#c8974a]" />
            {t("CUSTOMER FEEDBACK")}
            <span className="h-px w-8 bg-[#c8974a]" />
          </p>
          <h2 className="font-serif text-4xl leading-tight text-white sm:text-5xl">
            {t("What Our Clients Say")}
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-3">
          {testimonials.map((review) => (
            <div
              key={review.name}
              className="flex flex-col justify-between border border-white/10 bg-white/[0.03] p-8"
            >
              <div>
                <div className="flex gap-1 text-[#c8974a]">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <IconStar key={i} className="h-4 w-4" />
                  ))}
                </div>
                <p className="mt-5 text-[16px] leading-relaxed text-white/80">
                  &ldquo;{review.quote}&rdquo;
                </p>
              </div>

              <div className="mt-8 flex items-center gap-3">
                <div className="flex h-11 w-11 flex-none items-center justify-center rounded-full bg-[#c8974a] text-[16px] font-semibold text-[#151a2d]">
                  {review.name[0].toUpperCase()}
                </div>
                <div>
                  <p className="text-[15px] font-semibold text-white">{review.name}</p>
                  <p className="text-[13px] text-white/70">{t(review.location)}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <h3 className="mt-14 text-center font-serif text-2xl text-white sm:text-3xl">
          {t("Our Happy Customers")}
        </h3>
        <ul className="mx-auto mt-6 grid max-w-2xl grid-cols-1 gap-5 sm:grid-cols-2">
          {happyCustomers.map((c) => (
            <li
              key={c.name}
              className="flex items-center gap-3 border border-white/10 bg-white/[0.03] p-6"
            >
              <span className="flex h-11 w-11 flex-none items-center justify-center rounded-full bg-[#c8974a] text-[16px] font-semibold text-[#151a2d]">
                {c.name[0]}
              </span>
              <div>
                <p className="text-[15px] font-semibold text-white">{c.name}</p>
                <p className="text-[13px] text-white/70">{t(c.place)}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
