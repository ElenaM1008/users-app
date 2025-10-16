import { createSlice } from '@reduxjs/toolkit';

const storedUsers = JSON.parse(localStorage.getItem('users')) || [];
const initialState = {
  list: storedUsers,
};

const saveToStorage = (state) => {
  localStorage.setItem('users', JSON.stringify(state.list));
};

const usersSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    addUser: (state, action) => {
      const newUser = {
        id: Date.now().toString(),
        ...action.payload,
      };
      state.list.push(newUser);
      saveToStorage(state);
    },
    updateUser: (state, action) => {
      const { id, ...rest } = action.payload;
      const index = state.list.findIndex(user => user.id === id);
      if (index !== -1) {
        state.list[index] = { ...state.list[index], ...rest };
        saveToStorage(state);
      }
    },
    deleteUser: (state, action) => {
      state.list = state.list.filter(user => user.id !== action.payload);
      saveToStorage(state);
    },
  },
});

export const { addUser, updateUser, deleteUser } = usersSlice.actions;
export default usersSlice.reducer;