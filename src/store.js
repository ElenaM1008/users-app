import { configureStore } from '@reduxjs/toolkit';
import usersReducer from '../src/slices/usersSlice';

const store = configureStore({
  reducer: {
    users: usersReducer,
  },
});

export default store;