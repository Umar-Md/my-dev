import { Inbox } from "lucide-react";
export function Empty({
  title = "Nothing here yet",
  description = "Add an item to get started.",
}: {
  title?: string;
  description?: string;
}) {
  return (
    <div className="panel flex min-h-40 flex-col items-center justify-center gap-2 text-center">
      <Inbox className="size-8 text-muted" />
      <p className="font-semibold">{title}</p>
      <p className="text-sm text-muted">{description}</p>
    </div>
  );
}
