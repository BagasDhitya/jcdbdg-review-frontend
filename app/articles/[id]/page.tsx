import { api } from "@/lib/api"
import { notFound } from "next/navigation"
import Link from "next/link"

export default async function Detail({ params }: { params: { id: string } }) {
    try {
        const { id } = await params
        const response = await api.get(`/data/articles/${id}`)
        const data = response.data

        if (!data) {
            notFound()
        }

        return (
            <div className="w-screen h-full p-5 flex items-center justify-center">
                <div className="shadow-sm p-3 w-full h-full">
                    <img src={data.image} alt={data.title} className="object-cover" />
                    <h2 className="mt-3 font-semibold text-slate-900">{data.title}</h2>
                    <p className="text-slate-700">{data.content}</p>
                </div>
            </div>
        )
    } catch (error: any) {
        if (error.response?.status === 404) {
            notFound()
        }

        return (
            <div className="w-screen h-screen flex flex-col items-center justify-center text-slate-900">
                <h2 className="font-semibold">Something went wrong</h2>
                <p className="text-sm text-slate-500">{error.message}</p>
                <Link href="/" className="mt-3 p-3 bg-slate-700 text-white rounded font-semibold">
                    Go Back Home
                </Link>
            </div>
        )
    }
}
