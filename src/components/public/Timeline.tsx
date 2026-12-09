import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils";
import type { TimelineItem, TimelineStatus } from "@/types/content";

// Words are used in addition to marker styles, so the meaning never
// depends on color alone (important for accessibility).
export const statusLabels: Record<TimelineStatus, string> = {
  completed: "Completed",
  current: "In progress",
  planned: "Planned",
};

const dotStyles: Record<TimelineStatus, string> = {
  completed: "bg-foreground",
  current: "bg-accent ring-2 ring-accent ring-offset-2 ring-offset-background",
  planned: "border border-dashed border-muted bg-background",
};

type StatusDotProps = {
  status: TimelineStatus;
  className?: string;
};

// Exported so the Journey page legend can show the same markers.
export function StatusDot({ status, className }: StatusDotProps) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-block size-[11px] shrink-0 rounded-full",
        dotStyles[status],
        className,
      )}
    />
  );
}

type TimelineProps = {
  items: TimelineItem[];
};

export function Timeline({ items }: TimelineProps) {
  return (
    <ol>
      {items.map((item) => (
        <li
          key={`${item.period}-${item.title}`}
          // The "before:" classes draw the vertical line. The last item
          // has no line below it.
          className="relative pb-10 pl-8 before:absolute before:bottom-0 before:left-[5px] before:top-3 before:w-px before:bg-border last:pb-0 last:before:hidden"
        >
          <StatusDot
            status={item.status}
            className="absolute left-0 top-1.5"
          />
          <div className="sm:grid sm:grid-cols-[8rem_1fr] sm:gap-6">
            <p className="font-mono text-sm text-muted">{item.period}</p>
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <h3 className="font-semibold">{item.title}</h3>
                <Badge>{statusLabels[item.status]}</Badge>
              </div>
              {item.subtitle && (
                <p className="mt-1 text-sm text-muted">{item.subtitle}</p>
              )}
              {item.description && (
                <p className="mt-2 max-w-xl leading-relaxed text-muted">
                  {item.description}
                </p>
              )}
            </div>
          </div>
        </li>
      ))}
    </ol>
  );
}