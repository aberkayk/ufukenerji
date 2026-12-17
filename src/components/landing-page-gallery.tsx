import Image from "next/image";
import { getTranslations } from "next-intl/server";
import Img4 from "../../public/images/tribun4.jpg";
import Img5 from "../../public/images/tribun5.jpg";
import Img6 from "../../public/images/tribun6.jpg";
import Img7 from "../../public/images/tribun7.jpg";
import Img8 from "../../public/images/tribun8.jpg";
import Img9 from "../../public/images/tribun9.jpg";
import Img10 from "../../public/images/tribun10.jpg";

// Video keeps its native 480x848 portrait ratio; photos fill the grid beside it.
const tiles = [
  { label: "fifthImage", img: Img5, cls: "row-span-2" },
  { label: "sixthImage", img: Img6, cls: "" },
  { label: "fourthImage", img: Img4, cls: "" },
  { label: "eighthImage", img: Img8, cls: "" },
  { label: "ninthImage", img: Img9, cls: "" },
  { label: "seventhImage", img: Img7, cls: "col-span-2 lg:col-span-1" },
  { label: "tenthImage", img: Img10, cls: "col-span-2" },
];

const tile =
  "group relative overflow-hidden rounded-2xl bg-brand-ink ring-1 ring-black/5";

export default async function LandingPageGallery() {
  const t = await getTranslations("Carousel");

  return (
    <div className="grid gap-3 md:gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,3fr)]">
      <div className={`${tile} aspect-[480/848] w-full max-w-xs mx-auto lg:max-w-none`}>
        <video
          muted
          autoPlay
          loop
          playsInline
          preload="metadata"
          className="absolute inset-0 h-full w-full object-cover"
        >
          <source src="/videos/tribun-video.mp4" type="video/mp4" />
          {t("videoNotSupported")}
        </video>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-3 lg:grid-rows-3 auto-rows-[150px] sm:auto-rows-[200px] lg:auto-rows-auto gap-3 md:gap-4">
        {tiles.map((item) => (
          <div key={item.label} className={`${tile} ${item.cls}`}>
            <Image
              src={item.img}
              alt={t(item.label)}
              fill
              sizes="(max-width: 1024px) 50vw, 25vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
