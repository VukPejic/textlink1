"use client"

import axios from 'axios';
import { useRouter } from 'next/navigation';
import { useState } from 'react'

const LoginPage = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const router = useRouter();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post('/api/login', { email, password });
            if (response.data.message === 'success') {
                localStorage.setItem('token', response.data.token); 
                localStorage.setItem('user', JSON.stringify(response.data.user));
                router.push(response.data.redirectTo);
            }
        } catch (error) {
            console.error('Login failed', error);
        }
    };
    

  return (
    <div className='flex justify-center items-center h-screen bg-gradient-to-r from-black via-red-900 to-red-600'>
        <form 
            onSubmit={handleSubmit}
            className='bg-black p-8 rounded shadow-md w-96'
        >
            <h1 className='text-white text-2xl font-bold mb-6'>Login Form</h1>
            <div className='mb-4'>
                <label className='block text-gray-200'>Email</label>
                <input 
                    type='email' 
                    placeholder='Enter your email'
                    onChange={(e) => setEmail(e.target.value)}
                    className='w-full px-3 py-2 border rounded'
                    required
                />
            </div>
            <div className='mb-4'>
                <label className='block text-gray-200'>Password</label>
                <input 
                    type='password' 
                    placeholder='********'
                    onChange={(e) => setPassword(e.target.value)}
                    className='w-full px-3 py-2 border-white rounded'
                    required
                />
            </div>

            <button 
                type='submit'
                className='w-full bg-red-900 text-gray-300 py-2 rounded hover:bg-red-600 hover:text-gray-100 transition'
            >
                Login
            </button>
            <p className='mt-5 text-gray-300' >If you don't have an account, please Register <span onClick={() => {router.back()}} className='text-red-400 hover:cursor-pointer'>here</span></p>
        </form>
    </div>
  )
}

export default LoginPage