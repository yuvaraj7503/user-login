'use client';

import { useState, useEffect } from 'react';

export default function EditUserModal({ user, onSave, onCancel }) {
  const [formData, setFormData] = useState({ name: '', email: '' });

  useEffect(() => {
    if (user) {
      setFormData({ name: user.name, email: user.email });
    }
  }, [user]);

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = () => {
    onSave({ ...user, ...formData }); // Merge changes
  };

  if (!user) return null;

  return (
    <div className="fixed inset-0 bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded shadow-lg w-[300px]">
        <h2 className="text-xl mb-4 font-semibold">Edit User</h2>
        <input
          className="border p-2 w-full mb-3"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Name"
        />
        <input
          className="border p-2 w-full mb-3"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Email"
        />
        <div className="flex justify-end gap-2">
          <button onClick={onCancel} className="px-3 py-1 bg-gray-300">Cancel</button>
          <button onClick={handleSubmit} className="px-3 py-1 bg-blue-600 text-white">Save</button>
        </div>
      </div>
    </div>
  );
}
