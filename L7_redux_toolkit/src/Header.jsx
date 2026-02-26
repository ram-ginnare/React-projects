import AddToCart from './AddToCart.jsx'
const Header = () => {
    return (
        <header className="header">
            <div className="logo">MyShop</div>
            <nav className="nav">
                <a href="#">Home</a>
                <a href="#">Products</a>
            </nav>
        <AddToCart />
        </header>
    )
}
export default Header;