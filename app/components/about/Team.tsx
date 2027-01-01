"use client";

import { useState } from "react";
import Image from "next/image";
import { useT } from "../LanguageProvider";

type TeamMember = {
  name: string;
  role: string;
  photo: string;
};

const team: TeamMember[] = [
  { name: "Lokesh K", role: "Manager", photo: "/team/lokesh-k.jpg" },
  { name: "Muskan S", role: "Human Resource", photo: "/team/muskan-s.jpg" },
  { name: "Anandharaj S", role: "Sales Team", photo: "/team/anandharaj-s.jpg" },
  { name: "MaboobJohn B", role: "Legal Team", photo: "/team/maboobjohn-b.jpg" },
];

const PAGE_SIZE = 4;
const pageCount = Math.ceil(team.length / PAGE_SIZE);

export default function Team() {
  const t = useT();
  const [page, setPage] = useState(0);
  const visible = team.slice(page * PAGE_SIZE, page * PAGE_SIZE + PAGE_SIZE);

  return (
    <section className="bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <div className="mx-auto max-w-xl text-center">
          <p className="mb-3 flex items-center justify-center gap-3 text-[13px] font-medium tracking-[0.15em] text-[#8a601e]">
            <span className="h-px w-8 bg-[#c8974a]" />
            {t("OUR TEAM")}
            <span className="h-px w-8 bg-[#c8974a]" />
          </p>
          <h2 className="font-serif text-4xl leading-tight text-[#151a2d] sm:text-5xl">
            {t("Meet Our Team")}
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-6 lg:grid-cols-4">
          {visible.map((member) => (
            <div key={member.name} className="group border border-black/5">
              <div className="relative aspect-[4/5] w-full overflow-hidden">
                <Image
                  src={member.photo}
                  alt={member.name}
                  fill
                  sizes="(min-width: 1024px) 25vw, 50vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-4">
                <p className="text-[16px] font-semibold text-[#151a2d]">
                  {member.name}
                </p>
                <p className="text-[14px] text-[#151a2d]/75">{t(member.role)}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Page dots */}
        {pageCount > 1 && (
          <div className="mt-10 flex items-center justify-center gap-2">
            {Array.from({ length: pageCount }).map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Show team page ${i + 1}`}
                onClick={() => setPage(i)}
                className={`h-2 rounded-full transition-all ${
                  page === i ? "w-6 bg-[#c8974a]" : "w-2 bg-[#151a2d]/20 hover:bg-[#151a2d]/40"
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
