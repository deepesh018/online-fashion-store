import { configureStore } from '@reduxjs/toolkit';
import productReducer from '../features/products/productSlice.js';
import userReducer from '../features/users/userSlice.js';
import cartReducer from '../features/cart/cartSlice.js';

const store = configureStore({
  reducer: {
    products: productReducer,
    users: userReducer,
    cart: cartReducer,
  },
});

export default store;