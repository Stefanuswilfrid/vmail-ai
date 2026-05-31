import { cn } from "@workspace/ui/lib/utils";

type ConversationStatus = "unresolved" | "escalated" | "resolved";

const statusStyles: Record<ConversationStatus, string> = {
  unresolved: "bg-amber-500",
  escalated: "bg-red-500",
  resolved: "bg-emerald-500",
};

export function ConversationStatusIcon({
  status,
  className,
}: {
  status: ConversationStatus;
  className?: string;
}) {
  return (
    <span
      aria-label={status}
      className={cn("size-2.5 rounded-full", statusStyles[status], className)}
      title={status}
    />
  );
}
