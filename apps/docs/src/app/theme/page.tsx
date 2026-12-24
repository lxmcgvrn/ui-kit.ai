'use client'
/* eslint-disable perfectionist/sort-objects */

import type { OptionsSchema } from '@ui-kit.ai/components'
import type { ColorPaletteInput } from '@ui-kit.ai/theme'
import type { ComponentProps } from 'react'

import { IconColorPicker } from '@tabler/icons-react'
import {
    ColorField,
    ColorSlider,
    ColorSwatch,
    DialogTrigger,
    FieldButton,
    FieldGroup,
    Heading,
    Input,
    Label,
    Link,
    Popover,
    PopoverDialog,
    Select,
    SelectButton,
} from '@ui-kit.ai/components'
import { ColorPalette, DEFAULT_COLOR_PALETTE_INPUT, PRESETS } from '@ui-kit.ai/theme'
import { useContext } from 'react'

import { ThemeContext } from '../../components/providers/theme-provider'
import { Sidebar } from '../../components/sidebar'
import { hrefs } from '../../lib/hrefs'
import { Demo } from './components/demo'

type Preset = 'coffee' | 'indigo' | 'muted' | 'shadcn'

export default function Page() {
    const [theme, setTheme] = useContext(ThemeContext)
    const colors = theme?.colors ?? DEFAULT_COLOR_PALETTE_INPUT

    const onChange = (changed: Partial<ColorPaletteInput>) => {
        const newColors = { ...colors, ...changed }
        const palette = new ColorPalette(newColors)
        setTheme({
            colors: newColors,
            css: palette.css({ overrideTwColors: false, selector: ':root' }),
        })
    }

    return (
        <div className='grid min-h-screen grid-cols-[1fr_3fr]'>
            <Sidebar>
                <section className='mb-8'>
                    <Heading
                        className='text-2xl'
                        level={1}
                    >
                        Theme editor
                    </Heading>
                    <p className='mb-2'>
                        A simple way to adapt the look & feel of @ui-kit.ai to your brand.
                    </p>
                    <p className='mb-2'>
                        To learn more, check out the{' '}
                        <Link
                            className='underline'
                            href={hrefs.docs.getting_started.theme}
                        >
                            docs
                        </Link>
                        .
                    </p>
                </section>

                <section className='mb-8'>
                    <Heading level={4}>Use a preset</Heading>
                    <ThemePresetPicker
                        setValue={onChange}
                        value={colors}
                    />
                </section>
                <section className='mb-8'>
                    <Heading level={4}>Or build your own</Heading>
                    <ThemeColorPicker
                        label='Accent'
                        setValue={(accent) => onChange({ accent })}
                        value={colors.accent}
                    />
                    <ThemeColorPicker
                        label='Error'
                        setValue={(error) => onChange({ error })}
                        value={colors.error}
                    />
                    <ThemeColorPicker
                        label='Success'
                        setValue={(success) => onChange({ success })}
                        value={colors.success}
                    />
                    <ThemeColorPicker
                        label='Warning'
                        setValue={(warning) => onChange({ warning })}
                        value={colors.warning}
                    />
                </section>
            </Sidebar>
            <main className='mx-auto w-full min-w-0 p-4'>
                <section>
                    <Demo />
                </section>
            </main>
        </div>
    )
}

function ThemeColorPicker({
    value,
    setValue: setValueHex,
    label,
}: {
    label: string
    setValue: (value: string) => void
    value?: ComponentProps<typeof ColorField>['value']
}) {
    const onChange = (v: ComponentProps<typeof ColorField>['value']) => {
        setValueHex(v != null ? v.toString('hex') : '#ffffff')
    }

    return (
        <ColorField
            className='mb-1 grid grid-cols-[1fr_2fr] items-center gap-6'
            onChange={onChange}
            value={value}
        >
            <Label>{label}</Label>
            <FieldGroup>
                <Input
                    icon={
                        <ColorSwatch
                            className='size-4'
                            color={value ?? undefined}
                        />
                    }
                />
                <DialogTrigger>
                    <FieldButton>
                        <IconColorPicker />
                    </FieldButton>
                    <Popover>
                        <PopoverDialog className='min-w-64'>
                            <ColorSlider
                                channel='hue'
                                className='mb-4'
                                colorSpace='hsl'
                                onChange={onChange}
                                value={value ?? undefined}
                            >
                                <Label>Hue</Label>
                            </ColorSlider>
                            <ColorSlider
                                channel='saturation'
                                className='mb-4'
                                colorSpace='hsl'
                                onChange={onChange}
                                value={value ?? undefined}
                            >
                                <Label>Saturation</Label>
                            </ColorSlider>
                            <ColorSlider
                                channel='lightness'
                                className='mb-4'
                                colorSpace='hsl'
                                onChange={onChange}
                                value={value ?? undefined}
                            >
                                <Label>Lightness</Label>
                            </ColorSlider>
                        </PopoverDialog>
                    </Popover>
                </DialogTrigger>
            </FieldGroup>
        </ColorField>
    )
}

const PRESET_ITEMS: OptionsSchema<'listbox', Preset, ColorPaletteInput>[] = Object.entries(
    PRESETS
).map(([id, value]) => ({
    id: id as Preset,
    textValue: id.charAt(0).toUpperCase() + id.slice(1),
    icon: (
        <ColorSwatch
            className='size-4'
            color={value.accent}
        />
    ),
    value: value as ColorPaletteInput,
}))

function ThemePresetPicker({
    value,
    setValue,
}: {
    setValue: (palette: ColorPaletteInput) => void
    value: ColorPaletteInput
}) {
    return (
        <Select
            aria-label='Theme preset'
            className='mb-1 grid grid-cols-[1fr_2fr] items-center gap-6'
            items={PRESET_ITEMS}
            onChange={(v) => {
                const selected = PRESET_ITEMS.find((preset) => preset.id === v)
                if (selected != null && selected.value != null) {
                    setValue(selected.value as ColorPaletteInput)
                }
            }}
            placeholder='Custom'
            value={
                PRESET_ITEMS.find((preset) => {
                    return (
                        preset.value != null &&
                        (preset.value as ColorPaletteInput).accent === value.accent &&
                        (preset.value as ColorPaletteInput).error === value.error &&
                        (preset.value as ColorPaletteInput).success === value.success &&
                        (preset.value as ColorPaletteInput).warning === value.warning
                    )
                })?.id ?? null
            }
        >
            <Label>Preset</Label>
            <SelectButton />
        </Select>
    )
}
