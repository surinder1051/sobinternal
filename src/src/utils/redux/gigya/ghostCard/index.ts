// src/redux/logoutSlice.js
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  ghostCard: false,
};

const ghostCardSlice = createSlice({
  name: 'ghost',
  initialState,
  reducers: {
    setGhostCard: (state, action) => {
      state.ghostCard = action.payload;
    },
  },
});

export const { setGhostCard } = ghostCardSlice.actions;

export default ghostCardSlice.reducer;
