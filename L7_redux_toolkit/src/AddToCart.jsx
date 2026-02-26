import { useSelector } from 'react-redux';
const AddToCart = () => {
    const cartSelector = useSelector(state => state.addToCart.items);
    console.log('Cart items from selector:', cartSelector); // Log the cart items from the selector
    return (
        <div className="cart">
            🛒
            <span className="cart-count">{cartSelector.length?cartSelector.length:0}</span>
        </div>
    )
}
export default AddToCart;