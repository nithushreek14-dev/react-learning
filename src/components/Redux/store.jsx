import { configureStore } from "@reduxjs/toolkit";
import counterSlice from "./counterSlice"
import productSlice from "./productSlice";
import usersSlice from "./usersSlice"
import cartsSlice from "./cartSlice"

 export const store = configureStore({
    reducer:{
        counter : counterSlice,
        products : productSlice,
        users : usersSlice,
        cart : cartsSlice
    }
})