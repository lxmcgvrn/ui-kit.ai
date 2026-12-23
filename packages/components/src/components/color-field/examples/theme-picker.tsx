'use client'

import type { ComponentProps } from 'react'

import { IconColorPicker } from '@tabler/icons-react'
import {
    ColorField,
    ColorSlider,
    ColorSwatch,
    DialogTrigger,
    FieldButton,
    FieldGroup,
    Input,
    Label,
    Popover,
    PopoverDialog,
} from '@ui-kit.ai/components'
import { useState } from 'react'

const CHANNELS = ['hue', 'saturation', 'lightness'] as const

export default function ColorFieldThemePicker() {
    const [value, setValue] = useState('#5000ff')

    const onChange = (v: ComponentProps<typeof ColorField>['value']) => {
        setValue(v != null ? v.toString('hex') : '#ffffff')
    }

    return (
        <div
            className='w-full max-w-sm'
            data-example-layout
        >
            <ColorField
                className='mb-2'
                onChange={onChange}
                value={value}
            >
                <Label>Accent color</Label>
                <FieldGroup>
                    <Input
                        icon={
                            <ColorSwatch
                                className='size-5'
                                color={value}
                            />
                        }
                    />
                    <DialogTrigger>
                        <FieldButton aria-label='Pick a color'>
                            <IconColorPicker />
                        </FieldButton>
                        <Popover>
                            <PopoverDialog className='min-w-64'>
                                {CHANNELS.map((channel) => (
                                    <ColorSlider
                                        channel={channel}
                                        className='mb-4'
                                        colorSpace='hsl'
                                        key={channel}
                                        onChange={onChange}
                                        value={value}
                                    >
                                        <Label className='capitalize'>{channel}</Label>
                                    </ColorSlider>
                                ))}
                            </PopoverDialog>
                        </Popover>
                    </DialogTrigger>
                </FieldGroup>
            </ColorField>
        </div>
    )
}
