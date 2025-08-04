'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [msg, setMsg] = useState('');
    const router = useRouter();

    const handleLogin = async (e) => {
        e.preventDefault();

        const res = await fetch('/api/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password }),
        });

        const data = await res.json(); 

        if (res.ok) {
            localStorage.setItem('token', data.token);
            setMsg('✅ Login successful!');
            router.push('/');   // Redirect to home page after successful login
        } else {
            setMsg(data.message || 'Login failed');
        }
    };

    return (
        <form onSubmit={handleLogin} className="max-w-sm mx-auto mt-20 bg-gray-100 p-4 rounded shadow">
            <h2 className="text-xl mb-4 text-center font-semibold">Login</h2>
            {msg && <p className="text-red-500 text-center mb-2">{msg}</p>}
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required
                className="w-full border p-2 mb-2 rounded" placeholder="Email" />
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required
                className="w-full border p-2 mb-4 rounded" placeholder="Password" />
            <button className="bg-blue-600 text-white w-full py-2 rounded">Login</button>
        </form>
    );
}
