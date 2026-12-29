import Link from "next/link";
export default function NotFound() {
  return (
    <div className="panel space-y-3">
      <h1 className="text-2xl font-bold">Page not found</h1>
      <p className="text-muted">This resource does not exist.</p>
      <Link href="/" className="btn-primary">
        Return to dashboard
      </Link>
    </div>
  );
}
