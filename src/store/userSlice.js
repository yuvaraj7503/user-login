import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

const API_URL = 'https://dummyjson.com/users';

export const fetchUsers = createAsyncThunk('users/fetch', async () => {
  const res = await fetch(API_URL);
  const data = await res.json();
  return data.users; // ✅ Return only the array
});




export const addUser = createAsyncThunk('users/add', async (user) => {  // Add new user
  const res = await fetch(API_URL, {   // Make API call to add user
    method: 'POST',
    body: JSON.stringify(user), //
    headers: { 'Content-Type': 'application/json' },
  });
  return res.json();
});

export const updateUser = createAsyncThunk('users/update', async (user) => {  // Update existing user
  const res = await fetch(`${API_URL}/${user.id}`, {  // Make API call to update user
    method: 'PUT', //
    body: JSON.stringify(user), 
    headers: { 'Content-Type': 'application/json' }, 
  });
  return res.json();
});

export const deleteUser = createAsyncThunk('users/delete', async (id) => {  // Delete user by ID
  await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
    return id;
});
const userSlice = createSlice({
  name: 'users',
  initialState: {
    items: [],
    status: 'idle', // 'idle' | 'loading' | 'succeeded' | 'failed'
    error: null,
    selectedUser: null,
  },
  reducers: {
    setSelectedUser: (state, action) => {
      state.selectedUser = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      })
      .addCase(addUser.fulfilled, (state, action) => {
        state.items.push(action.payload);
      })
      .addCase(updateUser.fulfilled, (state, action) => { 
        const idx = state.items.findIndex(u => u.id === action.payload.id);
        state.items[idx] = action.payload;
      })
      .addCase(deleteUser.fulfilled, (state, action) => {
        state.items = state.items.filter(u => u.id !== action.payload);
      });
  },
});


export const { setSelectedUser } = userSlice.actions;
export default userSlice.reducer;
