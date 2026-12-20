// Shows the changed screenshots in the pull request's description, between its
// `visual-regression` markers. Run it in the folder of screenshots that
// check-screenshots.mjs has checked.
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { readdirSync, readFileSync } from 'node:fs'

const { HEAD_SHA, PR = '', RESULT, RUN_ID, RUN_URL } = process.env
const LABEL = 'visual-regression:accept'
const START = '<!-- visual-regression:start -->'
const END = '<!-- visual-regression:end -->'
const SECTION = new RegExp(`${START}[^]*?${END}`)
// `gh` attaches at most 50 files per command, and a row has up to three.
const MAX_ROWS = 16

/** @param {string[]} args */
const gh = (args, input = '') =>
    execFileSync('gh', args, { encoding: 'utf8', input, stdio: ['pipe', 'pipe', 'inherit'] })

/** @type {{ body: string, headRefOid: string, labels: { name: string }[] }} */
const { body, headRefOid, labels } = JSON.parse(
    gh(['pr', 'view', PR, '--json', 'body,headRefOid,labels'])
)
// A newer commit gets its own report.
if (headRefOid !== HEAD_SHA) process.exit()

const images = readdirSync('.', { encoding: 'utf8', recursive: true })
    .filter((file) => file.endsWith('.png'))
    .sort()
const changed = images.filter((image) => image.startsWith('after/')).map((image) => image.slice(6))
const section = SECTION.exec(body)?.[0] ?? ''

let text = `The comparison failed before it finished. See the [run](${RUN_URL}).`
// An accepted table stays, so that its images are still there when merging.
let isShown = section.includes('\nAccepted in ')
if (changed.length > 0) {
    const hash = createHash('sha256')
    for (const image of images) hash.update(image).update(readFileSync(image))
    const fingerprint = hash.digest('hex')
    const marker = `<!-- run ${RUN_ID}, images ${fingerprint} -->`
    const rows = changed.slice(0, MAX_ROWS).map((name) => {
        const cells = ['before', 'after', 'diff']
            .map((folder) => `${folder}/${name}`)
            .map((image) => (images.includes(image) ? `![](./${image})` : ''))
        return `| \`${name.replace('.png', '')}\` | ${cells.join(' | ')} |`
    })
    // _visual-accept.yml reads the run from the second line, then replaces it.
    text = `Changed screenshots: ${changed.length} ([all images](${RUN_URL})).
Add the \`${LABEL}\` label to accept them. ${marker}

| Example | Before | After | Diff |
| --- | --- | --- | --- |
${rows.join('\n')}`
    // An image that failed to upload keeps its local path.
    const isUploaded = section.includes(fingerprint) && !section.includes('](./')
    isShown = isUploaded && section.includes(marker)
    // The same images from a newer run: name it, as each run's upload expires, and
    // keep the images already attached.
    if (isUploaded && !isShown) {
        text = section
            .slice(START.length, -END.length)
            .trim()
            .replace(/<!-- run \d+, images \w+ -->/, marker)
            .replace(/\[all images\]\([^)]*\)/, `[all images](${RUN_URL})`)
    }
} else if (RESULT === 'success') {
    text = 'The screenshots match the committed baselines.'
    isShown ||= !section || section.includes(text)
}

/** @type {string[]} */
const edits = []
if (!isShown) {
    const shown = text.match(/\.\/\S+\.png/g) ?? []
    edits.push('--body-file', '-', ...shown.flatMap((image) => ['--attach', image]))
}
// The label only accepts what was in the description when it was added.
if (labels.some(({ name }) => name === LABEL)) edits.push('--remove-label', LABEL)

if (edits.length > 0) {
    const result = `${START}\n${text}\n${END}`
    const newBody = section
        ? body.replace(section, () => result)
        : `${body.trimEnd()}\n\n## Screenshots\n\n${result}`
    gh(['pr', 'edit', PR, ...edits], newBody)
}
