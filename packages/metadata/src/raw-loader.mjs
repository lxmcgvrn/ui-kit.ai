// Loads `?raw` imports as strings, as Vite does, so the mocks' source runs.
import { readFile } from 'node:fs/promises'
import { register } from 'node:module'
import { isMainThread } from 'node:worker_threads'

/** @type {import('node:module').LoadHook} */
export async function load(url, context, nextLoad) {
    if (!url.endsWith('?raw')) return nextLoad(url, context)
    const source = await readFile(new URL(url.slice(0, -'?raw'.length)), 'utf8')
    return {
        format: 'module',
        shortCircuit: true,
        source: `export default ${JSON.stringify(source)}`,
    }
}

// Module hooks run off the main thread, so register only from it.
if (isMainThread) register(import.meta.url)
