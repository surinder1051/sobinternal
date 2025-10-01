import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { getReadyForYouLayout } from "./actions";

// Accessing the "banner" object

const DataStructure = {
  isLoading: false,
  isError: false,
  layout: {} as any,
  itemOrder: [] as any,
  data: {} as any,
};

const GetReadyForYouSlice = createSlice({
  name: "getReadyForLayout",
  initialState: DataStructure,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(getReadyForYouLayout.pending, (state) => {
      state.isLoading = true;
      state.isError = false;
    });
    builder.addCase(
      getReadyForYouLayout.fulfilled,
      (state, action: PayloadAction<any>) => {
        const layoutData =
          action.payload[":items"]?.["root"]?.[":items"]?.["container"]?.[
            ":items"
          ]?.["container"];
        state.isLoading = false;
        state.isError = false;
        state.layout = layoutData?.[":items"];
        state.itemOrder = layoutData?.[":itemsOrder"];
        state.data = action.payload;
      }
    );
    builder.addCase(getReadyForYouLayout.rejected, (state) => {
      state.isLoading = false;
      state.isError = true;
    });
  },
});

export const getReadyForYouLayoutSlice = GetReadyForYouSlice.reducer;
