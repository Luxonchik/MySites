import { Heart, Mail } from "lucide-react";
import { contacts } from "@/lib/content";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/brandIcons";

const contactLinks = [
  { icon: GitHubIcon, title: "GitHub", ...contacts.github },
  { icon: LinkedInIcon, title: "LinkedIn", ...contacts.linkedin },
  { icon: Mail, title: "Email", ...contacts.email },
];

export function SiteFooter() {
  return (
    <footer id="contact" className="border-t border-line bg-panel">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 md:grid-cols-[1fr_auto] md:items-center">
        <div>
          <h2 className="text-2xl font-bold leading-snug">
            Let&apos;s build something
            <br />
            amazing together
          </h2>
          <p className="mt-3 text-sm text-muted">
            Open to freelance and full-time opportunities.
          </p>
        </div>
        <ul className="flex flex-col gap-6 sm:flex-row sm:gap-10">
          {contactLinks.map((link) => (
            <li key={link.title}>
              <a
                href={link.href}
                target={link.href.startsWith("mailto:") ? undefined : "_blank"}
                rel="noreferrer"
                className="group flex items-center gap-3"
              >
                <link.icon className="h-6 w-6 text-accent" aria-hidden />
                <span>
                  <span className="block text-sm font-semibold">{link.title}</span>
                  <span className="block text-xs text-muted transition-colors group-hover:text-foreground">
                    {link.label}
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-6 py-4 font-mono text-[11px] text-muted sm:flex-row">
          <p>© {new Date().getFullYear()} Nikita. All rights reserved.</p>
          <p className="flex items-center gap-1.5">
            Built with <Heart className="h-3 w-3 text-accent" aria-hidden /> and lots
            of coffee
          </p>
        </div>
      </div>
    </footer>
  );
}
