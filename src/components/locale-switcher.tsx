"use client";

import { useLocale } from "next-intl";
import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { useTranslations } from "next-intl";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "./ui/button";
import { cn } from "@/lib/utils";
import { Check } from "lucide-react";

const languageOptions: {
  name: "turkish" | "english" | "deutsch";
  code: "tr" | "en" | "de";
}[] = [
  { name: "turkish", code: "tr" },
  { name: "english", code: "en" },
  // { name: "deutsch", code: "de" },
];

export default function LocaleSwitcher() {
  const [isPending, startTransition] = useTransition();
  const router = useRouter();
  const locale = useLocale();
  const t = useTranslations("Language");

  const onSelectChange = (newLocale: string) => {
    startTransition(() => {
      // Set cookie
      document.cookie = `NEXT_LOCALE=${newLocale}; path=/; max-age=31536000; SameSite=Lax`;
      // Refresh the page to apply the new locale
      router.refresh();
    });
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          size="sm"
          variant="outline"
          className="rounded-full border-brand-green bg-transparent text-brand-green hover:bg-brand-green hover:text-white"
        >
          <span className="uppercase text-xs">{locale}</span>
          <span className="sr-only">{t("changeLanguage")}</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="space-y-1 py-2 px-2" align="end">
        {languageOptions.map((language) => (
          <DropdownMenuItem
            disabled={isPending}
            key={language.code}
            onClick={() => onSelectChange(language.code)}
            className={cn(
              "capitalize",
              locale === language.code && "bg-secondary"
            )}
          >
            <p className="flex justify-between w-full items-center">
              {t(language.name)}
              {locale === language.code && <Check size={15} />}
            </p>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
