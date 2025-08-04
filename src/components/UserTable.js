
'use client';

import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchUsers, deleteUser, addUser, updateUser } from '@/store/userSlice'; // ✅ Make sure updateUser is included
import { ToastContainer, toast } from 'react-toastify';
import DeleteConfirmModal from '@/components/DeleteConfirmModal';
import EditUserModal from '@/components/EditUserModal'; // ✅ if you’re using modal
import 'react-toastify/dist/ReactToastify.css';


export default function UserTable() {
  const dispatch = useDispatch();
  const users = useSelector(state => state.users.items);  // Get users from state
  const status = useSelector(state => state.users.status);  // Get loading status from state
  const error = useSelector(state => state.users.error);
  const [userToDelete, setUserToDelete] = useState(null);  // User selected for confirmation
  const [editUser, setEditUser] = useState(null); // User selected for editing
  
   

  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  const confirmDelete = async (id) => {  // Confirm deletion of user
    try {
      await dispatch(deleteUser(id)).unwrap(); 
      setUserToDelete(null); // Close modal
      toast.success(
        <div className="flex justify-between items-center">
          <span>User deleted: {id}</span>
          <button className="ml-2 font-bold text-lg" onClick={() => toast.dismiss()}>×</button> {/* Dismiss button */}
        </div>
      );
    

    } catch (err) {
      toast.error("Failed to delete user");
    }
    
  };
if (status === 'loading') {
    return (
      <div className="flex items-center justify-center h-40 text-blue-600 text-lg font-semibold">
        Loading users...
      </div>
    );
  }

  if (status === 'failed') {
    return (
      <div className="flex items-center justify-center h-40 text-red-600 text-lg font-semibold">
        Error loading users: {error}
      </div>
    );
  }
 
const handleSaveUser = async (data) => {
  try {
    if (data.id) {
      await dispatch(updateUser(data)).unwrap();  // ✅ update existing user
      toast.success(`User updated: ${data.name}`);
    } else {
      await dispatch(addUser(data)).unwrap();     // ✅ add new user
      toast.success(`User added: ${data.name}`);
    }
    setEditUser(null); // close modal
  } catch (err) {
    toast.error("Failed to save user");
  }
};
  return (
    <div className="mt-6">
      <ToastContainer />

      <DeleteConfirmModal
        user={userToDelete}
        onConfirm={confirmDelete} // Confirm deletion
        onCancel={() => setUserToDelete(null)} // Close modal
      /> 
      
<EditUserModal
  user={editUser}
  onSave={(updatedUser) => {
    dispatch(updateUser(updatedUser)); // ← This uses the id from updatedUser
    setEditUser(null); // Close modal
    toast.success(`User updated Successfully: ${updatedUser.id}`);
  }}
  onCancel={() => setEditUser(null)}
/>

    <table className="w-full border">
      <thead>
        <tr className="bg-gray-200">
          <th className="p-2">ID</th>
          <th className="p-2">Name</th>
          <th className="p-2">Email</th>
          <th className="p-2">Actions</th>
        </tr>
      </thead>
      <tbody>
        {Array.isArray(users) && users.map((user) => (
          <tr key={user.id} className="cursor-pointer hover:bg-gray-100">
            {console.log("Fetched users:", users)}

            <td className="border p-2">{user.id}</td>
            <td className="border p-2">{user.firstName} {user.lastName}</td>
            <td className="border p-2">{user.email}</td>
            <td className="border p-2 space-x-2">
              <button
                onClick={() => setEditUser?.(user)}
                className="bg-green-500 px-2 py-1 text-white rounded"
              >
                Edit
              </button>
              <button
                onClick={() => setUserToDelete?.(user)}
                className="bg-red-500 px-2 py-1 text-white rounded"
              >
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
    </div>
  );
}
