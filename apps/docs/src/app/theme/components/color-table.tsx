'use client'

import { IconCircleOff } from '@tabler/icons-react'
import {
    Cell,
    CodeInline,
    Column,
    Row,
    Table,
    TableBody,
    TableHeader,
    Tooltip,
    TooltipTrigger,
} from '@ui-kit.ai/components'
import { Color } from '@ui-kit.ai/theme'
import { Button as RACButton } from 'react-aria-components'
import { twMerge } from 'tailwind-variants'

const INTENTS = [null, 'info', 'success', 'warning', 'error'] as const
type Intent = (typeof INTENTS)[number]

export function ColorTableBg() {
    return (
        <Table
            aria-label='Background colors'
            className='my-8'
            isCompact
        >
            <ColorTableHeader />
            <TableBody>{Object.values(Color).map((color) => RowBg(color as Color))}</TableBody>
        </Table>
    )
}
export function ColorTableBorder() {
    return (
        <Table
            aria-label='Border colors'
            className='my-8'
            isCompact
        >
            <ColorTableHeader />
            <TableBody>
                {[
                    Color.BORDER_LO_CONTRAST,
                    Color.BORDER_MD_CONTRAST,
                    Color.BORDER_HI_CONTRAST,
                ].map((color) => RowRenderBorder(color))}
            </TableBody>
        </Table>
    )
}
export function ColorTableOutline() {
    return (
        <Table
            aria-label='Outline colors'
            className='my-8'
            isCompact
        >
            <ColorTableHeader />
            <TableBody>
                {Object.values(Color).map((color) => RowRenderOutline(color as Color))}
            </TableBody>
        </Table>
    )
}
export function ColorTableText() {
    return (
        <Table
            aria-label='Text colors'
            className='my-8'
            isCompact
        >
            <ColorTableHeader />
            <TableBody>
                {Object.values(Color).map((color) => RowRenderText(color as Color))}
            </TableBody>
        </Table>
    )
}

function CellBorder({
    className,
    colorName,
    intent,
}: {
    className?: string
    colorName: string
    intent: Intent
}) {
    return (
        <Cell
            className={twMerge(intent, 'w-15 border-0 py-1 pr-0 pl-2')}
            data-no-markdown
        >
            <TooltipTrigger>
                <RACButton
                    className={twMerge(
                        'border-lo-contrast focus-ring mx-auto flex size-10 items-center justify-center rounded-sm border sm:size-13',
                        className
                    )}
                >
                    <IconCircleOff className='stroke-current *:stroke-1' />
                </RACButton>
                <Tooltip>
                    <p>
                        <strong className='text-(--theme-default-bg-base)'>Utility class</strong>:{' '}
                        {colorName} <br />
                        <strong className='text-(--theme-default-bg-base)'>Intent</strong>:{' '}
                        <span className='capitalize'>{intent ?? 'default'}</span> <br />
                    </p>
                </Tooltip>
            </TooltipTrigger>
        </Cell>
    )
}

function CellColor({
    className,
    colorName,
    intent,
}: {
    className?: string
    colorName: string
    intent?: Intent
}) {
    return (
        <Cell
            className={twMerge(intent, 'w-15 border-0 py-1 pr-0 pl-2')}
            data-no-markdown
        >
            <TooltipTrigger>
                <RACButton
                    className={twMerge(
                        'focus-ring mx-auto flex size-10 items-center justify-center rounded-sm sm:size-13',
                        className
                    )}
                >
                    Aa
                </RACButton>
                <Tooltip>
                    <p>
                        <strong className='text-(--theme-default-bg-base)'>Utility class</strong>:{' '}
                        {colorName} <br />
                        <strong className='text-(--theme-default-bg-base)'>Intent</strong>:{' '}
                        <span className='capitalize'>{intent ?? 'default'}</span> <br />
                    </p>
                </Tooltip>
            </TooltipTrigger>
        </Cell>
    )
}

function ColorTableHeader() {
    return (
        <TableHeader className='**:border-b-0'>
            <Column
                className='text-xs'
                isRowHeader
            >
                Utility class
            </Column>
            <Column className='pl-0 text-xs'>CSS variable</Column>
            {INTENTS.map((intent) => (
                <Column
                    alignment='center'
                    className='pr-0 pl-2 text-xs capitalize'
                    data-no-markdown
                    key={intent}
                >
                    {intent ?? 'default'}
                </Column>
            ))}
        </TableHeader>
    )
}

function RowBg(color: Color) {
    switch (color) {
        case Color.BG_BASE:
            return (
                <RowColor
                    className='bg-base text-hi-contrast'
                    color={color}
                />
            )
        case Color.BG_BASE_RAISED:
            return (
                <RowColor
                    className='bg-base-raised text-hi-contrast'
                    color={color}
                />
            )
        case Color.BG_PRIMARY:
            return (
                <RowColor
                    className='bg-primary text-accent'
                    color={color}
                />
            )
        case Color.BG_PRIMARY_HOVER:
            return (
                <RowColor
                    className='bg-primary-hover text-accent'
                    color={color}
                />
            )
        case Color.BG_TINT_HI_CONTRAST:
            return (
                <RowColor
                    className='bg-tint-hi-contrast text-hi-contrast'
                    color={color}
                />
            )
        case Color.BG_TINT_LO_CONTRAST:
            return (
                <RowColor
                    className='bg-tint-lo-contrast text-hi-contrast'
                    color={color}
                />
            )
        case Color.BORDER_HI_CONTRAST:
        case Color.BORDER_LO_CONTRAST:
        case Color.BORDER_MD_CONTRAST:
        case Color.OUTLINE_FOCUS:
        case Color.TEXT_ACCENT:
        case Color.TEXT_HI_CONTRAST:
        case Color.TEXT_LO_CONTRAST:
        case Color.TEXT_PLACEHOLDER:
            return null
        default:
            color satisfies never
    }
}
function RowBorder({ className, color }: { className: string; color: Color }) {
    return (
        <Row>
            <Cell className='border-0 text-xs font-medium'>
                <CodeInline>{color}</CodeInline>
            </Cell>
            <Cell className='border-0 pl-0 text-xs font-medium'>
                <CodeInline>{`--theme-default-${color}`}</CodeInline>
            </Cell>
            {INTENTS.map((intent) => (
                <CellBorder
                    className={className}
                    colorName={color}
                    intent={intent}
                    key={color}
                />
            ))}
        </Row>
    )
}

function RowColor({ className, color }: { className: string; color: Color }) {
    return (
        <Row>
            <Cell className='border-0 text-xs font-medium'>
                <CodeInline>{color}</CodeInline>
            </Cell>
            <Cell className='border-0 pl-0 text-xs font-medium'>
                <CodeInline>{`--theme-default-${color}`}</CodeInline>
            </Cell>
            {INTENTS.map((intent) => (
                <CellColor
                    className={className}
                    colorName={color}
                    intent={intent}
                    key={color}
                />
            ))}
        </Row>
    )
}

function RowRenderBorder(color: Color) {
    switch (color) {
        case Color.BG_BASE:
        case Color.BG_BASE_RAISED:
        case Color.BG_PRIMARY:
        case Color.BG_PRIMARY_HOVER:
        case Color.BG_TINT_HI_CONTRAST:
        case Color.BG_TINT_LO_CONTRAST:
        case Color.OUTLINE_FOCUS:
        case Color.TEXT_ACCENT:
        case Color.TEXT_HI_CONTRAST:
        case Color.TEXT_LO_CONTRAST:
        case Color.TEXT_PLACEHOLDER:
            return null
        case Color.BORDER_HI_CONTRAST:
            return (
                <RowBorder
                    className='border-hi-contrast text-(--theme-default-border-hi-contrast)'
                    color={color}
                />
            )
        case Color.BORDER_LO_CONTRAST:
            return (
                <RowBorder
                    className='border-lo-contrast text-(--theme-default-border-lo-contrast)'
                    color={color}
                />
            )
        case Color.BORDER_MD_CONTRAST:
            return (
                <RowBorder
                    className='border-md-contrast text-(--theme-default-border-md-contrast)'
                    color={color}
                />
            )

        default:
            color satisfies never
    }
}

function RowRenderOutline(color: Color) {
    switch (color) {
        case Color.BG_BASE:
        case Color.BG_BASE_RAISED:
        case Color.BG_PRIMARY:
        case Color.BG_PRIMARY_HOVER:
        case Color.BG_TINT_HI_CONTRAST:
        case Color.BG_TINT_LO_CONTRAST:
        case Color.BORDER_HI_CONTRAST:
        case Color.BORDER_LO_CONTRAST:
        case Color.BORDER_MD_CONTRAST:
        case Color.TEXT_ACCENT:
        case Color.TEXT_HI_CONTRAST:
        case Color.TEXT_LO_CONTRAST:
        case Color.TEXT_PLACEHOLDER:
            return null
        case Color.OUTLINE_FOCUS:
            return (
                <RowBorder
                    className='outline-focus text-(--theme-default-outline-focus) outline-2 -outline-offset-2'
                    color={color}
                />
            )
        default:
            color satisfies never
    }
}

function RowRenderText(color: Color) {
    switch (color) {
        case Color.BG_BASE:
        case Color.BG_BASE_RAISED:
        case Color.BG_PRIMARY:
        case Color.BG_PRIMARY_HOVER:
        case Color.BG_TINT_HI_CONTRAST:
        case Color.BG_TINT_LO_CONTRAST:
        case Color.BORDER_HI_CONTRAST:
        case Color.BORDER_LO_CONTRAST:
        case Color.BORDER_MD_CONTRAST:
        case Color.OUTLINE_FOCUS:
            return null
        case Color.TEXT_ACCENT:
            return (
                <RowColor
                    className='border-lo-contrast bg-primary text-accent border'
                    color={color}
                />
            )
        case Color.TEXT_HI_CONTRAST:
            return (
                <RowColor
                    className='border-lo-contrast text-hi-contrast border'
                    color={color}
                />
            )
        case Color.TEXT_LO_CONTRAST:
            return (
                <RowColor
                    className='border-lo-contrast text-lo-contrast border'
                    color={color}
                />
            )
        case Color.TEXT_PLACEHOLDER:
            return (
                <RowColor
                    className='border-lo-contrast text-placeholder border'
                    color={color}
                />
            )
        default:
            color satisfies never
    }
}
