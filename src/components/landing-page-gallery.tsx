"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import useEmblaCarousel from "embla-carousel-react";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";
import Img4 from "../../public/images/tribun4.jpg";
import Img5 from "../../public/images/tribun5.jpg";
import Img6 from "../../public/images/tribun6.jpg";
import Img7 from "../../public/images/tribun7.jpg";
import Img8 from "../../public/images/tribun8.jpg";
import Img9 from "../../public/images/tribun9.jpg";
import Img10 from "../../public/images/tribun10.jpg";

const photos = [
  { label: "fifthImage", img: Img5 },
  { label: "sixthImage", img: Img6 },
  { label: "fourthImage", img: Img4 },
  { label: "seventhImage", img: Img7 },
  { label: "eighthImage", img: Img8 },
  { label: "ninthImage", img: Img9 },
  { label: "tenthImage", img: Img10 },
];

// Centered, looping carousel. Slides keep each photo's (and the video's) native ratio; the active one is full size, the rest dimmed.
export default function LandingPageGallery() {
  const t = useTranslations("Carousel");
  const [emblaRef, embla] = useEmblaCarousel({ loop: true, align: "center" });
  const [active, setActive] = useState(0);
  const count = photos.length + 1;

  useEffect(() => {
    if (!embla) return;
    const onSelect = () => setActive(embla.selectedScrollSnap());
    onSelect();
    embla.on("select", onSelect);
    return () => {
      embla.off("select", onSelect);
    };
  }, [embla]);

  const prev = useCallback(() => embla?.scrollPrev(), [embla]);
  const next = useCallback(() => embla?.scrollNext(), [embla]);

  const slide = (i: number) =>
    cn(
      "relative flex-none h-full rounded-3xl overflow-hidden bg-brand-ink transition-all duration-500",
      i === active ? "opacity-100 scale-100" : "opacity-50 scale-[0.92]"
    );

  return (
    <div className="flex flex-col gap-6" role="region" aria-roledescription="carousel">
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex gap-4 md:gap-6 h-[400px] md:h-[560px]">
          <div className={slide(0)} style={{ aspectRatio: "480 / 848" }}>
            <video
              muted
              autoPlay
              loop
              playsInline
              className="absolute inset-0 h-full w-full object-cover"
            >
              <source src="/videos/tribun-video.mp4" type="video/mp4" />
              {t("videoNotSupported")}
            </video>
          </div>
          {photos.map((p, i) => (
            <div
              key={p.label}
              className={slide(i + 1)}
              style={{ aspectRatio: `${p.img.width} / ${p.img.height}` }}
            >
              <Image
                src={p.img}
                alt={t(p.label)}
                fill
                sizes="(max-width: 768px) 80vw, 50vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex gap-2">
          {Array.from({ length: count }).map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => embla?.scrollTo(i)}
              aria-label={`${i + 1} / ${count}`}
              aria-current={i === active}
              className={cn(
                "h-2 rounded-full transition-all",
                i === active ? "w-8 bg-brand-green" : "w-2 bg-gray-300"
              )}
            />
          ))}
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous"
            className="h-12 w-12 rounded-full border border-gray-300 flex items-center justify-center text-gray-700 hover:bg-brand-green hover:text-white hover:border-brand-green"
          >
            <ChevronLeft size={22} />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next"
            className="h-12 w-12 rounded-full border border-gray-300 flex items-center justify-center text-gray-700 hover:bg-brand-green hover:text-white hover:border-brand-green"
          >
            <ChevronRight size={22} />
          </button>
        </div>
      </div>
    </div>
  );
}
