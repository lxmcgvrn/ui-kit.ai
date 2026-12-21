import { Heading } from '@ui-kit.ai/components'

export default function HeadingDefault() {
    return (
        <div
            className='m-auto'
            data-example-layout
        >
            <Heading
                className='mb-0 truncate'
                level={1}
            >
                H1 Lorem ipsum dolor...
            </Heading>
            <Heading
                className='mb-0 truncate'
                level={2}
            >
                H2 Lorem ipsum dolor...
            </Heading>
            <Heading
                className='mb-0 truncate'
                level={3}
            >
                H3 Lorem ipsum dolor...
            </Heading>
            <Heading
                className='mb-0 truncate'
                level={4}
            >
                H4 Lorem ipsum dolor...
            </Heading>
            <Heading
                className='mb-0 truncate'
                level={5}
            >
                H5 Lorem ipsum dolor...
            </Heading>
            <Heading
                className='mb-0 truncate'
                level={6}
            >
                H6 Lorem ipsum dolor...
            </Heading>
        </div>
    )
}
