"use client"

import axios from 'axios';
import { useRouter } from 'next/navigation';
import { useState } from 'react'

const Registration = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [phone, setPhone] = useState('');
    const router = useRouter();

    const handleSubmit = async (e) => {
        e.preventDefault();
        const response = await axios.post('/api/register', {name, email, password, phone});
        router.push('/login');
    }

  return (
    <div className='flex justify-center items-center h-screen bg-gradient-to-r from-green-400 to-blue-500 backdrop-blur-sm'>
        <form 
            onSubmit={handleSubmit}
            className='bg-white backdrop-blur-sm p-8 rounded shadow-md w-96'
        >
            <h1 className='text-black text-2xl font-bold mb-6'>Registration Form</h1>
            <div className='mb-4'>
                <label className='block text-gray-700'>Name</label>
                <input 
                    type='text' 
                    placeholder='Enter your name'
                    onChange={(e) => setName(e.target.value)}
                    className='w-full px-3 py-2 border rounded'
                    required
                />
            </div>
            <div className='mb-4'>
                <label className='block text-gray-700'>Email</label>
                <input 
                    type='email' 
                    placeholder='Enter your email'
                    onChange={(e) => setEmail(e.target.value)}
                    className='w-full px-3 py-2 border rounded'
                    required
                />
            </div>
            <div className='mb-4'>
                <label className='block text-gray-700'>Password</label>
                <input 
                    type='password' 
                    placeholder='********'
                    onChange={(e) => setPassword(e.target.value)}
                    className='w-full px-3 py-2 border rounded'
                    required
                />
            </div>
            <div className='mb-4'>
                <label className='block text-gray-700'>Phone Number</label>
                <input 
                    type='text' 
                    placeholder='e.g. +381601234567' 
                    onChange={(e) => setPhone(e.target.value)}
                    className='w-full px-3 py-2 border rounded'
                    required
                />
            </div>

            <button 
                type='submit'
                className='w-full bg-blue-400 text-white py-2 rounded hover:bg-green-400 transition'
            >
                Register
            </button>
            <p className='mt-5'>If you're already Registered, please <span onClick={() => {router.push('/login')}} className='text-blue-500 hover:cursor-pointer'>Login</span></p>
        </form>
    </div>
  )
}

export default Registration