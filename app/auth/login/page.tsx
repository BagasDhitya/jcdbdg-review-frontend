'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { api } from '@/lib/api'

interface LoginPayload {
    username: string
    token: string
    role: string
}

export default function page() {
    const [email, setEmail] = useState<string>("")
    const [password, setPassword] = useState<string>("")

    const router = useRouter()

    async function handleLogin(e: any) {
        e.preventDefault()
        try {
            const response = await api.post('/users/login', {
                login: email,
                password: password
            })
            if (response.data) {
                const data: LoginPayload = {
                    username: response?.data?.name,
                    token: response?.data['user-token'],
                    role: response?.data?.role
                }
                localStorage.setItem('user', JSON.stringify(data))
                alert('Successfully login')
                router.push('/admin/dashboard')
            }
        } catch (error) {
            alert('Failed login, please try again')
            console.error('Error login : ', error)
        }
    }

    return (
        <div className='w-screen h-screen flex flex-col justify-center items-center'>
            <form
                onSubmit={handleLogin}
                className='p-5 rounded-md shadow-sm w-96'
            >
                <h2 className='text-blue-700 font-semibold'>Login</h2>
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
