import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  guest: JSON.parse(localStorage.getItem('guest')) || {
    cart: [], 
    name: null,
    email: null,
    shippingAddress: null
  },
}

const GuestSlice = createSlice({
  name:"guest",
  initialState,
  reducers: { 
    guestAddToCart:(state, action) => {
      let newProduct = action.payload;
      newProduct._id = Date.now();
      state.guest.cart.unshift(newProduct);
      localStorage.setItem("guest", JSON.stringify(state.guest));
    },
    guestDeleteFromCart:(state, action) => {
      const productId = action.payload
      state.guest.cart = state.guest.cart.filter(product => product._id !== productId);
      localStorage.setItem("guest", JSON.stringify(state.guest));
    },
    guestChangeItemAmount:(state,action) => {
      const productId = action.payload.id;
      const newAmount = action.payload.amount;
      const index = state.guest.cart.findIndex(product => product._id == productId);
      const {thickness, length, width, pricePerCm, amount} = state.guest.cart[index];
      state.guest.cart[index].amount = newAmount;
      state.guest.cart[index].price = Math.round((thickness * length * width * state.guest.cart[index].amount * pricePerCm) * 100) / 100 ;
      localStorage.setItem("guest", JSON.stringify(state.guest));
    },
    guestResetCart:(state,action) => {
      localStorage.clear();
      state.guest.cart = [];
    }
  },
});


export const { guestAddToCart, guestDeleteFromCart, guestResetCart, guestChangeItemAmount } = GuestSlice.actions 
export default GuestSlice.reducer;