async function send<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`/api${path}`, init)
  if (!response.ok) throw new Error(`${path} failed with status ${response.status}`)
  return response.json()
}

const withBody = (method: string, body: unknown): RequestInit => ({
  method,
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(body),
})

export const http = {
  get: <T>(path: string, signal?: AbortSignal) => send<T>(path, { signal }),
  post: <T>(path: string, body: unknown) => send<T>(path, withBody('POST', body)),
  patch: <T>(path: string, body: unknown) => send<T>(path, withBody('PATCH', body)),
}
