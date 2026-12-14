/** Fetches JSON from the mock API, and throws on any non-2xx response. */
export async function api<T>(path: string, init?: RequestInit): Promise<T> {
    const response = await fetch(`/api${path}`, {
        ...init,
        headers: { 'Content-Type': 'application/json' },
    })
    if (!response.ok)
        throw new Error(
            `${init?.method ?? 'GET'} ${path} failed with ${response.status.toString()}`
        )
    return (await response.json()) as T
}
