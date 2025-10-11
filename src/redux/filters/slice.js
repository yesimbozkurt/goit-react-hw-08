import { createSlice } from "@reduxjs/toolkit";

const filtersSlice = createSlice({
    name: "filters",
    initialState: {
        type: "",
        value: "",
    },
    reducers: {
        setType: (state, action) => {
            state.type = action.payload;
        },
        setValue: (state, action) => {
            state.value = action.payload;
        },
    },
});

export default filtersSlice.reducer;