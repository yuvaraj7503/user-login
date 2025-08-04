'use client';

import { useDispatch, useSelector } from 'react-redux';
import { addUser, updateUser, setSelectedUser } from '@/store/userSlice';
import { useState, useEffect } from 'react';

export default function UserForm() {
  const dispatch = useDispatch();    // Initialize dispatch
  const selectedUser = useSelector(state => state.users.selectedUser);     // Get selected user from state
  const [form, setForm] = useState({ name: '', email: '' }); // Initialize form state

  useEffect(() => {
    if (selectedUser) {  // If a user is selected for editing
      setForm({ name: selectedUser.name, email: selectedUser.email }); // Populate form with selected user data
    }
  }, [selectedUser]);

  const handleSubmit = (e) => {    // Handle form submission
    e.preventDefault();
    if (selectedUser) {  // If editing an existing user
      dispatch(updateUser({ ...selectedUser, ...form }));  // Update existing user
    } else {
      dispatch(addUser({ ...form }));  // Add new user
    }
    setForm({ name: '', email: '' });  // Reset form after submission
    dispatch(setSelectedUser(null));  // Clear selected user
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 p-4 border">
      <input
        value={form.name}
        onChange={e => setForm({ ...form, name: e.target.value })}
        placeholder="Name"
        className="border p-2 w-full"
      />
      <input
        value={form.email}
        onChange={e => setForm({ ...form, email: e.target.value })}
        placeholder="Email"
        className="border p-2 w-full"
      />
      <button className="bg-blue-500 text-white px-4 py-2 rounded">
        {selectedUser ? 'Update' : 'Add'} User
      </button>
    </form>
  );
}
