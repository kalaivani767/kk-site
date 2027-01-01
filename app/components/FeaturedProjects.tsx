import Image from "next/image";
import Link from "next/link";
import LoopVideo from "./LoopVideo";
import { IconArea, IconArrowRight, IconPin } from "./Icons";
import { projects } from "../lib/projects";
import { getT } from "../lib/i18n/server";

export default async function FeaturedProjects() {
  const t = await getT();
  return (
    <section className="bg-[#faf8f3] py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        {/* Section header */}
        <div className="mx-auto max-w-xl text-center">
          <p className="mb-3 flex items-center justify-center gap-3 text-[13px] font-medium tracking-[0.15em] text-[#8a601e]">
            <span className="h-px w-8 bg-[#c8974a]" />
            {t("OUR PORTFOLIO")}
            <span className="h-px w-8 bg-[#c8974a]" />
          </p>
          <h2 className="font-serif text-4xl leading-tight text-[#151a2d] sm:text-5xl">
            {t("Featured Projects")}
          </h2>
          <p className="mt-4 text-[16px] leading-relaxed text-[#151a2d]/75">
            {t("A selection of our finest developments — designed for comfort, built to last, and located where your life happens.")}
          </p>
        </div>

        {/* Cards */}
        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-3">
          {projects.slice(0, 6).map((project) => (
            <div
              key={project.name}
              className="group flex flex-col overflow-hidden border border-black/5 bg-white transition-shadow hover:shadow-xl"
            >
              <div className="relative h-64 w-full overflow-hidden">
                {project.video ? (
                  <LoopVideo
                    src={project.video}
                    poster={project.image}
                    label={t(project.name)}
                  />
                ) : (
                  <Image
                    src={project.image}
                    alt={project.name}
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                )}
                <span className="absolute left-4 top-4 bg-[#151a2d] px-3 py-1.5 text-[12px] font-semibold tracking-[0.06em] text-[#c8974a]">
                  {t(project.category).toUpperCase()}
                </span>
              </div>

              <div className="flex flex-1 flex-col items-start p-6">
                <p className="flex items-center gap-1.5 text-[13px] font-medium tracking-[0.04em] text-[#151a2d]/75">
                  <IconPin className="h-3.5 w-3.5 text-[#c8974a]" />
                  {t(project.location)}
                </p>
                <h3 className="mt-2 font-serif text-2xl text-[#151a2d]">
                  {t(project.name)}
                </h3>
                <p className="mt-1 text-[16px] font-semibold text-[#8a601e]">
                  {t(project.price)}
                </p>

                {project.area && (
                  <div className="mt-5 flex w-full items-center gap-1.5 border-t border-black/5 pt-5 text-[14px] text-[#151a2d]/75">
                    <IconArea className="h-4 w-4" /> {t(project.area)}
                  </div>
                )}

                <Link
                  href="/contact#form"
                  className="mt-auto inline-flex pt-6 items-center gap-2 text-[13px] font-semibold tracking-[0.08em] text-[#151a2d] transition group-hover:text-[#8a601e]"
                >
                  {t("ENQUIRE NOW")}
                  <IconArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-14 text-center">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 border border-[#151a2d] px-8 py-4 text-[13px] font-semibold tracking-[0.1em] text-[#151a2d] transition hover:bg-[#151a2d] hover:text-[#c8974a]"
          >
            {t("VIEW ALL PROJECTS")}
            <IconArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
