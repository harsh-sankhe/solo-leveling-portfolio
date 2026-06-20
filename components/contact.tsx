"use client";

import { ArrowUpRight, Download, Github, Linkedin } from "lucide-react";
import { SectionEyebrow } from "@/components/section-eyebrow";
import { Reveal } from "@/components/reveal";
import { Button } from "@/components/ui/button";
import { profile } from "@/data/resume";

export function Contact() {
  const links = [
    {
      label: "GitHub",
      value: "github.com/harsh-sankhe",
      icon: Github,
      onClick: () => window.open(profile.github, "_blank"),
    },
    {
      label: "LinkedIn",
      value: "linkedin.com/in/harsh-sankhe",
      icon: Linkedin,
      onClick: () => window.open(profile.linkedin, "_blank"),
    },
  ];

  return (
    <section id="contact" className="relative py-28 sm:py-36">
      <div className="shell">
        <div className="relative overflow-hidden rounded-3xl border border-line bg-navy/40 px-7 py-16 shadow-panel backdrop-blur-xl sm:px-12 sm:py-20">
          <div
            className="absolute inset-0 grid-backdrop opacity-60"
            aria-hidden="true"
          />
          <div
            className="absolute -bottom-32 left-1/2 h-72 w-[36rem] -translate-x-1/2 rounded-full bg-accent-blue/20 blur-[120px]"
            aria-hidden="true"
          />

          <div className="relative">
            <Reveal>
              <SectionEyebrow path="~/contact" />
              <h2 className="mt-5 max-w-2xl text-fluid-h2 font-display font-medium leading-tight tracking-tight text-ink">
                Open to building something
                <span className="text-ink-muted"> ambitious together.</span>
              </h2>
              <p className="mt-5 max-w-lg text-base leading-relaxed text-ink-muted sm:text-lg">
                Reach out on GitHub or LinkedIn, or pull the full resume for
                the complete picture — education, projects, and experience
                in one file.
              </p>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="mt-10 flex flex-wrap gap-3">
                <Button
                  size="default"
                  variant="primary"
                  onClick={() => window.open(profile.resumeFile, "_blank")}
                >
                  Download Resume
                  <Download className="h-4 w-4" />
                </Button>
                <Button
                  size="default"
                  variant="secondary"
                  onClick={() => window.open(profile.linkedin, "_blank")}
                >
                  Connect on LinkedIn
                  <ArrowUpRight className="h-4 w-4" />
                </Button>
              </div>
            </Reveal>

            <Reveal delay={0.16}>
              <div className="mt-12 grid gap-3 sm:grid-cols-2">
                {links.map((link) => (
                  <button
                    key={link.label}
                    onClick={link.onClick}
                    className="group flex items-center justify-between rounded-2xl border border-line bg-white/[0.02] px-5 py-4 text-left transition-all duration-300 ease-cinematic hover:border-white/[0.14] hover:bg-white/[0.04]"
                  >
                    <span className="flex items-center gap-3">
                      <link.icon className="h-4 w-4 text-accent-blue-soft" />
                      <span>
                        <span className="block font-mono text-[0.7rem] text-ink-dim">
                          {link.label}
                        </span>
                        <span className="block text-sm text-ink">
                          {link.value}
                        </span>
                      </span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-ink-dim opacity-0 transition-opacity group-hover:opacity-100" />
                  </button>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}