"use client";

import { useState } from "react";
import Image from "next/image";
import { Play } from "lucide-react";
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

// One large viewer + thumbnail strip. Index -1 is the portrait video (shown at its native ratio).
export default function LandingPageGallery() {
  const t = useTranslations("Carousel");
  const [active, setActive] = useState(0);
  const photo = active >= 0 ? photos[active] : null;

  return (
    <div className="flex flex-col gap-4">
      <div className="relative w-full aspect-[4/5] sm:aspect-[16/9] lg:aspect-[21/9] min-h-[420px] lg:min-h-[560px] rounded-3xl overflow-hidden bg-brand-ink">
        {photo ? (
          <Image
            key={photo.label}
            src={photo.img}
            alt={t(photo.label)}
            fill
            sizes="100vw"
            className="object-contain"
          />
        ) : (
          <video
            key="video"
            muted
            autoPlay
            loop
            playsInline
            className="absolute inset-0 h-full w-full object-contain"
          >
            <source src="/videos/tribun-video.mp4" type="video/mp4" />
            {t("videoNotSupported")}
          </video>
        )}
      </div>

      <div className="grid grid-cols-4 sm:grid-cols-8 gap-3">
        <button
          type="button"
          onClick={() => setActive(-1)}
          aria-pressed={active === -1}
          aria-label="Video"
          className={cn(
            "relative aspect-square rounded-2xl bg-brand-ink flex items-center justify-center text-white ring-2 ring-offset-2 ring-transparent",
            active === -1 && "ring-brand-green"
          )}
        >
          <Play size={24} fill="currentColor" />
        </button>
        {photos.map((p, i) => (
          <button
            key={p.label}
            type="button"
            onClick={() => setActive(i)}
            aria-pressed={active === i}
            aria-label={t(p.label)}
            className={cn(
              "relative aspect-square rounded-2xl overflow-hidden ring-2 ring-offset-2 ring-transparent",
              active === i ? "ring-brand-green" : "opacity-70 hover:opacity-100"
            )}
          >
            <Image
              src={p.img}
              alt=""
              fill
              sizes="12vw"
              className="object-cover"
            />
          </button>
        ))}
      </div>
    </div>
  );
}
