import {configureStore} from '@reduxjs/toolkit'
import addToCartReducer from './cartSlice.js'
import productReducer from './productSlice.js'
// import Products from '../Product.jsx';
const store = configureStore({
  reducer: {
    addToCart: addToCartReducer,
    Products:productReducer
  }
})  
export default store;