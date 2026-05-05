import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { apiRequest } from '../../constants/Requests';
import { CHANGE_ORDER_STATUS_ROUTE, DELETE_ORDER_ROUTE, NEW_ORDER_ROUTE, ORDERS_LIST_ROUTE } from '../../constants/url';

export const ordersListRequest = createAsyncThunk(
    "/ordersListRequest",async (year, thunkAPI) => {
        try {
            const {data} = await apiRequest(ORDERS_LIST_ROUTE + year, "GET");
            return data;
        } catch (error) {
            return thunkAPI.rejectWithValue(error.response.data.msg_err);
        }
    }
);
export const newOrderRequest = createAsyncThunk(
    "/newOrderRequest",async (bodyData, thunkAPI) => {
        try {
            const {data} = await apiRequest(NEW_ORDER_ROUTE, "POST", bodyData);
            return data;
        } catch (error) {
            return thunkAPI.rejectWithValue(error.response.data.msg_err);
        }
    }
);
export const deleteOrderRequest = createAsyncThunk(
    "/deleteOrderRequest",async (id, thunkAPI) => {
        try {
            const {data} = await apiRequest(DELETE_ORDER_ROUTE + id, "DELETE");
            return {data, id};
        } catch (error) {
            return thunkAPI.rejectWithValue(error.response.data.msg_err);
        }
    }
);
export const changeOrderStatusRequest = createAsyncThunk(
    "/changeOrderStatusRequest",async (bodyData, thunkAPI) => {
        const {id, status} = bodyData;
        try {
            const {data} = await apiRequest(CHANGE_ORDER_STATUS_ROUTE + id + "/" + status, "PATCH");
            console.log({data, id, status})
            return {data, id, status};
        } catch (error) {
            console.log(error);
            return thunkAPI.rejectWithValue(error.response.data.msg_err);       
        }
    }
);

const initialState = {
    order: null,
    orders: [],
    loading: false,
    error: null,
}

const OrderSlice = createSlice({
    name:"order",
    initialState,
    extraReducers:(builder) => {
        builder
        // orders list (pending, fullfiled, rejected)
        .addCase(ordersListRequest.pending, (state,action) => {
            state.error = null;
            state.loading = true;
        })  
        .addCase(ordersListRequest.fulfilled, (state,action) => {
            state.error = null;
            state.loading = false;
            state.orders = action.payload;
        }) 
        .addCase(ordersListRequest.rejected, (state,action) => {
            state.loading = false;
            state.error = action.payload;
        }) 
        // new order (pending, fullfiled, rejected)
        .addCase(newOrderRequest.pending, (state,action) => {
            state.error = null;
            state.loading = true;
        })  
        .addCase(newOrderRequest.fulfilled, (state,action) => {
            state.error = null;
            state.loading = false;
            state.orders.push(action.payload)
        }) 
        .addCase(newOrderRequest.rejected, (state,action) => {
            state.loading = false;
            state.error = action.payload;
        }) 
        // delete order by admin (pending, fullfiled, rejected)
        .addCase(deleteOrderRequest.pending, (state,action) => {
            state.error = null;
            state.loading = true;
        })  
        .addCase(deleteOrderRequest.fulfilled, (state,action) => {
            state.error = null;
            state.loading = false;
            const {id} = action.payload
            state.orders = state.orders.filter(item => item._id !== id)
        }) 
        .addCase(deleteOrderRequest.rejected, (state,action) => {
            state.loading = false;
            state.error = action.payload;
        }) 
        // change order status by admin (pending, fullfiled, rejected)
        .addCase(changeOrderStatusRequest.pending, (state,action) => {
            state.error = null;
            state.loading = true;
        })  
        .addCase(changeOrderStatusRequest.fulfilled, (state,action) => {
            state.error = null;
            state.loading = false;
            const {id ,status} = action.payload;
            const orderToUpdate = state.orders.find((user) => user._id === id);
            orderToUpdate.status = status
        }) 
        .addCase(changeOrderStatusRequest.rejected, (state,action) => {
            state.loading = false;
            state.error = action.payload;
        }) 
    },
    reducers:{
        setOrder:(state, action) => {
            state.product = action.payload;
        },
        resetOrder:(state,action) => {
            state.product = null;
        },
        clearError:(state) =>{
            state.error = null;
        },
    }
})

export const {setOrder, resetOrder, clearError} = OrderSlice.actions;

export default OrderSlice.reducer