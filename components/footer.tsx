import { profile } from "@/data/resume";

export function Footer() {
  return (
    <footer className="border-t border-line-soft py-8">
      <div className="shell flex flex-col items-center justify-between gap-3 sm:flex-row">
        <p className="font-mono text-xs text-ink-dim">
          © {new Date().getFullYear()} {profile.name}. 
        </p>
        <p className="font-mono text-xs text-ink-dim">
          {profile.location}
        </p>
      </div>
    </footer>
  );
}
