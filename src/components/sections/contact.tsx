"use client";

import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { Section } from "@/components/ui/section";
import { AnimatedLink } from "@/components/ui/animated-link";
import { Magnetic } from "@/components/ui/magnetic";
import { BgParticles } from "@/components/bg/contact/particles";
import { site } from "@/lib/site";

export function Contact() {
  return (
    <Section id="contact" number="05" label="Contact" className="overflow-hidden">
      <BgParticles />
      <div className="grid grid-cols-12 gap-6 py-24 md:py-32">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="col-span-12 md:col-span-8"
        >
          <h2 className="font-serif text-[56px] leading-[0.98] tracking-tight sm:text-[88px] md:text-[120px]">
            Have a <em className="text-[hsl(var(--accent))]">role</em>,
            <br /> a <em>project</em>, an <em>idea?</em>
          </h2>
          <p className="mt-8 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            I&apos;m open to senior fullstack &amp; design-engineering roles
            and selective consulting. Email is fastest &mdash; I usually reply
            within a day.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-5">
            <Magnetic>
              <a
                href={site.social.email}
                className="group inline-flex h-14 items-center gap-3 rounded-md bg-foreground px-7 text-base font-medium text-background transition hover:bg-foreground/90"
              >
                {site.email}
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </Magnetic>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="col-span-12 md:col-span-4 md:pl-8"
        >
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
            Also reachable on
          </p>
          <ul className="mt-5 space-y-2 text-[15px]">
            <li>
              <AnimatedLink href={site.social.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn <span className="font-mono text-xs">↗</span>
              </AnimatedLink>
            </li>
            <li>
              <AnimatedLink href={site.social.github} target="_blank" rel="noopener noreferrer">
                GitHub · qochinyan <span className="font-mono text-xs">↗</span>
              </AnimatedLink>
            </li>
            <li>
              <AnimatedLink href={site.social.githubWork} target="_blank" rel="noopener noreferrer">
                GitHub · arenlumex <span className="font-mono text-xs">↗</span>
              </AnimatedLink>
            </li>
            <li>
              <AnimatedLink href={site.social.behance} target="_blank" rel="noopener noreferrer">
                Behance · blackar <span className="font-mono text-xs">↗</span>
              </AnimatedLink>
            </li>
          </ul>

          <p className="mt-12 font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
            Based in
          </p>
          <p className="mt-3 text-[15px] text-foreground/90">{site.location}</p>
        </motion.div>
      </div>
    </Section>
  );
}
