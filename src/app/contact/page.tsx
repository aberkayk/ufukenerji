import PageHero from "@/components/page-hero";
import React from "react";
import { getTranslations } from "next-intl/server";
import ContactForm from "@/components/contact-form";

const ContactPage = async () => {
  const t = await getTranslations("ContactForm");
  const c = await getTranslations("ContactPage");

  return (
    <div className="w-full flex flex-col">
      <PageHero title={t("contact")} alt={c("hero-image-alt")} />

      <div className="w-full xl:container px-8 md:px-12 lg:px-16 py-16 md:py-20">
        <ContactForm />
      </div>

      <address className="flex flex-col items-center justify-center gap-6 text-center w-full py-16 md:py-24 bg-gray-50 not-italic">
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
