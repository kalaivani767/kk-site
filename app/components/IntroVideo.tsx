import { getT } from "../lib/i18n/server";

export default async function IntroVideo() {
  const t = await getT();
  return (
    <section className="bg-[#151a2d] py-16 lg:py-24">
      <div className="mx-auto grid max-w-5xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-2 lg:px-12">
        <div>
          <p className="mb-3 flex items-center gap-3 text-[13px] font-medium tracking-[0.15em] text-[#c8974a]">
            {t("WATCH OUR VIDEO")}
            <span className="h-px w-8 bg-[#c8974a]" />
          </p>
          <h2 className="font-serif text-4xl leading-tight text-white sm:text-5xl">
            {t("Meet Kalaivani Real Estate")}
          </h2>
          <p className="mt-4 max-w-md text-[16px] leading-relaxed text-white/80">
            {t("Hear from our directors and see our team at work with customers on site.")}
          </p>
        </div>
        <video
          src="/videos/kalaivani-introduction.mp4"
          poster="/videos/kalaivani-introduction.jpg"
          aria-label="Kalaivani Real Estate introduction video"
          controls
          playsInline
          preload="none"
          className="mx-auto aspect-[9/16] w-full max-w-[320px] bg-black object-cover"
        />
      </div>
    </section>
  );
}
