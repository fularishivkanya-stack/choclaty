

function Contact() {
    return (
        <div>
            <main className="container contact-page">
                <section className="section-top">
                    <h2>Contact Us</h2>
                    <p>Have a question or need help with an order? Send us a message and we’ll respond within one business day.</p>
                </section>

                <section className="contact-grid">
                    <div className="contact-card">
                        <h3>Customer Support</h3>
                        <p>Email: support@chocalate.com</p>
                        <p>Phone: +1 (555) 123-4567</p>
                        <p>Address: 123 Cocoa latur</p>
                    </div>
                    <form className="contact-form" onSubmit={(event) => event.preventDefault()}>
                        <label htmlFor="name">Name</label>
                        <input type="text" id="name" name="name" placeholder="Your name" required />

                        <label htmlFor="email">Email</label>
                        <input type="email" id="email" name="email" placeholder="you@example.com" required />

                        <label htmlFor="message">Message</label>
                        <textarea id="message" name="message" rows="5" placeholder="Tell us about your order or question"></textarea>

                        <button type="submit" className="button primary">Send Message</button>
                    </form>
                </section>
            </main>

            <footer className="site-footer">
                <div className="container footer-inner">
                    <p>© 2026 Chocalate. We’re here to help you find the perfect chocolate.</p>
                </div>
            </footer>
        </div>
    )
}

export default Contact;