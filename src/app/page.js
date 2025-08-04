// app/page.js or app/page.tsx

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import UserForm from '@/components/UserForm';
import UserTable from '@/components/UserTable';
import LogoutButton from '@/components/LogoutButton';

export default function HomePage() {
  const cookieStore = cookies();
  const token = cookieStore.get('token');

  // If no token, redirect to login page
  if (!token) {
    redirect('/login');
  }

  return (
    <div className="max-w-5xl mx-auto p-4">
          <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">User List</h1>
        <LogoutButton />
      </div>
     
      <UserForm />
   
      <UserTable />
    </div>
  );
}
