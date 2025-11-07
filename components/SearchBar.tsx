'use client'
import { useState } from "react"

interface SearchBarProps {
    onSearch: (query: string) => void
}

export default function SearchBar({ onSearch }: SearchBarProps) {
    const [value, setValue] = useState<string>("")

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault()
        onSearch(value)
    }

    return (
        <form onSubmit={handleSubmit} className="flex justify-center my-6">
            <input
                type="text"
                placeholder="Search articles ..."
                className="border border-gray-300 px-4 py-2 w-1/2 rounded-l-lg focus:outline-none"
                onChange={(e) => setValue(e.target.value)}
            />
            <button
                type="submit"
                className="bg-gray-300 text-white px-4 py-2 rounded-r-lg hover:bg-gray-800"
            >
                Search
            </button>
        </form>
    )
}
