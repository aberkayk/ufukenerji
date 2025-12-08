import React, { ReactNode } from "react";
import { DollarSign, LampDesk, Laptop, UtilityPole, Wind } from "lucide-react";
import { MotionDivLeft, MotionDivRight } from "./motion-div";
import { useTranslations } from "next-intl";

const LandingPageProductCards = () => {
  const t = useTranslations("HomePage");
  const products = [
    {
      title: t("card1-title"),
      icon: (
        <Wind
          className="text-black/70 group-hover:text-white transition"
          size={50}
        />
      ),
      description: t("card1-description"),
    },
    {
      title: t("card2-title"),
      icon: (
        <DollarSign
          className="text-black/70 group-hover:text-white transition"
          size={50}
        />
      ),
      description: t("card2-description"),
    },
    {
      title: t("card3-title"),
      icon: (
        <LampDesk
          className="text-black/70 group-hover:text-white transition"
          size={50}
        />
      ),
      description: t("card3-description"),
    },
    {
      title: t("card4-title"),
      icon: (
        <UtilityPole
          className="text-black/70 group-hover:text-white transition"
          size={50}
        />
      ),
      description: t("card4-description"),
    },
  ];

  return (
    <div className="grid md:grid-cols-2 gap-6 lg:gap-8 w-full max-w-6xl">
      {products.map((product, index) => {
        return (
          <MotionDivLeft
            delay={(index + 1) * 0.02}
            className="col-span-2 sm:col-span-1 w-auto h-auto flex"
            key={index}
          >
            <ProductVariantCard
              title={product.title}
              icon={product.icon}
              description={product.description}
            />
          </MotionDivLeft>
        );
      })}
    </div>
  );
};

export default LandingPageProductCards;

interface ProductVariantCardProps {
  icon: ReactNode;
  title: string;
  description: string;
}

const ProductVariantCard = ({
  title,
  description,
  icon,
}: ProductVariantCardProps) => {
  return (
    <div className="group flex flex-col gap-6 items-center border-2 border-gray-200 rounded-2xl p-8 shadow-md hover:shadow-2xl max-w-[400px] w-full transition-all duration-300 hover:-translate-y-2 bg-white hover:border-brand-green/50">
      {/* Icon */}
      <div className="rounded-2xl border-2 border-brand-green/20 bg-gradient-to-br from-brand-green/5 to-transparent p-6 hover:bg-gradient-to-br group-hover:from-brand-green group-hover:to-brand-green/80 group-hover:scale-110 transition-all duration-300 w-fit">
        {icon}
      </div>
      {/* Title */}
      <h4 className="text-brand-green font-bold text-xl lg:text-2xl text-center group-hover:text-brand-green transition-colors">
        {title}
      </h4>
      <p className="text-gray-600 text-center leading-relaxed px-2 group-hover:text-gray-700 transition-colors">
        {description}
      </p>
    </div>
  );
};
