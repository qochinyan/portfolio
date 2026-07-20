import { Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon, XIcon } from "@/components/ui/brand-icons";
import { AnimatedLink } from "@/components/ui/animated-link";
import { BgWave } from "@/components/bg/contact/wave";
import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="relative mt-32 border-t border-border/70 overflow-hidden">
      <BgWave />
      <div className="relative mx-auto max-w-6xl px-6 py-14">
        <div className="grid gap-10 md:grid-cols-12 md:gap-6">
          <div className="md:col-span-6">
            <p className="font-serif text-4xl leading-[1.05] tracking-tight md:text-5xl">
              Let&apos;s build something
              <br />
              <em className="text-[hsl(var(--accent))]">worth shipping.</em>
            </p>
            <a
              href={site.social.email}
              className="link-underline mt-6 inline-block font-mono text-sm text-muted-foreground hover:text-foreground"
            >
              {site.email}
            </a>
          </div>

          <div className="md:col-span-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
              Sitemap
            </p>
            <ul className="mt-4 space-y-2 text-sm">
              {site.nav.map((item) => (
                <li key={item.href}>
                  <AnimatedLink href={item.href} className="text-muted-foreground">
                    {item.label}
                  </AnimatedLink>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
              Elsewhere
            </p>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <AnimatedLink
                  href={site.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground"
                >
                  GitHub · qochinyan <span className="font-mono text-[10px]">↗</span>
                </AnimatedLink>
              </li>
              <li>
                <AnimatedLink
                  href={site.social.githubWork}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground"
                >
                  GitHub · arenlumex <span className="font-mono text-[10px]">↗</span>
                </AnimatedLink>
              </li>
              <li>
                <AnimatedLink
                  href={site.social.behance}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground"
                >
                  Behance · blackar <span className="font-mono text-[10px]">↗</span>
                </AnimatedLink>
              </li>
              <li>
                <AnimatedLink
                  href={site.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground"
                >
                  LinkedIn <span className="font-mono text-[10px]">↗</span>
                </AnimatedLink>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-border/70 pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <p className="font-mono">
            © {new Date().getFullYear()} {site.name} · v3
          </p>
          <div className="flex items-center gap-2">
            <SocialIcon href={site.social.github} label="GitHub">
              <GitHubIcon className="h-3.5 w-3.5" />
            </SocialIcon>
            <SocialIcon href={site.social.linkedin} label="LinkedIn">
              <LinkedInIcon className="h-3.5 w-3.5" />
            </SocialIcon>
            <SocialIcon href={site.social.x} label="X">
              <XIcon className="h-3.5 w-3.5" />
            </SocialIcon>
            <SocialIcon href={site.social.email} label="Email">
              <Mail className="h-3.5 w-3.5" />
            </SocialIcon>
          </div>
        </div>
      </div>
    </footer>
  );
}

function SocialIcon({
  href,
  label,
  children
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
      aria-label={label}
      className="grid h-8 w-8 place-items-center rounded-md border border-border/70 text-muted-foreground transition hover:text-foreground hover:border-foreground/30"
    >
      {children}
    </a>
  );
}
