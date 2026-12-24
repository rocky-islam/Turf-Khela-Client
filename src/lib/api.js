// One small wrapper around fetch, used by the whole app.
// The login cookie is sent automatically because /api is on our own domain.
export async function api(path, { method = 'GET', body } = {}) {
  const response = await fetch(`/api${path}`, {
    method,
    headers: body ? { 'Content-Type': 'application/json' } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const error = new Error(data.message || 'Could not reach the server. Please try again.');
    error.status = response.status;
    throw error;
  }
  return data;
}
