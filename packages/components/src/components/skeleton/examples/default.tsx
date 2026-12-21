import { Card, CardBody, CardHeader, Skeleton } from '@ui-kit.ai/components'

export default function SkeletonDefault() {
    return (
        <div
            className='w-full max-w-sm'
            data-example-layout
        >
            <Card>
                <CardHeader className='justify-start gap-2'>
                    <Skeleton className='size-10 rounded-full' />
                    <Skeleton className='h-6 w-24 rounded-sm' />
                </CardHeader>
                <CardBody className='flex flex-col gap-4'>
                    <Skeleton className='h-4 w-full rounded-sm' />
                    <Skeleton className='h-4 w-full rounded-sm' />
                    <Skeleton className='h-4 w-1/3 rounded-sm' />
                </CardBody>
            </Card>
        </div>
    )
}
