import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { apiRequest } from '../../constants/Requests';
import { SERVER_API_URL } from '../../constants/url';
import { guides } from '../../json/guid';

export const getGuides = createAsyncThunk('guides/getGuides', async (thunkAPI) => {
  try {
    const { data } = await apiRequest(SERVER_API_URL, "GET");
    return data;
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response.data);
  }
});

const initialState = {
  guides: guides,
  loading: true,
  error: null,
};

const GuidesSlice = createSlice({
  name: 'guides',
  initialState,
  extraReducers: (builder) => {
    builder
      .addCase(getGuides.pending, (state, action) => {
        state.loading = true;
      })
      .addCase(getGuides.fulfilled, (state, action) => {
        state.guides = action.payload;
        state.loading = false;
      })
      .addCase(getGuides.rejected, (state, action) => {
        state.error = action.payload;
        state.loading = false;
      });
  },
  reducers: {},
});

export default GuidesSlice.reducer;