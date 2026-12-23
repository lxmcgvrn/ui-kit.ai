import { Heading } from '@ui-kit.ai/components'

export default function HeadingDefault() {
    return (
        <div data-example-layout>
            <Heading
                className='mb-0 truncate'
                level={1}
            >
                Heading 1
            </Heading>
            <Heading
                className='mb-0 truncate'
                level={2}
            >
                Heading 2
            </Heading>
            <Heading
                className='mb-0 truncate'
                level={3}
            >
                Heading 3
            </Heading>
            <Heading
                className='mb-0 truncate'
                level={4}
            >
                Heading 4
            </Heading>
            <Heading
                className='mb-0 truncate'
                level={5}
            >
                Heading 5
            </Heading>
            <Heading
                className='mb-0 truncate'
                level={6}
            >
                Heading 6
            </Heading>
        </div>
    )
}
