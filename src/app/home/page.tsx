import LandingPageCarousel from "@/components/landing-page-carousel";
import LandingPageProductCards from "@/components/landing-page-product-cards";
import { MotionDivLeft, MotionDivRight } from "@/components/motion-div";
import { getTranslations } from "next-intl/server";
import Image from "next/image";
import Santral from "../../../public/images/santral.jpg";
import Turbine from "../../../public/gifs/turbine.gif";

export default async function Home() {
  const t = await getTranslations("HomePage");

  return (
    <div className="w-full bg-gradient-to-b from-gray-50 to-white flex flex-col min-h-screen">
      <div className="relative aspect-[3100/1500] w-full max-h-[300px] overflow-hidden">
        <div className="h-full w-full absolute z-10 bg-gradient-to-b from-black/60 via-black/40 to-black/60" />
        <div className="absolute inset-0 z-20 flex items-center justify-center">
          <div className="text-center px-4">
            <h1 className="text-white text-[32px] md:text-5xl lg:text-6xl font-bold mb-4 drop-shadow-2xl">
              {t("hero-title")}
            </h1>
            <p className="text-white/90 text-lg md:text-xl lg:text-2xl font-light drop-shadow-lg">
              {t("hero-subtitle")}
            </p>
          </div>
        </div>
        <Image
          src={Santral}
          fill
          alt={t("hero-image-alt")}
          className="object-cover z-0 scale-105 transition-transform duration-700 hover:scale-100"
          priority
        />
      </div>

      <div className="xl:container flex flex-col gap-y-24 items-center px-8 py-20 lg:py-28">
        <MotionDivRight className="w-full flex flex-col gap-6 lg:gap-8 justify-center items-center lg:items-start px-4">
          <p className="text-center lg:text-left text-lg lg:text-xl leading-relaxed">
            {t("first-paragraph")}
          </p>
          <p className="text-center lg:text-left text-lg lg:text-xl leading-relaxed">
            {t("third-paragraph")}
          </p>
        </MotionDivRight>

        <MotionDivLeft className="w-full flex justify-center">
          <LandingPageCarousel />
        </MotionDivLeft>

        <MotionDivRight className="w-full flex flex-col lg:flex-row-reverse gap-12 justify-center items-center lg:items-center">
          <div className="relative h-56 lg:h-72 w-full lg:w-2/5 rounded-2xl overflow-hidden">
            <Image
              alt={t("turbine-alt")}
              className="object-contain drop-shadow-lg"
              fill
              src={Turbine}
            />
          </div>
          <div className="lg:w-3/5 space-y-4">
            <p className="text-center lg:text-left text-lg lg:text-xl leading-relaxed max-w-2xl px-4">
              {t("second-paragraph")}
            </p>
          </div>
        </MotionDivRight>

        <LandingPageProductCards />
      </div>
    </div>
  );
}
