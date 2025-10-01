import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  message: "",
};
const verifyCardMessageSlice = createSlice({
  name: "message",
  initialState,
  reducers: {
    verifySetMessage(state, action) {
      state.message = action.payload;
    },
  },
});

export const { verifySetMessage } = verifyCardMessageSlice.actions;
export default verifyCardMessageSlice.reducer;
