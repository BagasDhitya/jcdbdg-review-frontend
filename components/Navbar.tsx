'use client'
import Link from "next/link"

export default function Navbar() {
    return (
        <nav className="flex items-center justify-between p-4 bg-gray-900 text-white">
            <h1 className="text-xl font-semibold">Sembakoo Blog</h1>
            <div className="flex gap-4">
                <Link href={'/'}>Blog</Link>
                <Link href={'/create-article'}>Create Article</Link>
                <Link href={'/profile'}>Profile</Link>
                <Link href={'/admin/dashboard'}>Dashboard</Link>
            </div>
        </nav>
    )
}
