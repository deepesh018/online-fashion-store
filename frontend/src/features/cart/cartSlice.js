import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  cartItems: localStorage.getItem('cartItems') ? JSON.parse(localStorage.getItem('cartItems')) : [],
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addItem: (state, action) => {
      // Add product or update qty if exists
      const item = action.payload;
      const existItem = state.cartItems.find(i => i.productId === item.productId && i.size === item.size && i.color === item.color);

      if(existItem){
        existItem.qty += item.qty;
      } else {
        state.cartItems.push(item);
      }
      localStorage.setItem('cartItems', JSON.stringify(state.cartItems));
    },
    removeItem: (state, action) => {
      // Payload: productId + size + color id
      const { productId, size, color } = action.payload;
      state.cartItems = state.cartItems.filter(
        i => !(i.productId === productId && i.size === size && i.color === color)
      );
      localStorage.setItem('cartItems', JSON.stringify(state.cartItems));
    },
    updateQty: (state, action) => {
      const {productId, size, color, qty } = action.payload;
      const item = state.cartItems.find(i => (i.productId === productId && i.size === size && i.color === color));
      if(item){
        item.qty = qty;
      }
      localStorage.setItem('cartItems', JSON.stringify(state.cartItems));
    },
    clearCart: (state) => {
      state.cartItems = [];
      localStorage.removeItem('cartItems');
    }
  }
});

export const { addItem, removeItem, updateQty, clearCart } = cartSlice.actions;
export default cartSlice.reducer;