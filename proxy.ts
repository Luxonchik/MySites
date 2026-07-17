import createProxy from "next-intl/middleware";
import { routing } from "@/i18n/routing";

// В этой версии Next.js файл называется proxy.ts (бывший middleware.ts)
export default createProxy(routing);

export const config = {
  // всё, кроме api, служебных путей Next и файлов статики
  matcher: "/((?!api|trpc|_next|_vercel|.*\\..*).*)",
};
