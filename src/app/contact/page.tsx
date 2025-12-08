import Santral from "../../../public/images/santral.jpg";
import Image from "next/image";
import React from "react";
import { getTranslations } from "next-intl/server";
import ContactForm from "@/components/contact-form";

const ContactPage = async () => {
  const t = await getTranslations("ContactForm");
  const c = await getTranslations("ContactPage");

  return (
    <div className="w-full min-h-screen flex flex-col items-center overflow-x-hidden bg-gradient-to-b from-gray-50 to-white">
      <div className="relative aspect-[3100/1500] w-full max-h-[300px] overflow-hidden">
        <div className="h-full w-full absolute z-10 bg-gradient-to-b from-black/60 via-black/40 to-black/60" />
        <div className="absolute inset-0 z-20 flex items-center justify-center">
          <h1 className="text-white text-[32px] md:text-5xl lg:text-6xl font-bold uppercase drop-shadow-2xl text-center px-4">
            {t("contact")}
          </h1>
        </div>
        <Image
          src={Santral}
          fill
          alt={c("hero-image-alt")}
          className="object-cover z-0 scale-105 transition-transform duration-700 hover:scale-100"
          priority
        />
      </div>

      <div className="w-full xl:container px-8 md:px-12 lg:px-16 py-16 md:py-20">
        <ContactForm />
      </div>

      <address className="flex flex-col items-center justify-center gap-6 text-center w-full py-16 md:py-24 bg-white/50 backdrop-blur-sm">
        {/* Address */}
        <div className="text-lg md:text-xl leading-8 text-gray-700 font-medium">
          <p>
            {c("address-line1")} <br /> {c("address-line2")}
          </p>
        </div>
        {/* Contact */}
        <div className="flex flex-col gap-2 text-base md:text-lg text-gray-600">
          <a
            href="tel:+902665971052"
            className="hover:text-brand-green transition-colors"
          >
            {c("phone-label")}
          </a>
          <p>{c("fax-label")}</p>
          <a
            href="mailto:ufukenerji@guclugrup.com"
            className="hover:text-brand-green transition-colors"
          >
            {c("email-label")}
          </a>
        </div>
      </address>
    </div>
  );
};

export default ContactPage;
