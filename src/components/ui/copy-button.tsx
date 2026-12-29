"use client";
import { useState } from "react";
import { Copy, Check } from "lucide-react";
export function CopyButton({ text }: { text: string }) {
  const [status, setStatus] = useState("");
  return (
    <>
      <button
        className="btn"
        type="button"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(text);
            setStatus("Copied");
          } catch {
            setStatus("Copy failed; select the text manually.");
          }
        }}
      >
        {status === "Copied" ? (
          <Check className="size-4" />
        ) : (
          <Copy className="size-4" />
        )}
        {status === "Copied" ? "Copied" : "Copy"}
      </button>
      {status && status !== "Copied" && (
        <span className="text-xs text-red-500" role="status">
          {status}
        </span>
      )}
    </>
  );
}
