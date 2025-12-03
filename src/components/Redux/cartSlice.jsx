import { createSlice } from "@reduxjs/toolkit";


const cartSlice = createSlice({
    name: "cart",
    initialState: {
        cart : []
    },
    reducers: {
        addtoCart : (state, action) => {
            state.cart.push(action.payload);
        },
        removeFromCart : (state, action) => {
            const id = action.payload;
state.cart= state.cart.filter((item)=> item.id !==id);       }

    }
})
export const {addtoCart,removeFromCart} = cartSlice.actions;
export default cartSlice.reducer;