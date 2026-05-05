import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { apiRequest } from '../../constants/Requests';
import { ADD_TO_CART_ROUTE,
         ADD_TO_FAVORITE_ROUTE, 
         CHANGE_ITEM_AMOUNT_CART_ROUTE, 
         CHANGE_USER_ROLE_ROUTE, 
         DELETE_FROM_CART_ROUTE, 
         DELETE_FROM_FAVORITE_ROUTE, 
         DELETE_USER_ROUTE, 
         LOGIN_ROUTE, 
         SIGNUP_ROUTE, 
         TOKEN_KEY, 
         USERS_LIST_ROUTE, 
         USER_INFO_ROUTE, 
         RESET_CART_REQUEST } from '../../constants/url';

export const signUpRequest = createAsyncThunk(
    "/signUpRequest",async (bodyData, thunkAPI) => {
        try {
            const {data} = await apiRequest(SIGNUP_ROUTE, "POST", bodyData);
            return data;
        } catch (error) {
            return thunkAPI.rejectWithValue(error.response.data.msg_err);
        }
    }
)
export const loginRequest = createAsyncThunk(
    "/loginRequest",async (bodyData,thunkAPI) => {
        try {
            const {data} = await apiRequest(LOGIN_ROUTE, "POST", bodyData);
            return data;
        } catch (error) {
            return thunkAPI.rejectWithValue(error.response.data.msg_err);
        }
    }
)
export const usersListRequest = createAsyncThunk(
    "/usersListRequest",async (bodyData,thunkAPI) => {
        try {
            const {data} = await apiRequest(USERS_LIST_ROUTE, "GET");
            return data;
        } catch (error) {
            return thunkAPI.rejectWithValue(error.response.data.msg_err);
        }
    }
)
export const userInfoRequest = createAsyncThunk(
    "/userInfoRequest",async (bodyData,thunkAPI) => {
        try {
            if (localStorage[TOKEN_KEY]) {
            const {data} = await apiRequest(USER_INFO_ROUTE, "GET");
            return data;
            }
        } catch (error) {
            return thunkAPI.rejectWithValue(error.response.data.msg_err);
        }
    }
)
export const deleteUserRequest = createAsyncThunk(
    "/deleteUserRequest",async (id,thunkAPI) => {
        try {
            const {data} = await apiRequest(DELETE_USER_ROUTE + id, "DELETE");
            return {data, id};
        } catch (error) {
            return thunkAPI.rejectWithValue(error.response.data.msg_err)
        }
    }
)
export const changeUserRoleRequest = createAsyncThunk(
    "/changeUserRoleRequest", async (bodyData, thunkAPI) => {
        const {id, role} = bodyData; 
        try {
            const {data} = await apiRequest(CHANGE_USER_ROLE_ROUTE + id + "/" + role, "PATCH")
            return {data, id, role};
        } catch (error) {
            return thunkAPI.rejectWithValue(error.response.data.msg_err)
        }
    }
)
export const addItemToCartRequest = createAsyncThunk(
    "/addItemToCartRequest",async (bodyData,thunkAPI) => {
        try {
            const {data} = await apiRequest(ADD_TO_CART_ROUTE, "POST", bodyData);
            return data;
        } catch (error) {
            return thunkAPI.rejectWithValue(error.response.data.msg_err)
        }
    }
)
export const changeItemAmountInCartRequest = createAsyncThunk(
    "/changeItemAmountInCartRequest",async ({id, amount},thunkAPI) => {
        try {
            console.log(CHANGE_ITEM_AMOUNT_CART_ROUTE);
            const {data} = await apiRequest(CHANGE_ITEM_AMOUNT_CART_ROUTE + id + "/" + amount , "PATCH");
            return data;
        } catch (error) {
            return thunkAPI.rejectWithValue(error.response.data.msg_err);
        }
    }
)
export const removeItemFromCartRequest = createAsyncThunk(
    "/removeItemFromCartRequest",async (id,thunkAPI) => {
        try {
            const {data} = await apiRequest(DELETE_FROM_CART_ROUTE + id, "DELETE");
            return {data, id};
        } catch (error) {
            return thunkAPI.rejectWithValue(error.response.data.msg_err)
        }
    }
)
export const resetCartRequest = createAsyncThunk(
    "/resetCartRequest", async (bodyData, thunkAPI) => {
        try {
            const { data } = await apiRequest(RESET_CART_REQUEST, "DELETE");
            return data;
        } catch (error) {
            return thunkAPI.rejectWithValue(error.response.data.msg_err)
        }
    }
)
export const addToFavoriteRequest = createAsyncThunk(
    "/addToFavoriteRequest", async (id,thunkAPI) => {
        try {
            const {data} = await apiRequest(ADD_TO_FAVORITE_ROUTE + id, "PATCH")
            return data;
        } catch (error) {
            return thunkAPI.rejectWithValue(error.response.data.msg_err)
        }
    }
)
export const removeFromFavoriteRequest = createAsyncThunk(
    "/removeFromFavoriteRequest", async (id,thunkAPI) => {
        try {
            const {data} = await apiRequest(DELETE_FROM_FAVORITE_ROUTE + id, "DELETE")
            return data;
        } catch (error) {
            return thunkAPI.rejectWithValue(error.response.data.msg_err)
        }
    }
)

// initial state
const initialState = {
    users: [],
    user: null,
    loading: false,
    error: null,
    status: false,
}

// slice in extra reducer
const UserAuthSlice = createSlice({
    name: 'user',
    initialState,
    extraReducers:(builder) =>{
        builder
        // signUp (pending, fullfilled, rejected)
        .addCase(signUpRequest.pending,(state,action) => {
            state.error = null;
            state.loading = true;
        })
        .addCase(signUpRequest.fulfilled,(state,action) => {
            state.error = null;
            state.loading = false;
            if (action.payload._id) {
                state.status = true;
            }
        })
        .addCase(signUpRequest.rejected, (state,action) => {
            state.error = action.payload;
            state.loading = false;
            state.status = false;
        })
         // login (pending, fullfilled, rejected)
        .addCase(loginRequest.pending,(state,action) => {
            state.error = null;
            state.loading = true;
        })
        .addCase(loginRequest.fulfilled,(state,action) => {
           state.error = null;          
           if (action.payload.token) {
              localStorage.setItem(TOKEN_KEY, action.payload.token);
              state.loading = false;
              state.status = true;
           }   
        })
        .addCase(loginRequest.rejected, (state,action) => {
            state.loading = false;
            state.error = action.payload;
            state.status = false;
        })
        // userInfo (pending, fullfilled, rejected)
        .addCase(userInfoRequest.pending, (state,action) => {
            state.error = null;
            state.loading = true;
        })
        .addCase(userInfoRequest.fulfilled, (state,action) => {
            state.error = null;
            state.loading = false;
            state.user = action.payload;
        })
        .addCase(userInfoRequest.rejected, (state,action) => {
            state.error = action.payload;
            state.loading = false;
        })
        // users list (pending, fullfilled, rejected)
        .addCase(usersListRequest.pending, (state,action) => {
            state.error = null;
            state.loading = true;
        })
        .addCase(usersListRequest.fulfilled, (state,action) => {
            state.error = null;
            state.loading = false;
            state.users = action.payload;
        })
        .addCase(usersListRequest.rejected, (state,action) => {
            state.error = action.payload;
            state.loading = false;
        })
        // delete user by admin (pending, fullfilled, rejected)
        .addCase(deleteUserRequest.pending, (state,action) => {
            state.error = null;
            state.loading = true;
        })
        .addCase(deleteUserRequest.fulfilled, (state,action) => {
            state.error = null;
            state.loading = false;  
            state.users = state.users.filter((user) => user._id !== action.payload.id);
        })
        .addCase(deleteUserRequest.rejected, (state,action) => {
            state.loading = false;
            state.error = action.payload;
        })
        // change user role by admin (pending, fullfilled, rejected)
        .addCase(changeUserRoleRequest.pending, (state,action) => {
            state.error = null;
            state.loading = true;
        })
        .addCase(changeUserRoleRequest.fulfilled, (state,action) => {
            state.error = null;
            state.loading = false;  
            const {id, role} = action.payload
            const userToUpdate = state.users.find((user) => user._id === id);
            userToUpdate.role = role;
        })
        .addCase(changeUserRoleRequest.rejected, (state,action) => {
            state.loading = false;
            state.error = action.payload;
        })
        // add to cart by user (pending, fullfilled, rejected)
        .addCase(addItemToCartRequest.pending, (state,action) => {
            state.error = null;
            state.loading = true;
        })
        .addCase(addItemToCartRequest.fulfilled, (state,action) => {
            state.error = null;
            state.loading = false;
            state.user.cart.unshift(action.payload);
        })
        .addCase(addItemToCartRequest.rejected, (state,action) => {
            state.loading = false;
            state.error = action.payload;
        })
        // change item amount in cart by user (pending, fullfilled, rejected)
        .addCase(changeItemAmountInCartRequest.pending, (state,action) => {
            state.error = null;
            state.loading = true;
        })
        .addCase(changeItemAmountInCartRequest.fulfilled, (state,action) => {
            state.error = null;
            state.loading = false;
            state.user.cart = action.payload;
        })
        .addCase(changeItemAmountInCartRequest.rejected, (state,action) => {
            state.loading = false;
            state.error = action.payload;
        })
        // delete from cart by user (pending, fullfilled, rejected)
        .addCase(removeItemFromCartRequest.pending, (state,action) => {
            state.error = null;
            state.loading = true;
        })
        .addCase(removeItemFromCartRequest.fulfilled, (state,action) => {
            state.error = null;
            state.loading = false;
            state.user.cart = state.user.cart.filter(item => item._id !== action.payload.id);
        })
        .addCase(removeItemFromCartRequest.rejected, (state,action) => {
            state.loading = false;
            state.error = action.payload;
        })
        // reset cart by user (pending, fullfilled, rejected)
        .addCase(resetCartRequest.pending, (state,action) => {
            state.error = null;
            state.loading = true;
        })
        .addCase(resetCartRequest.fulfilled, (state,action) => {
            state.error = null;
            state.loading = false;
            state.user.cart = action.payload
        })
        .addCase(resetCartRequest.rejected, (state,action) => {
            state.loading = false;
            state.error = action.payload;
        })
        // add to favorite guides by user (pending, fullfilled, rejected)
        .addCase(addToFavoriteRequest.pending, (state,action) => {
            state.error = null;
            state.loading = true;
        })
        .addCase(addToFavoriteRequest.fulfilled, (state,action) => {
            state.loading = false;
            state.error = null;
            state.user.favoriteGuides = action.payload;
        })
        .addCase(addToFavoriteRequest.rejected, (state,action) => {
            state.loading = false;
            state.error = action.payload;
        })
        // remove from favorite guides by user (pending, fullfilled, rejected)
        .addCase(removeFromFavoriteRequest.pending, (state,action) => {
            state.error = null;
            state.loading = true;
        })
        .addCase(removeFromFavoriteRequest.fulfilled, (state,action) => {
            state.loading = false;
            state.error = null;
            state.user.favoriteGuides = action.payload;
        })
        .addCase(removeFromFavoriteRequest.rejected, (state,action) => {
            state.loading = false;
            state.error = action.payload;
        })
    },
    // logout, clear error, reset status, --> all in reducers
    reducers:{
        clearError:(state) =>{
            state.error = null;
        },
        resetStatus:(state)=>{
            state.status = false;
        },
        logoutUser:(state) => {
            state.user = null;
            localStorage.removeItem(TOKEN_KEY);
        }
    }
})

export const {clearError, resetStatus, logoutUser} = UserAuthSlice.actions;
export default UserAuthSlice.reducer;