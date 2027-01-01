import { getT } from "../lib/i18n/server";

const stats = [
  { value: "1.5", label: "Years of Experience" },
  { value: "1200+", label: "Happy Clients" },
];

export default async function Stats() {
  const t = await getT();
  return (
    <section className="bg-[#151a2d]">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-x-4 gap-y-10 px-6 py-14 sm:gap-y-0 lg:px-12">
        {stats.map((stat, i) => (
          <div
            key={stat.label}
            className={`flex flex-col items-center text-center sm:border-white/10 ${
              i !== 0 ? "sm:border-l" : ""
            }`}
          >
            <p className="font-serif text-4xl text-[#c8974a] sm:text-5xl">
              {stat.value}
            </p>
            <p className="mt-2 text-[13px] font-medium tracking-[0.08em] text-white/80">
              {t(stat.label).toUpperCase()}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
