"use client";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Image from "next/image";
import FourthImage from "../../public/images/tribun4.jpg";
import FifthImage from "../../public/images/tribun5.jpg";
import SixthImage from "../../public/images/tribun6.jpg";
import SeventhImage from "../../public/images/tribun7.jpg";
import EighthImage from "../../public/images/tribun8.jpg";
import NinthImage from "../../public/images/tribun9.jpg";
import TenthImage from "../../public/images/tribun10.jpg";
import { useTranslations } from "next-intl";

const LandingPageCarousel = () => {
  const t = useTranslations("Carousel");
  const data = [
    {
      label: "fifthImage",
      img: FifthImage,
    },
    {
      label: "sixthImage",
      img: SixthImage,
    },
    {
      label: "fourthImage",
      img: FourthImage,
    },
    {
      label: "seventhImage",
      img: SeventhImage,
    },
    {
      label: "eighthImage",
      img: EighthImage,
    },
    {
      label: "ninthImage",
      img: NinthImage,
    },
    {
      label: "tenthImage",
      img: TenthImage,
    },
  ];

  return (
    <Carousel opts={{ loop: true }} className="w-full px-4">
      <CarouselContent className="flex h-full">
        <CarouselItem className="h-full md:basis-1/2 lg:basis-1/3 xl:basis-1/4 flex justify-center p-1">
          <div className="relative w-full max-w-64 rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-shadow duration-300">
            <video
              muted
              autoPlay
              loop
              playsInline
              className="rounded-2xl object-cover w-full h-96"
              preload="none"
            >
              <source src="/videos/tribun-video.mp4" type="video/mp4" />
              {t("videoNotSupported")}
            </video>
          </div>
        </CarouselItem>
        {data.map((item, index) => (
          <CarouselItem
            className="h-full md:basis-1/2 lg:basis-1/3 xl:basis-1/4 flex justify-center p-1"
            key={index}
          >
            <div className="relative h-96 w-full max-w-64 rounded-lg overflow-hidden shadow-xl ">
              <Image
                priority
                className="rounded-lg object-cover"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                fill
                src={item.img}
                alt={t(item.label)}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious className="-left-4 xl:-left-8 bg-white/90 hover:bg-white shadow-lg border-0" />
      <CarouselNext className="-right-4 xl:-right-8 bg-white/90 hover:bg-white shadow-lg border-0" />
    </Carousel>
  );
};

export default LandingPageCarousel;
