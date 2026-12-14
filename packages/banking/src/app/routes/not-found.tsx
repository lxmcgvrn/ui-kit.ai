import { EmptyState, LinkButton } from '@ui-kit.ai/components'

export function NotFoundRoute() {
    return (
        <EmptyState
            actions={[
                <LinkButton
                    href='/transactions'
                    key='home'
                    variant='secondary'
                >
                    Back to transactions
                </LinkButton>,
            ]}
            body='This page does not exist.'
            title='Page not found'
        />
    )
}
