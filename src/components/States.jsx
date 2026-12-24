// The three states every data page needs: loading, empty and error.
export function Loading({ label = 'Loading' }) {
  return (
    <div role="status" className="flex items-center justify-center gap-3 py-16">
      <span className="size-5 animate-spin rounded-full border-2 border-current border-t-transparent motion-reduce:animate-none" />
      {label}…
    </div>
  );
}

export function Empty({ title, children }) {
  return (
    <div className="rounded-lg bg-chalk px-6 py-14 text-center">
      <h2 className="text-3xl">{title}</h2>
      <div className="mt-2 text-muted">{children}</div>
    </div>
  );
}

export function ErrorBox({ error, onRetry }) {
  return (
    <div role="alert" className="rounded-lg border border-foul/40 bg-white text-ink px-6 py-8 text-center">
      <p className="text-foul">{error.message}</p>
      {onRetry && (
        <button type="button" onClick={() => onRetry()} className="btn-outline mt-4">
          Try again
        </button>
      )}
    </div>
  );
}

export function FormError({ error }) {
  if (!error) return null;
  return <p role="alert" className="text-foul">{error.message}</p>;
}
