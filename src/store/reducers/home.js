import { createSlice } from "@reduxjs/toolkit";

const home = createSlice({
  name: "home",
  initialState: { data: null },
  reducers: {
    setData(state, action) {
      if (action.payload) {
        state.data = action.payload;
      }
    },
  },
});

export const { setData } = home.actions;
export default home.reducer;
