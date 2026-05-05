// import { createSlice } from "@reduxjs/toolkit";

// const initialState = {
//    shipping: JSON.parse(localStorage.getItem('shipping')) || 
//    {status:false,
//     free:false
//   }
// }

// const ShippingSlice = createSlice({
//   name:"shipping",
//   initialState,
//   reducers: {
//     changeShippingStatus:(state, action) => {
//       state.shipping.status = action.payload;
//       localStorage.setItem('shipping', JSON.stringify(state.shipping));
//     },
//     changeFreeShipping:(state, action) => {
//       state.shipping.free = action.payload;
//       localStorage.setItem('shipping', JSON.stringify(state.shipping));
//     },
//   },
// });

// export const { changeShippingStatus, changeFreeShipping } = ShippingSlice.actions 
// export default ShippingSlice.reducer;