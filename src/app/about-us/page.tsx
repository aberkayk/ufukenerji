import Image from "next/image";
import Santral from "../../../public/images/santral.jpg";
import { cn } from "@/lib/utils";
import { MotionDivLeft, MotionDivRight } from "@/components/motion-div";
import { getTranslations } from "next-intl/server";

const AboutUsPage = async () => {
  const t = await getTranslations("AboutUsPage");
  return (
    <div className="w-full min-h-screen flex flex-col items-center overflow-x-hidden bg-gradient-to-b from-gray-50 to-white">
      <div className="relative aspect-[3100/1500] w-full max-h-[300px] overflow-hidden">
        <div className="h-full w-full absolute z-10 bg-gradient-to-b from-black/60 via-black/40 to-black/60" />
        <div className="absolute inset-0 z-20 flex items-center justify-center">
          <h1 className="text-white text-[32px] md:text-5xl lg:text-6xl font-bold uppercase drop-shadow-2xl text-center px-4">
            {t("about")}
          </h1>
        </div>
        <Image
          src={Santral}
          fill
          alt={t("hero-image-alt")}
          className="object-cover z-0 scale-105 transition-transform duration-700 hover:scale-100"
          priority
        />
      </div>

      <div className="flex flex-col gap-6 p-8 pt-20 lg:py-28 xl:container">
        <p className="text-base md:text-lg lg:text-xl leading-relaxed px-4">
          {t("first")}
        </p>
        <p className="text-base md:text-lg lg:text-xl leading-relaxed px-4">
          {t("second")}
        </p>

        <div className="grid lg:grid-cols-6 gap-6 mt-12">
          <InformationCard
            title={t("card1-title")}
            description={t("card1-description")}
          />
          <InformationCard
            title={t("card2-title")}
            description={t("card2-description")}
          />
          <InformationCard
            title={t("card3-title")}
            description={t("card3-description")}
          />
          <InformationCard
            className="lg:col-span-6"
            title={t("card4-title")}
            description={t("card4-description")}
          />
          <InformationCard
            className="lg:col-span-3"
            title={t("card5-title")}
            description={t("card5-description")}
          />
          <InformationCard
            className="lg:col-span-3"
            title={t("card6-title")}
            description={t("card6-description")}
          />
        </div>
      </div>
    </div>
  );
};

export default AboutUsPage;

const InformationCard = ({
  title,
  description,
  className,
}: {
  title: string;
  description: string;
  className?: string;
}) => {
  return (
    <MotionDivLeft
      className={cn(
        "group flex flex-col gap-4 py-6 px-6 border-2 border-brand-green/20 bg-white rounded-xl shadow-md hover:shadow-xl col-span-6 md:col-span-3 lg:col-span-2 transition-all duration-300 hover:-translate-y-1 hover:border-brand-green/50",
        className
      )}
    >
      <p className="md:text-lg lg:text-xl font-bold text-brand-green group-hover:text-brand-green transition-colors">
        {title}
      </p>
      <p className="text-sm md:text-base lg:text-lg font-light text-gray-600 leading-relaxed">
        {description}
      </p>
    </MotionDivLeft>
  );
};
