import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';

const API_PATH = process.env.REACT_APP_API_URL
  ? `${process.env.REACT_APP_API_URL}/products`
  : '/products';

function ProductDetails() {
    const { name } = useParams();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [toast, setToast] = useState('');

    useEffect(() => {
        const controller = new AbortController();

        async function loadProduct() {
            try {
                const response = await fetch(API_PATH, { signal: controller.signal });
                if (!response.ok) {
                    throw new Error('Unable to load product information.');
                }

                const data = await response.json();
                const decodedName = decodeURIComponent(name);
                const found = data.find((item) => item.name === decodedName);
                if (!found) {
                    throw new Error('Product not found.');
                }

                setProduct(found);
            } catch (err) {
                if (err.name !== 'AbortError') {
                    setError(err.message || 'Failed to load product.');
                }
            } finally {
                setLoading(false);
            }
        }

        loadProduct();
        return () => controller.abort();
    }, [name]);

    const addToCart = () => {
        if (!product) return;
        const cartKey = 'chocalateCart';
        const currentCart = JSON.parse(localStorage.getItem(cartKey) || '[]');
        const existing = currentCart.find((item) => item.name === product.name);

        if (existing) {
            existing.quantity += 1;
        } else {
            currentCart.push({ ...product, quantity: 1 });
        }

        localStorage.setItem(cartKey, JSON.stringify(currentCart));
        setToast(`${product.name} added to cart.`);
        setTimeout(() => setToast(''), 2200);
    };

    return (
        <div>
            <main className="container">
                {loading && <p>Loading product details...</p>}
                {error && <p className="error">{error}</p>}

                {product && (
                    <section className="product-detail">
                        <div className="section-top">
                            <h2>{product.name}</h2>
                            <p>{product.description}</p>
                        </div>
                        <article className="product-card">
                            <img src={product.image} alt={product.name} />
                            <div className="product-info">
                                <strong>${product.price.toFixed(2)}</strong>
                                <button type="button" className="button primary" onClick={addToCart}>
                                    Add to Cart
                                </button>
                                <Link className="button secondary" to="/products">
                                    Back to Products
                                </Link>
                                {toast && <p>{toast}</p>}
                            </div>
                        </article>
                    </section>
                )}
            </main>

            <footer className="site-footer">
                <div className="container footer-inner">
                    <p>© 2026 Chocalate. Treat yourself with premium chocolate.</p>
                </div>
            </footer>
        </div>
    );
}

export default ProductDetails;