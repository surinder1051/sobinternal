import { createSlice, PayloadAction } from "@reduxjs/toolkit";


const initialState = {
    dataLayerList:""
};

const dataLayerSlice = createSlice({
  name: "faqDataSlice",
  initialState,
  reducers: {
    setDataLayerSlice: (state, action: PayloadAction<any>) => {
       state.dataLayerList= action.payload
      },
  },

});

export const { setDataLayerSlice } = dataLayerSlice.actions;

export const dataLayerSlices = dataLayerSlice.reducer;
