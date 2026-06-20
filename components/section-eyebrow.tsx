import { cn } from "@/lib/utils";

interface SectionEyebrowProps {
  path: string;
  className?: string;
}

export function SectionEyebrow({ path, className }: SectionEyebrowProps) {
  return (
    <div className={cn("eyebrow", className)}>
      <span>{path}</span>
      <span className="inline-block h-[1em] w-[2px] animate-blink bg-accent-blue-soft align-middle" />
    </div>
  );
}
