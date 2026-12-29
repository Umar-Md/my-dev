export default function Loading() {
  return (
    <div className="animate-pulse space-y-5" aria-label="Loading page">
      <div className="h-10 w-60 rounded-lg bg-subtle" />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 6 }, (_, i) => (
          <div key={i} className="h-40 rounded-2xl bg-subtle" />
        ))}
      </div>
    </div>
  );
}
