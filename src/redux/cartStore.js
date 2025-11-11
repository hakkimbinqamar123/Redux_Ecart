import { configureStore, createSlice } from "@reduxjs/toolkit";
import productSlice from "./productSlice"
import wishlistSlice from "./WishlistSlice"
import cartSlice from "./cartSlice"

const CartStore = configureStore({
    reducer :{
        productReducer : productSlice,
        wishlistReducer : wishlistSlice,
        cartReducer : cartSlice
    }
})

export default CartStore