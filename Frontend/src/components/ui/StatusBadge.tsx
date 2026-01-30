import { cn } from "@/lib/utils";
import { CheckCircle2, Clock, AlertCircle, XCircle } from "lucide-react";

interface StatusBadgeProps {
  status: "active" | "pending" | "completed" | "disputed" | "locked";
  className?: string;
}

const statusConfig = {
  active: {
    icon: CheckCircle2,
    text: "Active",
    className: "bg-trust-muted text-trust",
  },
  pending: {
    icon: Clock,
    text: "Pending",
    className: "bg-pending-muted text-pending",
  },
  completed: {
    icon: CheckCircle2,
    text: "Completed",
    className: "bg-trust-muted text-trust",
  },
  disputed: {
    icon: AlertCircle,
    text: "In Dispute",
    className: "bg-destructive/10 text-destructive",
  },
  locked: {
    icon: CheckCircle2,
    text: "Funds Locked",
    className: "bg-trust-muted text-trust",
  },
};

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const config = statusConfig[status];
  const Icon = config.icon;

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium",
        config.className,
        className
      )}
    >
      <Icon className="h-3 w-3" />
      {config.text}
    </span>
  );
}
