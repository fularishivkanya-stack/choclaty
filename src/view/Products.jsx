import axios from 'axios';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

function Products() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        axios
            .get('http://localhost:3001/products')
            .then((response) => {
                setProducts(response.data);
            })
            .catch((err) => {
                setError(err.message || 'Unable to load products.');
            })
            .finally(() => {
                setLoading(false);
            });
    }, []);

    const addToCart = (product) => {
        const cartKey = 'chocalateCart';
        const currentCart = JSON.parse(localStorage.getItem(cartKey) || '[]');
        const existing = currentCart.find((item) => item.name === product.name);

        if (existing) {
            existing.quantity += 1;
        } else {
            currentCart.push({ ...product, quantity: 1 });
        }

        localStorage.setItem(cartKey, JSON.stringify(currentCart));
    };

    return (
        <div>
            <main className="container">
                <section className="section-top">
                    <h2>Our Chocolate Collection</h2>
                    <p>Choose your favorite chocolates, then add them to the cart for easy checkout.</p>
                </section>

                {loading && <p>Loading products...</p>}
                {error && <p className="error">{error}</p>}

                <section className="product-grid">
                    {!loading && !error && products.length === 0 && (
                        <p className="no-products">No products are available right now.</p>
                    )}

                    {products.map((product) => (
                        <article key={product.name} className="product-card">
                            <img src={product.image} alt={product.name} />
                            <div className="product-info">
                                <h4>{product.name}</h4>
                                <p>{product.description}</p>
                                <strong>${product.price.toFixed(2)}</strong>
                                <div className="product-actions">
                                    <button type="button" className="button primary" onClick={() => addToCart(product)}>
                                        Add to Cart
                                    </button>
                                    <Link className="button secondary" to={`/products/${encodeURIComponent(product.name)}`}>
                                        View Details
                                    </Link>
                                </div>
                            </div>
                        </article>
                    ))}
                </section>
            </main>

            <footer className="site-footer">
                <div className="container footer-inner">
                    <p>© 2026 Chocalate. Treat yourself with premium chocolate.</p>
                </div>
            </footer>
        </div>
    );
}

export default Products;