import { configureStore } from '@reduxjs/toolkit';
import CartSlice from  '../redux/cartslice';
import ProductSlice from '../redux/productslice';


const store = configureStore({
reducer:{
    
    product: ProductSlice,
    cart: CartSlice,
    
}

});


export default store;