import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";



export const fetchUsers = createAsyncThunk ("users", async() =>{
    const response = await axios.get("https://fakestoreapi.com/users");
    return response
})
const usersSlice = createSlice({
    name:"users",
    initialState:{
        loading :false,
        users:[],
        error:null

    },
    reducers:{},
    extraReducers: (builder) => {
        builder.addCase(fetchUsers.pending, (state, action)=>{
        state.loading=true;
    })
      builder.addCase(fetchUsers.fulfilled, (state, action)=>{
        state.loading=false;
        state.users=action.payload;
    })
      builder.addCase(fetchUsers.rejected, (state, action)=>{
        state.loading=false;
        state.error=action.error
    })
    }
})
export default usersSlice.reducer;