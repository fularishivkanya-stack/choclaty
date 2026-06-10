import { Link } from 'react-router-dom';

function Navbar() {
    return (
        <header className="site-header">
            <div className="container header-inner">
                <h1 className="logo">
                    <Link to="/">Chocalate</Link>
                </h1>
                <nav>
                    <ul className="nav-links">
                        <li><Link to="/">Home</Link></li>
                        <li><Link to="/about">About Us</Link></li>
                        <li><Link to="/products">Products</Link></li>
                        <li><Link to="/cart">Cart</Link></li>
                        <li><Link to="/contact">Contact</Link></li>
                    </ul>
                </nav>
            </div>
        </header>
    );
}

export default Navbar;
