import { cn } from "@/lib/utils";

interface MiniPillProps {
  children: React.ReactNode;
  variant?: "default" | "pay" | "cat" | "aud" | "mon" | "q-high" | "q-mid" | "q-low" | "alive" | "dead";
  className?: string;
}

const variantStyles: Record<string, string> = {
  default: "bg-[#eef1f4] text-[var(--ink-2)]",
  pay: "bg-[var(--signal-soft)] text-[var(--signal-deep)]",
  cat: "bg-[#e8eef5] text-[#244061]",
  aud: "bg-[#f3effb] text-[#4f378b]",
  mon: "bg-[#fef3e6] text-[#9a5200]",
  "q-high": "bg-[#dff5ea] text-[#0f6840] font-semibold",
  "q-mid": "bg-[var(--signal-soft)] text-[var(--signal-deep)]",
  "q-low": "bg-[#f2f3f5] text-[var(--muted)]",
  alive: "bg-[#e6f6ec] text-[#196b38]",
  dead: "bg-[#fcebe9] text-[var(--fail)]",
};

export function MiniPill({ children, variant = "default", className }: MiniPillProps) {
  return (
    <span
      className={cn(
        "inline-flex h-[18px] items-center rounded px-1.5 font-mono text-[10px] leading-none",
        variantStyles[variant],
        className,
      )}
    >
      {children}
    </span>
  );
}
