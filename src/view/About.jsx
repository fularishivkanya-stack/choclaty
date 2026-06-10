function About() {
    return (
        <div>
            <main className="container about-page">
                <section className="section-top">
                    <h2>Our Story</h2>
                    <p>Chocalate started from a simple love of chocolate and a desire to share joyful flavor experiences with friends and family.</p>
                </section>

                <section className="about-grid">
                    <div>
                        <h3>Handcrafted with care</h3>
                        <p>Every chocolate we create is made in small batches using premium ingredients. We focus on rich textures, balanced sweetness, and memorable taste.</p>
                    </div>
                    <div>
                        <h3>Thoughtful ingredients</h3>
                        <p>We source cocoa, nuts, and fruit from trusted suppliers to ensure freshness, sustainability, and exceptional flavor in every bite.</p>
                    </div>
                    <div>
                        <h3>Designed for sharing</h3>
                        <p>From gift boxes to everyday treats, our chocolates are designed to bring people together and make special moments sweeter.</p>
                    </div>
                </section>
            </main>

            <footer className="site-footer">
                <div className="container footer-inner">
                    <p>© 2026 Chocalate. Premium sweets for every celebration.</p>
                </div>
            </footer>


        </div>
    )
}

export default About;