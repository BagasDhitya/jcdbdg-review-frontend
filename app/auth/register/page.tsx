'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { api } from '@/lib/api'

export default function page() {
    const [name, setName] = useState<string>("")
    const [email, setEmail] = useState<string>("")
    const [password, setPassword] = useState<string>("")

    const router = useRouter()

    async function handleRegister(e: any) {
        e.preventDefault()
        try {
            const response = await api.post('/users/register', {
                email: email,
                name: name,
                password: password
            })
            if (response.data) {
                alert('Successfully register')
                router.push('login')
            }
        } catch (error) {
            alert('Failed register, please try again')
            console.error('Error register : ', error)
        }
    }

    return (
        <div className='w-screen h-screen flex flex-col justify-center items-center'>
            <form
                onSubmit={handleRegister}
                className='p-5 rounded-md shadow-sm w-96'
            >
                <h2 className='text-blue-700 font-semibold'>Register</h2>
                <div className='my-3 flex flex-col space-y-2'>
                    <label className='text-blue-500'>Username</label>
                    <input
                        type="text"
                        onChange={(e) => setName(e.target.value)}
                        className='border p-3 text-slate-700 rounded-md w-full'
                    />
                </div>
                <div className='my-3 flex flex-col space-y-2'>
                    <label className='text-blue-500'>Email</label>
                    <input
                        type="email"
                        onChange={(e) => setEmail(e.target.value)}
                        className='border p-3 text-slate-700 rounded-md w-full'
                    />
                </div>
                <div className='my-3 flex flex-col space-y-2'>
                    <label className='text-blue-500'>Password</label>
                    <input
                        type="password"
                        onChange={(e) => setPassword(e.target.value)}
                        className='border p-3 text-slate-700 rounded-md w-full'
                    />
                </div>
                <div className='my-3'>
                    <button type='submit' className='p-3 w-full font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-md'>Submit</button>
                </div>
            </form>
        </div>
    )
}
