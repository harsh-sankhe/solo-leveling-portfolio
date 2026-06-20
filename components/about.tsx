import { SectionEyebrow } from "@/components/section-eyebrow";
import { Reveal } from "@/components/reveal";
import { Card } from "@/components/ui/card";
import { aboutPillars, education, coursework, profile } from "@/data/resume";
import { GraduationCap } from "lucide-react";

export function About() {
  return (
    <section id="about" className="relative py-28 sm:py-36">
      <div className="shell">
        <Reveal>
          <SectionEyebrow path="~/about" />
          <h2 className="mt-5 max-w-2xl text-fluid-h2 font-display font-medium leading-tight tracking-tight text-ink">
            A Computer Engineering student who builds the whole system,
            <span className="text-ink-muted"> not just the demo.</span>
          </h2>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg">
            Currently studying at {profile.college}, {profile.name} works across
            the stack — training models, designing backends, and shipping
            interfaces — treating each project as a complete product rather
            than a coursework exercise.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-4 sm:grid-cols-2">
          {aboutPillars.map((pillar, i) => (
            <Reveal key={pillar.title} delay={i * 0.08}>
              <Card className="h-full">
                <span className="font-mono text-xs text-accent-blue-soft">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 font-display text-fluid-h3 font-medium text-ink">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-[0.95rem]">
                  {pillar.body}
                </p>
              </Card>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <Card className="mt-4">
            <div className="mb-6 flex items-center gap-3">
              <GraduationCap className="h-5 w-5 text-accent-blue-soft" />
              <h3 className="font-display text-lg font-medium text-ink">
                Education
              </h3>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              {education.map((edu) => (
                <div
                  key={edu.school}
                  className="border-l border-line pl-5"
                >
                  <p className="font-mono text-xs text-ink-dim">{edu.period}</p>
                  <p className="mt-2 font-display text-base font-medium text-ink">
                    {edu.school}
                  </p>
                  <p className="mt-1 text-sm text-ink-muted">{edu.detail}</p>
                  <p className="mt-1 text-sm text-ink-dim">{edu.location}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-2 border-t border-line-soft pt-6">
              {coursework.map((course) => (
                <span
                  key={course}
                  className="rounded-full border border-line bg-white/[0.02] px-3 py-1.5 font-mono text-xs text-ink-muted"
                >
                  {course}
                </span>
              ))}
            </div>
          </Card>
        </Reveal>
      </div>
    </section>
  );
}
