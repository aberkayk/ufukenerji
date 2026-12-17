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
          className="text-brand-green "
          size={32}
        />
      ),
      description: t("card1-description"),
    },
    {
      title: t("card2-title"),
      icon: (
        <DollarSign
          className="text-brand-green "
          size={32}
        />
      ),
      description: t("card2-description"),
    },
    {
      title: t("card3-title"),
      icon: (
        <LampDesk
          className="text-brand-green "
          size={32}
        />
      ),
      description: t("card3-description"),
    },
    {
      title: t("card4-title"),
      icon: (
        <UtilityPole
          className="text-brand-green "
          size={32}
        />
      ),
      description: t("card4-description"),
    },
  ];

  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
      {products.map((product, index) => {
        return (
          <MotionDivLeft
            delay={(index + 1) * 0.02}
            className="w-full h-auto flex"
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
    <div className="group flex flex-col gap-5 rounded-3xl p-7 w-full bg-gray-50 ring-1 ring-black/5">
      <div className="rounded-2xl bg-brand-green/10 p-4 w-fit">
        {icon}
      </div>
      <h4 className="text-brand-ink font-bold text-xl">
        {title}
      </h4>
      <p className="text-gray-600 leading-relaxed text-sm">
        {description}
      </p>
    </div>
  );
};
