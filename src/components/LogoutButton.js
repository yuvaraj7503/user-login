'use client';

import { useRouter } from 'next/navigation';

export default function LogoutButton() {
  const router = useRouter();

  const handleLogout = async () => {
    // Call logout API
    await fetch('/api/logout', { method: 'POST' });

    // Remove token from localStorage (if stored)
    localStorage.removeItem('token');

    // Redirect to login
    router.push('/login');
  };

  return (
    <button
      onClick={handleLogout}
      className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
    >
      Logout
    </button>
  );
}
