// Handles the Visual workflow's screenshots, next to a token: Node built-ins only.
//   accept <dir>    makes the screenshots in <dir> the examples' baselines
//   describe <dir>  writes them into the PR description, between `vrt` markers
import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'

const EXAMPLES = 'packages/examples'
const BASELINES = path.join(EXAMPLES, '__screenshots__')
const CHANGES = path.join(EXAMPLES, '.vitest-attachments')
const START = '<!-- vrt:start -->'
const END = '<!-- vrt:end -->'
// `gh` attaches at most 50 files per command, and each row has three.
const MAX_ROWS = 16
const MAX_BYTES = 10_000_000
const PNG = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])
const NAME = '[a-z0-9]+(?:-[a-z0-9]+)*'
const FOLDER = new RegExp(`^${NAME}(?:/${NAME})?$`)
const BASELINE = new RegExp(`^${NAME}/${NAME}/(?:light|dark)\\.png$`)
const CHANGE = new RegExp(`^${NAME}/${NAME}/(?:light|dark)-(?:actual|diff|reference)\\.png$`)

const [, , command = '', artifact = ''] = process.argv
if (artifact === '' || !['accept', 'describe'].includes(command)) {
    throw new Error('Usage: node tooling/vrt-report.mjs <accept|describe> <dir>')
}

/** Copies the artifact in, then deletes baselines whose example is gone. */
function accept() {
    writeImages(BASELINES, readArtifact(BASELINE))
    for (const component of fs.readdirSync(BASELINES)) {
        for (const example of fs.readdirSync(path.join(BASELINES, component))) {
            if (fs.existsSync(path.join(EXAMPLES, 'src', component, `${example}.tsx`))) continue
            fs.rmSync(path.join(BASELINES, component, example), { recursive: true })
        }
    }
}

function describe() {
    const {
        GITHUB_REPOSITORY,
        GITHUB_RUN_ID,
        GITHUB_SERVER_URL,
        PR: pr,
        STATUS: status,
    } = process.env
    if (pr === undefined || !/^\d+$/.test(pr)) throw new Error('PR must be a number')
    const run = `${GITHUB_SERVER_URL}/${GITHUB_REPOSITORY}/actions/runs/${GITHUB_RUN_ID}`
    const block = status === 'changed' ? table(run) : { attach: [], text: summary(status, run) }

    const section = `${START}\n${block.text}\n${END}`
    const body = execFileSync('gh', ['pr', 'view', pr, '--json', 'body', '--jq', '.body'], {
        encoding: 'utf8',
    }).trimEnd()

    let next = `${body}\n\n## Screenshots\n\n${section}`
    if (body.includes(START) && body.includes(END)) {
        const after = body.slice(body.indexOf(END) + END.length)
        next = body.slice(0, body.indexOf(START)) + section + after
    } else if (body.includes('## Screenshots')) {
        next = body.replace('## Screenshots', `## Screenshots\n\n${section}`)
    } else if (status === 'unchanged') {
        return
    } else if (body.includes('## Related issues')) {
        next = body.replace(
            '## Related issues',
            `## Screenshots\n\n${section}\n\n## Related issues`
        )
    }
    if (next === body) return

    fs.writeFileSync('vrt-body.md', `${next}\n`)
    const attach = block.attach.flatMap((file) => ['--attach', file])
    execFileSync('gh', ['pr', 'edit', pr, '--body-file', 'vrt-body.md', ...attach], {
        stdio: 'inherit',
    })
}

/**
 * Reads every screenshot in the artifact. It comes from a job that runs npm
 * packages, so one unexpected entry rejects all of it.
 *
 * @param {RegExp} expected
 */
function readArtifact(expected) {
    if (!fs.lstatSync(artifact).isDirectory()) throw new Error('The artifact is not a directory')
    /** @type {Map<string, Buffer>} */
    const images = new Map()
    /** @param {string} dir */
    const walk = (dir) => {
        for (const entry of fs.readdirSync(path.join(artifact, dir), { withFileTypes: true })) {
            const name = path.posix.join(dir, entry.name)
            if (entry.isDirectory() && FOLDER.test(name)) walk(name)
            else if (expected.test(name)) images.set(name, readPng(path.join(artifact, name)))
            else throw new Error(`Unexpected entry: ${JSON.stringify(name)}`)
        }
    }
    walk('')
    if (images.size === 0) throw new Error('The artifact is empty')
    return images
}

/**
 * Reads a PNG, refusing links and anything that isn't one.
 *
 * @param {string} file
 */
function readPng(file) {
    const stat = fs.lstatSync(file)
    if (!stat.isFile()) throw new Error(`Not a regular file: ${JSON.stringify(file)}`)
    if (stat.size >= MAX_BYTES) throw new Error(`Too large: ${JSON.stringify(file)}`)
    const image = fs.readFileSync(file)
    if (!image.subarray(0, PNG.length).equals(PNG)) {
        throw new Error(`Not a PNG: ${JSON.stringify(file)}`)
    }
    return image
}

/**
 * Only a finished comparison can say that nothing changed.
 *
 * @param {string | undefined} status
 * @param {string} run
 */
function summary(status, run) {
    return status === 'unchanged'
        ? 'No visual changes.'
        : `The comparison failed before it finished. See the [run](${run}).`
}

/**
 * A row per changed screenshot, and the images to attach.
 *
 * @param {string} run
 */
function table(run) {
    const images = readArtifact(CHANGE)
    writeImages(CHANGES, images)

    /** @type {string[]} */
    const attach = []
    /**
     * @param {string} file
     * @returns {string}
     */
    const image = (file) => {
        if (!fs.existsSync(file)) return ''
        readPng(file)
        attach.push(`./${file}`)
        return `![](./${file})`
    }

    // A mismatch leaves `-actual` and `-diff`; a missing baseline, `-reference`.
    const after = Array.from(images.keys())
        .filter((name) => !name.endsWith('-diff.png'))
        .sort()
    if (after.length === 0) throw new Error('The artifact has no new screenshots')
    const rows = after.slice(0, MAX_ROWS).map((file) => {
        const name = file.replace(/-(actual|reference)\.png$/, '')
        const isNew = file.endsWith('-reference.png')
        const before = isNew ? 'New' : image(path.join(BASELINES, `${name}.png`))
        const diff = isNew ? '' : path.join(CHANGES, `${name}-diff.png`)
        return `| \`${name}\` | ${before} | ${image(path.join(CHANGES, file))} | ${image(diff)} |`
    })
    const count = after.length === 1 ? '1 screenshot' : `${after.length} screenshots`
    const text = [
        `${count} changed. Add the \`update-screenshots\` label to accept.`,
        '',
        '| Example | Before | After | Diff |',
        '| --- | --- | --- | --- |',
        ...rows,
    ]
    if (after.length > rows.length) {
        text.push('', `${after.length - rows.length} more are in the [run's artifacts](${run}).`)
    }
    return { attach, text: text.join('\n') }
}

/**
 * @param {string} dir
 * @param {Map<string, Buffer>} images
 */
function writeImages(dir, images) {
    images.forEach((image, name) => {
        const file = path.join(dir, name)
        fs.mkdirSync(path.dirname(file), { recursive: true })
        // Removed first, so a link is replaced and not followed.
        fs.rmSync(file, { force: true })
        fs.writeFileSync(file, image)
    })
}

if (command === 'accept') accept()
else describe()
