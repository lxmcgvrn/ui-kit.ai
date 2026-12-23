// Rejects a folder that holds anything but the PNGs _visual-regression.yml
// uploads. The pull request's code made them, so don't trust them.
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join, relative } from 'node:path'

const FOLDER = /^(after|before|diff)(\/[a-z0-9-]+){0,2}$/
const IMAGE = /^(after|before|diff)\/[a-z0-9-]+\/[a-z0-9-]+\/([a-z0-9-]+-)?(dark|light)\.png$/
const PNG_SIGNATURE = Buffer.from('89504e470d0a1a0a', 'hex')
const MAX_BYTES = 10_000_000

const [dir = ''] = process.argv.slice(2)

for (const entry of readdirSync(dir, { recursive: true, withFileTypes: true })) {
    const file = join(entry.parentPath, entry.name)
    const name = relative(dir, file)
    const isFolder = entry.isDirectory() && FOLDER.test(name)
    const isImage =
        entry.isFile() &&
        IMAGE.test(name) &&
        statSync(file).size < MAX_BYTES &&
        readFileSync(file).subarray(0, PNG_SIGNATURE.length).equals(PNG_SIGNATURE)
    if (!isFolder && !isImage) {
        throw new Error(`Unexpected entry: ${JSON.stringify(name)}`)
    }
}
