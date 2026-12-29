import type { ReactNode } from "react";
export function Field({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <label className="block space-y-1.5">
      <span className="text-sm font-medium">{label}</span>
      {children}
    </label>
  );
}
export function FormActions({
  onCancel,
  label = "Save",
}: {
  onCancel?: () => void;
  label?: string;
}) {
  return (
    <div className="mt-4 flex justify-end gap-2">
      {onCancel && (
        <button type="button" className="btn" onClick={onCancel}>
          Cancel
        </button>
      )}
      <button className="btn-primary" type="submit">
        {label}
      </button>
    </div>
  );
}
