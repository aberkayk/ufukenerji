import PageHero from "@/components/page-hero";
import { cn } from "@/lib/utils";
import { MotionDivLeft, MotionDivRight } from "@/components/motion-div";
import { getTranslations } from "next-intl/server";

const AboutUsPage = async () => {
  const t = await getTranslations("AboutUsPage");
  return (
    <div className="w-full flex flex-col">
      <PageHero title={t("about")} alt={t("hero-image-alt")} />

      <div className="flex flex-col gap-6 px-8 py-16 lg:py-24 xl:container">
        <div className="grid lg:grid-cols-2 gap-6">
        <p className="text-lg leading-relaxed text-gray-700 rounded-3xl bg-gray-50 ring-1 ring-black/5 shadow-sm p-8 lg:p-10">
          {t("first")}
        </p>
        <p className="text-lg leading-relaxed text-gray-700 rounded-3xl bg-gray-50 ring-1 ring-black/5 shadow-sm p-8 lg:p-10">
          {t("second")}
        </p>
        </div>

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
        "group flex flex-col gap-4 p-8 bg-gray-50 rounded-3xl border-t-4 border-brand-green col-span-6 md:col-span-3 lg:col-span-2 hover:bg-brand-ink transition-colors duration-300",
        className
      )}
    >
      <p className="md:text-lg lg:text-xl font-bold text-brand-ink group-hover:text-brand-lime transition-colors">
        {title}
      </p>
      <p className="text-base text-gray-600 group-hover:text-white/70 leading-relaxed transition-colors">
        {description}
      </p>
    </MotionDivLeft>
  );
};
