import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "accent" | "outline";
  className?: string;
}

const variants = {
  default: "bg-[#1a1a1a] text-[#737373] border border-[#2a2a2a]",
  accent: "bg-[#6366f1]/10 text-[#818cf8] border border-[#6366f1]/20",
  outline: "bg-transparent text-[#737373] border border-[#2a2a2a]",
};

export function Badge({ children, variant = "default", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium",
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
