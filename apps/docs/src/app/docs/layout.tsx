import { SideNav } from '../../components/side-nav'

export default function Layout({
    children,
}: Readonly<{
    children: React.ReactNode
}>) {
    return (
        <div className='grid grid-cols-1 gap-8 md:grid-cols-[1fr_4fr_1fr]'>
            <SideNav />
            {children}
        </div>
    )
}
