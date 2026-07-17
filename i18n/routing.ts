import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["en", "ru", "ko"],
  defaultLocale: "en",
  // en без префикса (/), остальные с префиксом (/ru, /ko)
  localePrefix: "as-needed",
});
