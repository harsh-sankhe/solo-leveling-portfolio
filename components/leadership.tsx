import { Users } from "lucide-react";
import { SectionEyebrow } from "@/components/section-eyebrow";
import { Reveal } from "@/components/reveal";
import { Card } from "@/components/ui/card";
import { leadership } from "@/data/resume";

export function Leadership() {
  return (
    <section id="leadership" className="relative py-28 sm:py-36">
      <div className="shell">
        <Reveal>
          <SectionEyebrow path="~/leadership" />
          <h2 className="mt-5 max-w-2xl text-fluid-h2 font-display font-medium leading-tight tracking-tight text-ink">
            Beyond the{" "}
            <span className="text-ink-muted">codebase.</span>
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-4 lg:grid-cols-2">
          {leadership.map((role, i) => (
            <Reveal key={role.org} delay={i * 0.08}>
              <Card className="h-full">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-white/[0.03]">
                    <Users className="h-[18px] w-[18px] text-accent-blue-soft" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-medium text-ink">
                      {role.org}
                    </h3>
                    <p className="font-mono text-xs text-accent-blue-soft">
                      {role.role}
                    </p>
                  </div>
                </div>

                <ul className="mt-6 flex flex-col gap-3 border-t border-line-soft pt-6">
                  {role.points.map((point) => (
                    <li key={point} className="flex gap-3 text-sm leading-relaxed text-ink-muted sm:text-[0.95rem]">
                      <span className="mt-2 h-1 w-1 flex-shrink-0 rounded-full bg-ink-dim" />
                      {point}
                    </li>
                  ))}
                </ul>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
