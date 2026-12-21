import { Card, CardBody } from '@ui-kit.ai/components'

export default function LayoutOneChild() {
    return (
        <div
            className='w-full max-w-lg'
            data-example-layout
        >
            <Card>
                <CardBody>Deploys run on every push to main.</CardBody>
            </Card>
        </div>
    )
}
