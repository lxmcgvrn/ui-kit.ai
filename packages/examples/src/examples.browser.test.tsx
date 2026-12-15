import type { ComponentType } from 'react'

import '@fontsource-variable/inter/opsz.css'
import '@fontsource-variable/inter/opsz-italic.css'
import { expect, test } from 'vitest'
import { render } from 'vitest-browser-react'

import './examples.browser.css'

const examples = import.meta.glob<{ default: ComponentType }>('./*/*.tsx', { eager: true })

const frame = () => new Promise((resolve) => requestAnimationFrame(resolve))

// Resolves once the DOM has gone `ms` without changing, e.g. after streaming.
const quiet = (ms: number) =>
    new Promise<void>((resolve) => {
        let timer = setTimeout(done, ms)
        const observer = new MutationObserver(() => {
            clearTimeout(timer)
            timer = setTimeout(done, ms)
        })
        observer.observe(document.body, { characterData: true, childList: true, subtree: true })
        function done() {
            observer.disconnect()
            resolve()
        }
    })

// Waits for the DOM and animations to settle; endless ones stop at the start.
async function settle() {
    await quiet(250)
    await frame()
    await frame()
    const animations = document.getAnimations()
    const endless = (a: Animation) => a.effect?.getComputedTiming().endTime === Infinity
    for (const animation of animations.filter(endless)) {
        animation.pause()
        animation.currentTime = 0
    }
    await Promise.all(animations.filter((a) => !endless(a)).map((a) => a.finished))
}

// Each example is compared with its baselines in `__screenshots__`, which also
// give the docs their cards: `<component>/default/<scheme>.png`.
const cases = Object.entries(examples).flatMap(([file, { default: Example }]) =>
    ['light', 'dark'].map((scheme) => ({
        Example,
        name: `${file.replace(/^\.\/|\.tsx$/g, '')}/${scheme}`,
        scheme,
    }))
)

test.each(cases)('$name', async ({ Example, name, scheme }) => {
    document.documentElement.style.colorScheme = scheme
    const screen = await render(
        <div
            className={`bg-base-raised relative isolate flex h-[270px] w-[480px] items-center-safe justify-center
                [background-size:16px_16px] px-12 py-6 after:absolute after:inset-3 after:-z-10
                after:bg-[radial-gradient(var(--theme-default-bg-tint)_1px,transparent_1px)]
                after:[background-size:16px_16px]`}
            data-testid='card'
        >
            <Example />
        </div>
    )
    const card = screen.getByTestId('card')
    await expect.element(card).toBeVisible()

    if (import.meta.env.VRT !== '1') return
    await document.fonts.ready
    await settle()
    await expect.element(card).toMatchScreenshot(name)
})
