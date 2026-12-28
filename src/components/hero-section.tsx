"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Download, Mail, MapPin } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/social-icons";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { Badge } from "@/components/ui/badge";
import { motionTransitions } from "@/lib/motion-tokens";

export function HeroSection() {
  return (
    <section
      id="about"
      className="flex scroll-mt-16 flex-col py-14 sm:py-20 lg:py-24"
    >
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={motionTransitions.easeSoft}
        className="flex flex-col items-start"
      >
        <div className="mb-6 flex flex-wrap items-center gap-3">
          <Badge variant="outline" tone="neutral" className="font-mono text-[11px] font-normal">
            <MapPin className="h-3 w-3 text-muted-foreground" strokeWidth={1.75} />
            PCMC, Pune, India
          </Badge>
        </div>

        <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
          Kundan Kumar Yadav
        </h1>

        <p className="mt-4 max-w-2xl text-lg font-medium tracking-tight text-foreground/90 sm:text-xl">
          B.A. LL.B. Student | Corporate &amp; Commercial Law | Legal-Tech
        </p>

        <p className="mt-5 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          Second-year B.A. LL.B. student at Yashwantrao Chavan Law College, Pune,
          focused on corporate and commercial law, contract drafting, technology
          transactions, and legal operations. Combining IRAC legal research with
          Python, SQL, and TypeScript to build process-driven legal-tech tools.
        </p>

        <div className="mt-9 flex flex-wrap items-center gap-3">
          <a
            id="hero-resume"
            href="/resume.pdf"
            download="Kundan_Kumar_Yadav_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="focus-ring rounded-lg"
          >
            <MagneticButton variant="outline" size="md" strength={0.22} glow={false}>
              <Download className="h-4 w-4" strokeWidth={1.75} />
              Resume
            </MagneticButton>
          </a>

          <a
            id="hero-linkedin"
            href="https://www.linkedin.com/in/kundanky"
            target="_blank"
            rel="noopener noreferrer"
            className="focus-ring rounded-lg"
          >
            <MagneticButton variant="outline" size="md" strength={0.22} glow={false}>
              <LinkedInIcon className="h-4 w-4" />
              LinkedIn
              <ArrowUpRight className="h-3.5 w-3.5 opacity-60" strokeWidth={1.75} />
            </MagneticButton>
          </a>

          <a
            id="hero-github"
            href="https://github.com/kundanky"
            target="_blank"
            rel="noopener noreferrer"
            className="focus-ring rounded-lg"
          >
            <MagneticButton variant="outline" size="md" strength={0.22} glow={false}>
              <GitHubIcon className="h-4 w-4" />
              GitHub
              <ArrowUpRight className="h-3.5 w-3.5 opacity-60" strokeWidth={1.75} />
            </MagneticButton>
          </a>

          <a
            id="hero-email"
            href="mailto:hopebig871@gmail.com"
            className="focus-ring rounded-lg"
          >
            <MagneticButton variant="outline" size="md" strength={0.22} glow={false}>
              <Mail className="h-4 w-4" strokeWidth={1.75} />
              Email
            </MagneticButton>
          </a>
        </div>
      </motion.div>
    </section>
  );
}
