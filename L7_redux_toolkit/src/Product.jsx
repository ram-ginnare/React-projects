import './Product.css'
import { useDispatch,useSelector } from 'react-redux';
import { decrement, increment,reset } from './redux/cartSlice.js'
import { loadProducts } from './redux/productSlice.js';
import { useEffect } from 'react';
const Products = () => {
    const dispatch = useDispatch();
    useEffect(() => {
        dispatch(loadProducts());
    },[]);
    const productSelector = useSelector(state => state.Products.items);
    const cartSelector = useSelector(state => state.addToCart.items);
    return (
        <div className='grid'>
            <h2>Products</h2>
            { productSelector && productSelector.length > 0 ? (
                productSelector.map(product => (
                    <div key={product.id} className='card'>
                        <img src={product.thumbnail} alt={product.name} />
                        <div key={product.id} className='content'>
                            <div className='title'>{product.title}</div>
                            <div className='brand'>{product.brand}</div>
                            <div className='price'>₹{product.price}</div>
                            <div className='rating'>Rating: {product.rating}</div>
                            {cartSelector.find(item => item.id === product.id) ? (
                                <button className='btn-remove' onClick={() => dispatch(decrement(product))}>Remove from Cart</button>
                            ) : (
                                <button className='btn' onClick={() => dispatch(increment(product))}>Add to Cart</button>
                            )}
                        </div>
                    </div>
            ))) : (
                <p>Loading products...</p>
            )}
        </div>
    )   
}
export default Products;