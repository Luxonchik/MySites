import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["en", "ru", "ko"],
  defaultLocale: "en",
  // en без префикса (/), остальные с префиксом (/ru, /ko)
  localePrefix: "as-needed",
  // не подстраиваться под язык браузера: по умолчанию всегда английский,
  // язык меняется только явным выбором в переключателе (запоминается в cookie)
  localeDetection: false,
});
