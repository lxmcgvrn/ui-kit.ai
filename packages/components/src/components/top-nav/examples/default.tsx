import { Button, Link, TopNav } from '@ui-kit.ai/components'
import { LucideSearch } from 'lucide-react'

export default function TopNavDefault() {
    return (
        <TopNav className='w-full'>
            <div className='flex items-center gap-4'>
                <Link href='#'>Home</Link>
                <Link href='#'>Orders</Link>
                <Link href='#'>Customers</Link>
            </div>
            <Button
                aria-label='Search'
                isIcon
                variant='tertiary'
            >
                <LucideSearch />
            </Button>
        </TopNav>
    )
}
