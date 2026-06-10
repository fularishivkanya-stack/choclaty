import { Link } from 'react-router-dom';

function Home() {
    return (
        <div>
            <main>
                <section className="hero">
                    <div className="container hero-content">
                        <div>
                            <span className="eyebrow">Premium Chocolate Store</span>
                            <h2>Delicious handmade chocolate for every moment.</h2>
                            <p>Discover rich flavors, elegant gift boxes, and sweets crafted with love. Perfect for gifts, celebrations, and everyday indulgence.</p>
                            <div className="hero-actions">
                                <Link className="button primary" to="/products">Shop Chocolates</Link>
                                <Link className="button secondary" to="/about">Learn Our Story</Link>
                            </div>
                        </div>
                    
                    </div>
                </section>

                <section className="features container">
                    <article>
                        <h3>Artisanal Quality</h3>
                        <p>Handcrafted chocolate made from premium ingredients and carefully balanced flavor profiles.</p>
                    </article>
                    <article>
                        <h3>Fast Delivery</h3>
                        <p>Order today and enjoy secure packaging plus reliable shipping across the country.</p>
                    </article>
                    <article>
                        <h3>Perfect Gifts</h3>
                        <p>Beautiful gift boxes and seasonal assortments for birthdays, anniversaries, and holidays.</p>
                    </article>
                </section>

                <section className="featured-products container">
                    <div className="section-header">
                        <h2>Featured Chocolates</h2>
                        <p>Try our best sellers and customer favorites.</p>
                    </div>
                    <div className="product-grid">
                        <article className="product-card">
                            <h4>Classic Truffle Box</h4>
                            <p>Assorted dark, milk, and hazelnut truffles in a gift-ready box.</p>
                            <strong>$24.99</strong>
                        </article>
                        <article className="product-card">
                            <h4>Salted Caramel Bites</h4>
                            <p>Soft caramel centers with a rich chocolate coating and sea salt finish.</p>
                            <strong>$19.99</strong>
                        </article>
                        <article className="product-card">
                            <h4>Berry Dark Chocolate</h4>
                            <p>Dark chocolate studded with raspberry and blueberry pieces.</p>
                            <strong>$22.00</strong>
                        </article>
                    </div>
                </section>
            </main>

            <footer className="site-footer">
                <div className="container footer-inner">
                    <p>© 2026 Chocalate. Crafted with care for every chocolate lover.</p>
                    <p><Link to="/contact">Contact us</Link> • <Link to="/about">About us</Link></p>
                </div>
            </footer>

        </div>
    )
}

export default Home;