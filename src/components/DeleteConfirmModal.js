'use client';

export default function DeleteConfirmModal({ user, onConfirm, onCancel }) {
  if (!user) return null;

  return (
    <div className="fixed inset-0 bg-opacity-40 flex justify-center items-center z-50">
      <div className="bg-white rounded shadow p-6 w-80">
        
        <h2 className="text-lg font-semibold mb-4">Confirm Delete</h2>
        <p className="mb-4">Are you sure you want to delete <strong>{user.name}</strong>?</p>
        <div className="flex justify-end space-x-2">
          <button onClick={onCancel} className="px-4 py-1 bg-gray-300 rounded">Cancel</button>
          <button onClick={() => onConfirm(user.id)} className="px-4 py-1 bg-red-500 text-white rounded">OK</button>
          
        </div>
      </div>
    </div>
  );
}
