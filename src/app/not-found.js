import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <h1>Page not found</h1>
      <p className="mt-3 text-muted">The link may be old or mistyped.</p>
      <Link href="/turfs" className="btn-primary mt-6">Browse turfs</Link>
    </div>
  );
}
