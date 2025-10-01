// src/redux/logoutSlice.js
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  logoutUser: false,
};

const logoutSlice = createSlice({
  name: 'logout',
  initialState,
  reducers: {
    setLogoutUser: (state, action) => {
      state.logoutUser = action.payload;
    },
  },
});

export const { setLogoutUser } = logoutSlice.actions;

export default logoutSlice.reducer;
