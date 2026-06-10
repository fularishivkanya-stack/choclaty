import { useEffect, useMemo, useState } from 'react';

const CART_KEY = 'chocalateCart';

function Cart() {
    const [cart, setCart] = useState([]);
    const [message, setMessage] = useState('');

    useEffect(() => {
        const storedCart = JSON.parse(localStorage.getItem(CART_KEY) || '[]');
        setCart(storedCart);
    }, []);

    useEffect(() => {
        localStorage.setItem(CART_KEY, JSON.stringify(cart));
    }, [cart]);

    const handleQuantityChange = (index, value) => {
        const quantity = Math.max(1, Number(value));
        setCart((currentCart) => {
            const nextCart = [...currentCart];
            nextCart[index] = { ...nextCart[index], quantity };
            return nextCart;
        });
    };

    const removeItem = (index) => {
        setCart((currentCart) => currentCart.filter((_, idx) => idx !== index));
    };

    const clearCart = () => {
        setCart([]);
        setMessage('Cart has been cleared.');
        setTimeout(() => setMessage(''), 2200);
    };

    const checkout = () => {
        if (cart.length === 0) {
            setMessage('Your cart is empty. Add chocolates before checkout.');
            setTimeout(() => setMessage(''), 2200);
            return;
        }

        setMessage('Checkout is not available in this demo.');
        setTimeout(() => setMessage(''), 2200);
    };

    const subtotal = useMemo(() => cart.reduce((sum, item) => sum + item.price * item.quantity, 0), [cart]);

    return (
        <div>
            <main className="container cart-page">
                <section className="section-top">
                    <h2>Your Cart</h2>
                    <p>Review your order and make any adjustments before checkout.</p>
                </section>

                <section className="cart-table-section">
                    <table className="cart-table">
                        <thead>
                            <tr>
                                <th>Product</th>
                                <th>Price</th>
                                <th>Quantity</th>
                                <th>Total</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {cart.length === 0 ? (
                                <tr>
                                    <td colSpan="5" className="empty-cart">
                                        Your cart is empty. Add chocolates from the Products page.
                                    </td>
                                </tr>
                            ) : (
                                cart.map((item, index) => (
                                    <tr key={`${item.name}-${index}`}>
                                        <td>{item.name}</td>
                                        <td>${item.price.toFixed(2)}</td>
                                        <td>
                                            <input
                                                type="number"
                                                min="1"
                                                value={item.quantity}
                                                onChange={(event) => handleQuantityChange(index, event.target.value)}
                                            />
                                        </td>
                                        <td>${(item.price * item.quantity).toFixed(2)}</td>
                                        <td>
                                            <button type="button" className="button secondary" onClick={() => removeItem(index)}>
                                                Remove
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>

                    <div className="cart-summary">
                        <div>
                            <p>Subtotal</p>
                            <p>${subtotal.toFixed(2)}</p>
                        </div>
                        <button type="button" className="button primary" onClick={checkout}>
                            Proceed to Checkout
                        </button>
                        <button type="button" className="button secondary" onClick={clearCart}>
                            Clear Cart
                        </button>
                        {message && <p>{message}</p>}
                    </div>
                </section>
            </main>

            <footer className="site-footer">
                <div className="container footer-inner">
                    <p>© 2026 Chocalate. Enjoy your chocolate experience.</p>
                </div>
            </footer>
        </div>
    );
}

export default Cart;