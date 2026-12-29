import type { ReactNode } from "react";
import { Icon } from "./icon";
export function PageHeader({
  title,
  description,
  icon,
  action,
}: {
  title: string;
  description: string;
  icon: string;
  action?: ReactNode;
}) {
  return (
    <header className="mb-7 flex flex-wrap items-start justify-between gap-4">
      <div className="flex items-start gap-4">
        <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-accent/10 text-accent">
          <Icon name={icon} className="size-6" />
        </div>
        <div>
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            {title}
          </h1>
          <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-muted">
            {description}
          </p>
        </div>
      </div>
      {action}
    </header>
  );
}
