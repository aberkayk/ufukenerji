import LandingPageGallery from "@/components/landing-page-gallery";
import LandingPageProductCards from "@/components/landing-page-product-cards";
import { MotionDivLeft, MotionDivRight } from "@/components/motion-div";
import { getTranslations } from "next-intl/server";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Santral from "../../../public/images/santral.jpg";
import Turbine from "../../../public/gifs/turbine.gif";

export default async function Home() {
  const t = await getTranslations("HomePage");
  const n = await getTranslations("Navbar");
  // First sentence is shown as a large lead, the rest as body text.
  const [lead, ...restParts] = t("first-paragraph").split(/(?<=\.)\s+/);
  const rest = restParts.join(" ");
  const stats = [1, 2, 3].map((i) => ({
    value: t(`stat${i}-value`),
    label: t(`stat${i}-label`),
  }));

  return (
    <div className="w-full flex flex-col">
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-brand-ink min-h-[calc(100svh-80px)] flex flex-col">
        <Image
          src={Santral}
          fill
          alt={t("hero-image-alt")}
          priority
          sizes="100vw"
          className="object-cover -z-20 opacity-70"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-brand-ink/70 via-brand-ink/50 to-brand-ink" />
        <div className="absolute -z-10 -right-40 top-1/4 h-[32rem] w-[32rem] rounded-full bg-brand-green/40 blur-3xl" />

        <div className="xl:container flex-1 flex flex-col justify-center px-8 py-20">
          <p className="text-brand-lime font-semibold tracking-[0.2em] uppercase text-xs md:text-sm mb-6">
            {t("eyebrow")}
          </p>
          <h1 className="text-white text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tight leading-[0.95]">
            {t("hero-title")}
          </h1>
          <p className="text-white/80 text-lg md:text-2xl font-light mt-4 tracking-wide">
            {t("hero-subtitle")}
          </p>
          <div className="flex flex-wrap gap-4 mt-10">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-brand-lime text-brand-ink font-semibold px-7 py-3 hover:bg-white"
            >
              {n("contact")} <ArrowRight size={18} />
            </Link>
            <Link
              href="/about-us"
              className="inline-flex items-center rounded-full border border-white/40 text-white font-semibold px-7 py-3 hover:bg-white/10"
            >
              {n("about")}
            </Link>
          </div>
        </div>

        {/* Stats */}
        <div className="border-t border-white/15 bg-brand-ink/60 backdrop-blur">
          <dl className="xl:container grid grid-cols-3 px-8 divide-x divide-white/15">
            {stats.map((s) => (
              <div
                key={s.label}
                className="flex flex-col-reverse py-6 md:py-8 px-3 md:px-8 first:pl-0"
              >
                <dt className="text-[11px] sm:text-sm text-white/60 mt-1 uppercase tracking-wider">
                  {s.label}
                </dt>
                <dd className="text-xl sm:text-4xl md:text-5xl font-extrabold text-white whitespace-nowrap">
                  {s.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Intro: every text block is a card */}
      <section className="xl:container px-8 py-20 lg:py-28 grid lg:grid-cols-12 gap-6">
        <MotionDivRight className="lg:col-span-12 rounded-3xl bg-brand-ink p-8 lg:p-12 shadow-sm">
          <p className="max-w-4xl text-xl md:text-3xl font-bold tracking-tight leading-snug text-white">
            {lead}
          </p>
        </MotionDivRight>
        <MotionDivRight className="lg:col-span-7 rounded-3xl bg-gray-50 p-8 lg:p-10 text-lg leading-relaxed text-gray-700 shadow-sm ring-1 ring-black/5">
          {rest}
        </MotionDivRight>
        <MotionDivLeft className="lg:col-span-5 rounded-3xl bg-white p-8 lg:p-10 text-lg leading-relaxed text-gray-700 border-t-4 border-brand-green shadow-sm ring-1 ring-black/5">
          {t("third-paragraph")}
        </MotionDivLeft>
      </section>

      {/* Gallery */}
      <section className="bg-gray-50 py-20 lg:py-24 overflow-hidden">
        <div className="xl:container px-8">
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-brand-ink mb-10">
            {t("gallery-title")}
          </h2>
          <LandingPageGallery />
        </div>
      </section>

      {/* Turbines */}
      <section className="bg-brand-ink text-white">
        <div className="xl:container px-8 py-20 lg:py-28 grid lg:grid-cols-2 gap-12 items-center">
          <MotionDivRight>
            <p className="rounded-3xl bg-white/5 ring-1 ring-white/10 p-8 lg:p-10 text-lg leading-relaxed text-white/80">
              {t("second-paragraph")}
            </p>
          </MotionDivRight>
          <div className="relative h-64 lg:h-96 w-full rounded-3xl overflow-hidden bg-white/5 ring-1 ring-white/10">
            <Image
              alt={t("turbine-alt")}
              className="object-contain"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              src={Turbine}
            />
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="xl:container px-8 py-20 lg:py-28">
        <LandingPageProductCards />
      </section>

      {/* CTA */}
      <section className="bg-brand-green">
        <div className="xl:container px-8 py-16 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <h2 className="text-white text-3xl md:text-4xl font-extrabold tracking-tight max-w-2xl">
            {t("cta-title")}
          </h2>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-white text-brand-green font-semibold px-7 py-3 hover:bg-brand-lime hover:text-brand-ink shrink-0"
          >
            {n("contact")} <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </div>
  );
}
