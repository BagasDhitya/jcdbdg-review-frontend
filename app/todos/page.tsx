import axios from "axios"

interface Todos {
    userId: number,
    id: number,
    title: string,
    completed: boolean
}

export default async function page() {

    const response = await axios.get('https://jsonplaceholder.typicode.com/todos')
    const data: Todos[] | undefined = response.data

    return (
        <div className="w-screen h-full flex justify-center items-center p-5">
            <div className="grid grid-cols-3 gap-3">
                {data ? data.map((item: Todos) => (
                    <div key={item.userId} className="border p-3 text-slate-700">
                        <h2>{item.title}</h2>
                        <p className="mt-3">{item.completed}</p>
                    </div>
                )) : <p className="text-red-700">No todos found</p>}
            </div>
        </div>
    )
}
