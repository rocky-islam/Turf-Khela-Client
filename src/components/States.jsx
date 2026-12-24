// The three states every data page needs: loading, empty and error.
export function Loading({ label = 'Loading' }) {
  return <p role="status" className="py-16 text-center text-muted">{label}…</p>;
}

export function Empty({ title, children }) {
  return (
    <div className="py-16 text-center">
      <h2>{title}</h2>
      <div className="mt-2 text-muted">{children}</div>
    </div>
  );
}

export function ErrorBox({ error, onRetry }) {
  return (
    <div role="alert" className="py-12 text-center">
      <p>{error.message}</p>
      {onRetry && (
        <button type="button" onClick={() => onRetry()} className="btn-outline mt-4">Try again</button>
      )}
    </div>
  );
}

export function FormError({ error }) {
  if (!error) return null;
  return <p role="alert" className="text-foul">{error.message}</p>;
}
