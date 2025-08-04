'use client';

import { useDispatch, useSelector } from 'react-redux';
import { fetchUsers, deleteUser } from '@/store/userSlice';
import { useEffect } from 'react';
import { showDeleteToast } from '@/components/ShowToast';
import LoginPage from '../Login Page/page';

export default function UserList() {
  const dispatch = useDispatch();
  const users = useSelector((state) => state.users.items);

  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  const handleDelete = async (id) => {
    try {
      await dispatch(deleteUser(id)).unwrap();
      showDeleteToast(id); // Show toast after deletion
    } catch (error) {
      toast.error("Error deleting user");
    }
  };

  return (
    <div className="p-6">
      <LoginPage />
      <h1 className="text-2xl font-bold mb-4">User List</h1>
      {users.map((user) => (
        <div key={user.id} className="flex justify-between bg-gray-100 p-3 rounded mb-2">
          <span>{user.name}</span>
          <button
            onClick={() => handleDelete(user.id)}
            className="bg-red-500 text-white px-3 py-1 rounded"
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}
