import { getRequestConfig } from "next-intl/server";
import { cookies } from "next/headers";

export default getRequestConfig(async () => {
  // Get locale from cookie, default to 'tr'
  const cookieStore = await cookies();
  const locale = cookieStore.get("NEXT_LOCALE")?.value || "tr";

  // Ensure that the incoming `locale` is valid
  const validLocales = ["en", "tr"];
  const validLocale = validLocales.includes(locale) ? locale : "tr";

  return {
    locale: validLocale,
    messages: (
      await (validLocale === "en"
        ? // When using Turbopack, this will enable HMR for `en`
          import("../../messages/en.json")
        : import(`../../messages/${validLocale}.json`))
    ).default,
  };
});
