import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface FlyerDataState {
    isLoading: boolean;
    isError: boolean;
    flyerData: any[];
    displayedCount: number;
    hasMore: boolean;
    getMoreDataFromAlgolia: boolean
}

const initialState: FlyerDataState = {
    isLoading: false,
    isError: false,
    flyerData: [],
    displayedCount: 0,
    hasMore: true,
    getMoreDataFromAlgolia: false
};

export const FlyerDataSlice = createSlice({
    name: "flyerDataSlice",
    initialState,
    reducers: {
        resetFlyerData: () => initialState,
        setFlyerData: (state, action: PayloadAction<any[]>) => {
            const newItems = action.payload.filter(newItem => 
                !state.flyerData.some(existingItem => 
                    existingItem.objectID === newItem.objectID
                )
            );
            state.flyerData = [...state.flyerData, ...newItems];
            state.hasMore = state.displayedCount < state.flyerData.length;
        },
        incrementDisplayedCount: (state) => {
            state.displayedCount += state.getMoreDataFromAlgolia ? 15 : Math.min(15, (state.flyerData.length - state.displayedCount));
            state.hasMore = state.displayedCount <= state.flyerData.length;
        },
        resetDisplayedCount: (state) => {
            state.displayedCount = 0;
        },
        setLoading: (state, action: PayloadAction<boolean>) => {
            state.isLoading = action.payload;
        },
        setError: (state, action: PayloadAction<boolean>) => {
            state.isError = action.payload;
        },
        setGetMoreDataFromAlgolia: (state, action: PayloadAction<boolean>) => { // Add this new reducer
            state.getMoreDataFromAlgolia = action.payload;
        }
    },
});

export const { 
    setFlyerData, 
    resetFlyerData,
    incrementDisplayedCount,
    resetDisplayedCount,
    setLoading,
    setError,
    setGetMoreDataFromAlgolia
} = FlyerDataSlice.actions;
export const FlyerDataReducer = FlyerDataSlice.reducer;