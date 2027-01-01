"use client";

import { useRef, useState } from "react";
import { IconArrowRight } from "./Icons";
import { ENQUIRY_SUBJECTS } from "../../lib/enquiry";
import { MAPS_DIRECTIONS_HREF, MAPS_EMBED_SRC, SITE } from "../../lib/site";
import { useT } from "../LanguageProvider";

export default function ContactFormMap() {
  const t = useT();
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<"idle" | "submitting" | "sent" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("submitting");
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(e.currentTarget))),
      });
      if (!res.ok) throw new Error(`Enquiry failed: ${res.status}`);
      setStatus("sent");
      formRef.current?.reset();
    } catch {
      // Keep what the visitor typed so they can try again.
      setStatus("error");
    }
  };

  return (
    <section id="form" className="bg-white py-16 lg:py-24">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-14 px-6 lg:grid-cols-2 lg:gap-12 lg:px-12">
        {/* Form */}
        <div>
          <p className="mb-3 flex items-center gap-3 text-[13px] font-medium tracking-[0.15em] text-[#8a601e]">
            {t("SEND US A MESSAGE")}
            <span className="h-px w-8 bg-[#c8974a]" />
          </p>
          <h2 className="font-serif text-4xl leading-tight text-[#151a2d] sm:text-5xl">
            {t("We're Here to Help")}
          </h2>
          <p className="mt-4 max-w-md text-[16px] leading-relaxed text-[#151a2d]/75">
            {t("Fill out the form and our team will get back to you as soon as possible.")}
          </p>

          <form ref={formRef} onSubmit={handleSubmit} className="mt-8 space-y-4">
            {/* Spam trap: hidden from people, filled in by bots */}
            <input type="text" name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <input
                type="text"
                name="name"
                required
                maxLength={100}
                placeholder={t("Your Name")}
                className="border border-black/20 px-4 py-3.5 text-[16px] text-[#151a2d] placeholder:text-[#151a2d]/60 focus:border-[#c8974a] focus:outline-none"
              />
              <input
                type="email"
                name="email"
                required
                maxLength={200}
                placeholder={t("Your Email")}
                className="border border-black/20 px-4 py-3.5 text-[16px] text-[#151a2d] placeholder:text-[#151a2d]/60 focus:border-[#c8974a] focus:outline-none"
              />
            </div>

            <input
              type="tel"
              name="phone"
              maxLength={30}
              placeholder={t("Phone Number")}
              className="w-full border border-black/20 px-4 py-3.5 text-[16px] text-[#151a2d] placeholder:text-[#151a2d]/60 focus:border-[#c8974a] focus:outline-none"
            />

            <select
              name="subject"
              required
              defaultValue=""
              className="w-full border border-black/20 px-4 py-3.5 text-[16px] text-[#151a2d]/80 focus:border-[#c8974a] focus:outline-none"
            >
              <option value="" disabled>
                {t("Select Subject")}
              </option>
              {ENQUIRY_SUBJECTS.map((s) => (
                <option key={s} value={s}>
                  {t(s)}
                </option>
              ))}
            </select>

            <textarea
              name="message"
              required
              rows={5}
              maxLength={5000}
              placeholder={t("Your Message")}
              className="w-full resize-none border border-black/20 px-4 py-3.5 text-[16px] text-[#151a2d] placeholder:text-[#151a2d]/60 focus:border-[#c8974a] focus:outline-none"
            />

            <button
              type="submit"
              disabled={status === "submitting"}
              className="inline-flex items-center gap-2 bg-[#151a2d] px-7 py-4 text-[13px] font-semibold tracking-[0.1em] text-[#c8974a] transition hover:bg-[#1f2540] disabled:opacity-60"
            >
              {t(status === "submitting" ? "SENDING..." : "SEND MESSAGE")}
              <IconArrowRight className="h-4 w-4" />
            </button>

            {status === "sent" && (
              <p role="status" className="text-[14px] text-[#8a601e]">
                {t("Thanks — your message has been sent. We'll be in touch soon.")}
              </p>
            )}

            {status === "error" && (
              <p role="alert" className="text-[14px] text-red-700">
                {t("Sorry, your message could not be sent. Please call us or email us directly:")}{" "}
                <a href={`tel:${SITE.officePhone.tel}`} className="font-semibold underline">
                  {SITE.officePhone.display}
                </a>
                {", "}
                <a href={`mailto:${SITE.email}`} className="break-all font-semibold underline">
                  {SITE.email}
                </a>
              </p>
            )}
          </form>
        </div>

        {/* Map */}
        <div className="relative min-h-[420px] w-full overflow-hidden border border-black/5 lg:min-h-full">
          <iframe
            title="Kalaivani Real Estate office location"
            src={MAPS_EMBED_SRC}
            className="h-full min-h-[420px] w-full grayscale"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />

          <div className="absolute bottom-4 left-4 w-60 bg-white p-4 shadow-lg">
            <p className="text-[14px] font-semibold text-[#151a2d]">
              {t("Kalaivani Real Estate")}
            </p>
            <p className="mt-1.5 text-[13px] leading-relaxed text-[#151a2d]/75">
              <span className="block font-semibold">{t("Head Office")}</span>
              {SITE.addressLines.map(t).join(" ")}
            </p>
            <a
              href={MAPS_DIRECTIONS_HREF}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2.5 inline-flex items-center gap-1.5 text-[12px] font-semibold tracking-[0.06em] text-[#8a601e] hover:underline"
            >
              {t("GET DIRECTIONS")}
              <IconArrowRight className="h-3 w-3" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
