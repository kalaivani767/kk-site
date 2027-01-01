"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import LoopVideo from "../LoopVideo";
import { IconArea, IconArrowRight, IconBath, IconBed, IconPin } from "../Icons";
import { projects, type Category, type Project, type Status } from "../../lib/projects";
import { useT } from "../LanguageProvider";

type Filter = "All" | Category | "RERA Registered";

const categories: Category[] = [
  "Apartments",
  "Buildings",
  "Villas",
  "Commercial",
  "Plots",
  "Residential Plots",
  "Farm Land",
  "Layout Marketing",
];

const matches = (project: Project, filter: Filter) => {
  if (filter === "All") return true;
  if (filter === "RERA Registered") return project.approvals.includes("RERA");
  return project.category === filter;
};

// Only offer filters that return results; the other categories become enquiry
// links below. Both lists update by themselves as projects are added.
const allFilters: Filter[] = ["All", ...categories, "RERA Registered"];
const filters = allFilters.filter((f) => projects.some((p) => matches(p, f)));
const unlistedCategories = categories.filter((c) => !filters.includes(c));

const statusStyles: Record<Status, string> = {
  Ongoing: "bg-[#c8974a] text-[#151a2d]",
  Completed: "bg-[#151a2d] text-[#c8974a]",
  Upcoming: "bg-white text-[#151a2d]",
};

function FilterButton({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  const t = useT();
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`px-4 py-2 text-[12px] font-semibold tracking-[0.08em] transition ${
        active
          ? "bg-[#151a2d] text-[#c8974a]"
          : "border border-[#151a2d]/15 text-[#151a2d]/75 hover:border-[#151a2d]/40"
      }`}
    >
      {t(label).toUpperCase()}
    </button>
  );
}

const PAGE_SIZE = 9;

export default function ProjectsListing() {
  const t = useT();
  const [activeCategory, setActiveCategory] = useState<Filter>("All");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const filtered = projects.filter((p) => matches(p, activeCategory));

  const visible = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;

  const handleCategoryChange = (category: Filter) => {
    setActiveCategory(category);
    setVisibleCount(PAGE_SIZE);
  };

  return (
    <section id="projects-list" className="bg-[#faf8f3] py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        {/* Filter tabs */}
        <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-center gap-2">
          {filters.map((filter) => (
            <FilterButton
              key={filter}
              label={filter}
              active={activeCategory === filter}
              onClick={() => handleCategoryChange(filter)}
            />
          ))}
        </div>

        {/* Grid */}
        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((project) => (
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
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                )}
                {project.status && (
                  <span
                    className={`absolute left-4 top-4 px-3 py-1.5 text-[12px] font-semibold tracking-[0.06em] ${
                      statusStyles[project.status]
                    }`}
                  >
                    {t(project.status).toUpperCase()}
                  </span>
                )}
                <span className="absolute right-4 top-4 bg-white/90 px-3 py-1.5 text-[12px] font-semibold tracking-[0.06em] text-[#151a2d]">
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
                <div className="mt-5 flex w-full items-center gap-5 border-t border-black/5 pt-5 text-[14px] text-[#151a2d]/75">
                  {project.beds > 0 && (
                    <span className="flex items-center gap-1.5">
                      <IconBed className="h-4 w-4" /> {project.beds}
                    </span>
                  )}
                  {project.baths > 0 && (
                    <span className="flex items-center gap-1.5">
                      <IconBath className="h-4 w-4" /> {project.baths}
                    </span>
                  )}
                  <span className="flex items-center gap-1.5">
                    <IconArea className="h-4 w-4" /> {t(project.area)}
                  </span>
                </div>
                )}

                {project.approvals.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.approvals.map((approval) => (
                      <span
                        key={approval}
                        className="border border-[#c8974a]/40 px-2.5 py-1 text-[12px] font-semibold tracking-[0.06em] text-[#8a601e]"
                      >
                        {t(approval).toUpperCase()}
                      </span>
                    ))}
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

        {/* Load more */}
        {hasMore && (
          <div className="mt-14 text-center">
            <button
              type="button"
              onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
              className="inline-flex items-center gap-2 border border-[#151a2d] px-8 py-4 text-[13px] font-semibold tracking-[0.1em] text-[#151a2d] transition hover:bg-[#151a2d] hover:text-[#c8974a]"
            >
              {t("LOAD MORE PROJECTS")}
              <IconArrowRight className="h-4 w-4" />
            </button>
          </div>
        )}

        {/* Enquiry prompt with the categories that have no listing yet */}
        <div className="mt-10 flex flex-col items-start justify-between gap-6 bg-[#151a2d] p-8 sm:p-10 lg:flex-row lg:items-center">
          <div>
            <h3 className="font-serif text-2xl text-white sm:text-3xl">
              {t("Looking for something else?")}
            </h3>
            <p className="mt-3 max-w-xl text-[16px] leading-relaxed text-white/80">
              {t("Tell us your budget, preferred location and property type, and our team will help you find the right match.")}
            </p>
            {unlistedCategories.length > 0 && (
              <ul className="mt-5 flex flex-wrap gap-2">
                {unlistedCategories.map((category) => (
                  <li key={category}>
                    <Link
                      href="/contact#form"
                      className="inline-block border border-white/25 px-4 py-2 text-[13px] font-medium text-white transition hover:border-[#c8974a] hover:text-[#c8974a]"
                    >
                      {t(category)}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <Link
            href="/contact#form"
            className="inline-flex flex-none items-center gap-2 bg-[#c8974a] px-8 py-4 text-[13px] font-semibold tracking-[0.1em] text-[#151a2d] transition hover:bg-[#d9a95c]"
          >
            {t("TELL US MORE")}
            <IconArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
