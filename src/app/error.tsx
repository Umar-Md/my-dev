"use client";
import { useEffect } from "react";
export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[DevOS route]", error);
  }, [error]);
  return (
    <div className="panel space-y-3">
      <h1 className="text-xl font-semibold">This page encountered an error</h1>
      <p className="text-muted">
        Try opening it again. Check the developer console for details.
      </p>
      <button className="btn-primary" onClick={reset}>
        Try again
      </button>
    </div>
  );
}
