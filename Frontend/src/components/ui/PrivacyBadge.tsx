import { Lock, Shield, Eye, EyeOff } from "lucide-react";
import { cn } from "@/lib/utils";

interface PrivacyBadgeProps {
  variant?: "private" | "encrypted" | "hidden" | "secure";
  size?: "sm" | "md";
  className?: string;
}

const variants = {
  private: {
    icon: Lock,
    text: "Private",
    className: "bg-private-muted text-private",
  },
  encrypted: {
    icon: Shield,
    text: "Encrypted",
    className: "bg-private-muted text-private",
  },
  hidden: {
    icon: EyeOff,
    text: "Hidden",
    className: "bg-muted text-muted-foreground",
  },
  secure: {
    icon: Shield,
    text: "Secure",
    className: "bg-trust-muted text-trust",
  },
};

export function PrivacyBadge({ variant = "private", size = "sm", className }: PrivacyBadgeProps) {
  const config = variants[variant];
  const Icon = config.icon;

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full font-medium",
        size === "sm" ? "px-2 py-0.5 text-xs" : "px-3 py-1 text-sm",
        config.className,
        className
      )}
    >
      <Icon className={size === "sm" ? "h-3 w-3" : "h-4 w-4"} />
      {config.text}
    </span>
  );
}
