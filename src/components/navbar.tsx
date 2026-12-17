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
        "sticky top-0 z-50 hidden md:flex h-[80px] min-h-[80px] px-8 transition-all duration-300 bg-white/85 backdrop-blur-md border-b",
        scrolling ? "border-black/10 shadow-sm" : "border-transparent"
      )}
    >
      <div className="h-full w-full gap-3 xl:container grid grid-cols-5 items-center">
        <Link href="/home" className="">
          <div className="relative">
            <Image src={Logo} alt={"Logo"} className="h-12 w-auto" priority />
          </div>
        </Link>
        <div className="flex gap-1 col-span-3 justify-center font-medium">
          {navbarItems.map((item, index) => (
            <Link
              className={cn(
                "relative px-4 py-2 text-[15px] transition-colors duration-200",
                "after:absolute after:left-4 after:right-4 after:-bottom-0.5 after:h-0.5 after:rounded-full after:bg-brand-green after:transition-transform after:origin-left",
                pathname.includes(item.href)
                  ? "text-brand-green font-bold after:scale-x-100"
                  : "text-gray-700 hover:text-brand-green after:scale-x-0 hover:after:scale-x-100"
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
