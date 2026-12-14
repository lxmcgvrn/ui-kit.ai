import { render, screen } from '@testing-library/react'
import { expect, it } from 'vitest'

import { AnimatedText } from '../animated-text'

it('shows the latest text', () => {
    const { container, rerender } = render(<AnimatedText>Pending</AnimatedText>)

    rerender(<AnimatedText>Pending, Failed</AnimatedText>)
    rerender(<AnimatedText>Failed</AnimatedText>)

    expect(container).toHaveTextContent('Failed')
})

it('keeps the shared start in place when text is appended', () => {
    const { container, rerender } = render(<AnimatedText>Pending</AnimatedText>)
    const shared = screen.getByText('Pending')

    rerender(<AnimatedText>Pending, Completed</AnimatedText>)

    expect(container).toHaveTextContent('Pending, Completed')
    expect(shared).toBeInTheDocument()
    expect(shared).toHaveTextContent(/^Pending$/)
})

it('marks only the changed tail as entering', () => {
    const { rerender } = render(<AnimatedText>Pending</AnimatedText>)

    rerender(<AnimatedText>Pending, Completed</AnimatedText>)

    expect(screen.getByText('Pending')).not.toHaveAttribute('data-entering')
    expect(screen.getByText(', Completed')).toHaveAttribute('data-entering')
})

it('keeps an emoji whole when only its second half changes', () => {
    const { rerender } = render(<AnimatedText>Mood 😀</AnimatedText>)

    rerender(<AnimatedText>Mood 😃</AnimatedText>)

    expect(screen.getByText('Mood')).not.toHaveAttribute('data-entering')
    expect(screen.getByText('😃')).toHaveAttribute('data-entering')
})
