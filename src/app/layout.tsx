import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/navbar";
import MobileNavbar from "@/components/mobile-navbar";
import Footer from "@/components/footer";
import { getMessages, getLocale } from "next-intl/server";
import { NextIntlClientProvider } from "next-intl";

const font = Roboto({
  weight: ["100", "300", "400", "500", "700", "900"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ufuk Enerji",
  description: "Ufuk Enerji Elektrik Üretim Anonim Şirketi",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Ufuk Enerji Elektrik Üretim A.Ş.",
  url: "https://ufukenerji.com.tr",
  logo: "https://ufukenerji.com.tr/square-logo.png",
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+90 266 597 10 52",
    email: "ufukenerji@guclugrup.com",
  },
  description:
    "Ufuk Enerji, 2015 yılında Balıkesir'in Kepsut ve Susurluk ilçelerinde kurulan Poyrazgölü Rüzgar Enerji Santrali ile Türkiye'nin yenilenebilir enerji kaynaklarına katkı sağlayan bir şirkettir.",
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const messages = await getMessages();
  const locale = await getLocale();

  return (
    <html lang={locale}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${font.className} overflow-x-hidden`}>
        <NextIntlClientProvider messages={messages}>
          <MobileNavbar />
          <Navbar />
          <main className="bg-secondary">{children}</main>
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
