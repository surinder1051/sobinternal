import { createSlice } from "@reduxjs/toolkit";
import {
  GridItems,
} from "@/utils/types/aem";
import { getScenePlusData } from "./actions";
 
const initialState = {
  isLoading: false,
  isError: false,
  GridItems: {} as any,
  itemOrder: [] as any,
};
 
const GetScenePlusDataSlice = createSlice({
  name: "ScenePlusDataSlice",
  initialState,
  reducers: {
    setShoopingDetailAemData: (state, action) => {
      state.itemOrder =
      action.payload[":items"]["root"][":items"]["container"][":items"][
        "container"
      ][":itemsOrder"];
    state.GridItems =  
      action.payload[":items"]["root"][":items"]["container"][":items"][
        "container"
      ][":items"]["columncontrol"][":items"];
    }
  },
  extraReducers: (builder) => {
    builder.addCase(getScenePlusData.pending, (state) => {
      state.isLoading = true;
      state.isError = false;
    });
    builder.addCase(getScenePlusData.fulfilled, (state, action: any) => {
      state.isLoading = false;
      state.isError = false;
      state.itemOrder =
        action.payload[":items"]["root"][":items"]["container"][":items"][
          "container"
        ][":itemsOrder"];
      state.GridItems =  
        action.payload[":items"]["root"][":items"]["container"][":items"][
          "container"
        ][":items"]["columncontrol"][":items"];
    });
    builder.addCase(getScenePlusData.rejected, (state) => {
      state.isLoading = false;
      state.isError = true;
    });
  },
});
 

export const {
  setShoopingDetailAemData
} = GetScenePlusDataSlice.actions;

export const getScenePlusDataSlice = GetScenePlusDataSlice.reducer;