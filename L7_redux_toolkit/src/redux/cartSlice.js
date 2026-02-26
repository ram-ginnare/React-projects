import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    items: JSON.parse(localStorage.getItem('cartItems')) || []
}

const addToCartSlice = createSlice({
    name: 'addToCart',
    initialState,
    reducers: {
        increment: (state, action) => {
            //state.value += 1;
            state.items.push(action.payload);
            localStorage.setItem('cartItems', JSON.stringify(state.items));

        },
        decrement: (state, action) => {
            state.items = state.items.filter(item => item.id !== action.payload.id);
            localStorage.setItem('cartItems', JSON.stringify(state.items));
        },
        reset: (state) => {
            state.items = [];
        }
    }
})
export const { increment, decrement, reset } = addToCartSlice.actions;
export default addToCartSlice.reducer;
