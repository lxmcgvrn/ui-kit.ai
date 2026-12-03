import { readFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import path from 'node:path'

// Resolving from the app's package.json keeps Turbopack from bundling the call.
/** Examples live in the examples package, one directory per component. */
const EXAMPLES_DIR = path.join(
  path.dirname(createRequire(path.join(process.cwd(), 'package.json')).resolve('@ui-kit.ai/examples/package.json')),
  'src'
)

/** The source of an example, named by its path under the examples root. */
export function readExampleSource(name: string): Promise<string> {
  return readFile(path.join(EXAMPLES_DIR, `${name}.tsx`), 'utf8')
}
