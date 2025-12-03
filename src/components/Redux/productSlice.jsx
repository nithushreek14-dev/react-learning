import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import reducer from "./counterSlice";
import axios from "axios";


export const fetchProducts = createAsyncThunk('products', async () => {
const response = await axios.get("https://fakestoreapi.com/products");
return response;
})



const productSlice = createSlice({
    name: "products",
    initialState: {
        product: [],
        status: false,
        error: null
    },
    reducers: {},
    extraReducers: (builder) => {
        builder.addCase(fetchProducts.pending, (state) => {
            console.log("fetch products...");
            state.status = true;
        })
        builder.addCase(fetchProducts.fulfilled, (state,action)=>{
            console.log("products fetched successfully");
            state.status= false;
            state.products = action.payload
        })
        builder.addCase(fetchProducts.rejected,(state,action) => {
            console.log("failed to fetch products");
            state.status=false;
            state.error=action.error
        })
    }

})
export default productSlice.reducer;