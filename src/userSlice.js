import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  list: [
    { id: 1, name: "Ivan", email: "ivan@example.com" },
    { id: 2, name: "Maria", email: "maria@example.com" },
    { id: 3, name: "Alex", email: "alex@example.com" },
  ],
};

const userSlice = createSlice({
  name: "users",
  initialState,
  reducers: {},
});

export default userSlice.reducer;
