import { cn } from "@/lib/utils";
import { Loader2 } from "lucide-react";
import type { ButtonHTMLAttributes } from "react";

interface NeonButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  loading?: boolean;
}

export function NeonButton({
  className,
  children,
  loading,
  disabled,
  ...props
}: NeonButtonProps) {
  return (
    <button
      disabled={disabled || loading}
      className={cn(
        "group relative inline-flex items-center justify-center gap-2",
        "rounded-full px-7 py-3.5 text-base font-semibold",
        "bg-gradient-to-r from-[oklch(0.85_0.17_85)] via-[oklch(0.78_0.2_350)] to-[oklch(0.75_0.17_200)]",
        "text-[oklch(0.2_0.08_300)]",
        "shadow-[0_6px_0_oklch(0.45_0.18_330),0_0_28px_oklch(0.78_0.2_350/0.5)]",
        "transition-all duration-300",
        "hover:-translate-y-0.5 hover:scale-105",
        "active:translate-y-0",
        "disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0",
        className,
      )}
      {...props}
    >
      {loading && <Loader2 className="h-4 w-4 animate-spin" />}
      {children}
    </button>
  );
}
