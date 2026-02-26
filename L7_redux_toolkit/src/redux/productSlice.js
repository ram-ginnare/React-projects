import {createAsyncThunk, createSlice} from '@reduxjs/toolkit';
const initialState = {
  products: [],
  loading: false,
  error: null,
};
export const loadProducts = createAsyncThunk('products/load', async () => {
  const response = await fetchProducts();
  console.log(' Response:', response.products); // Log the response data  
  return response.products;
});

const fetchProducts = async () => {
  try {
    const response = await fetch('https://dummyjson.com/products');
    if (!response.ok) {
        throw new Error('Network response was not ok');
    }
    const data = await response.json();
    return data;
    } catch (error) {
        console.error('Error fetching products:', error);
        throw error;
    }
};
const productSlice =createSlice({
    name:'products',
    initialState,
    reducers: {},
    extraReducers:(builder)=>{
        builder.addCase(loadProducts.fulfilled,(state,action)=>{
            state.status='succeeded';
            state.items=action.payload
        })
    }
})
// const productSlice = createSlice({
//   name: 'products',
//     initialState,
//     reducers: {},
//     extraReducers: (builder) => {
//       builder
//         .addCase(loadProducts.pending, (state) => {
//             state.loading = true;
//             state.error = null;
//         })
//         .addCase(loadProducts.fulfilled, (state, action) => {
//             state.loading = false;
//             state.products = action.payload;
//         })
//         .addCase(loadProducts.rejected, (state, action) => {
//             state.loading = false;
//             state.error = action.error.message;
//         });
//     },
// });
export default productSlice.reducer;
