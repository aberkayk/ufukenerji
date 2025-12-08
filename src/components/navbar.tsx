"use client";
import React, { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { navbarItems } from "@/lib/constants";
import LocaleSwitcher from "./locale-switcher";
import Link from "next/link";
import { useTranslations } from "next-intl";
import Image from "next/image";
import Logo from "../../public/logo.png";
import { usePathname } from "next/navigation";

const Navbar = () => {
  const [scrolling, setScrolling] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const listenScrollEvent = () => {
      if (window.scrollY > 70) {
        setScrolling(true);
      } else {
        setScrolling(false);
      }
    };

    // Check scroll position on initial load
    listenScrollEvent();

    window.addEventListener("scroll", listenScrollEvent);

    return () => {
      window.removeEventListener("scroll", listenScrollEvent);
    };
  }, []);

  const t = useTranslations("Navbar");

  return (
    <div
      className={cn(
        "sticky top-0 z-50 hidden md:flex h-[80px] min-h-[80px] px-8 transition-all duration-300",
        scrolling
          ? "bg-white/80 backdrop-blur-md shadow-lg border-b border-black/5"
          : "bg-white/95 backdrop-blur-sm shadow-sm"
      )}
    >
      <div className="h-full w-full gap-3 xl:container grid grid-cols-5 items-center">
        <Link href="/home" className="transition-transform hover:scale-105">
          <div className="relative">
            <Image src={Logo} alt={"Logo"} />
          </div>
        </Link>
        <div className="flex gap-1 col-span-3 justify-center font-medium">
          {navbarItems.map((item, index) => (
            <Link
              className={cn(
                "relative border-transparent px-4 py-2 text-base transition-all duration-200 rounded-lg",
                pathname.includes(item.href)
                  ? "text-brand-green bg-brand-green/10 font-semibold"
                  : "text-gray-700 hover:text-brand-green hover:bg-brand-green/5",
                scrolling &&
                  pathname.includes(item.href) &&
                  "text-brand-green bg-brand-green/20",
                scrolling &&
                  !pathname.includes(item.href) &&
                  "text-gray-600 hover:text-brand-green"
              )}
              href={item.href}
              key={index.toString()}
            >
              <span className="relative z-10">{t(item.label)}</span>
            </Link>
          ))}
        </div>
        <div className="flex justify-end">
          <LocaleSwitcher />
        </div>
      </div>
    </div>
  );
};

export default Navbar;
