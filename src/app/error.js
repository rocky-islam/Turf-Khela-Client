'use client';

export default function ErrorPage() {
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <h1 className="text-6xl">Something went wrong</h1>
      <p className="mt-3 text-muted">Please load the page again.</p>
      <button type="button" className="btn-primary mt-6" onClick={() => window.location.reload()}>Reload page</button>
    </div>
  );
}
