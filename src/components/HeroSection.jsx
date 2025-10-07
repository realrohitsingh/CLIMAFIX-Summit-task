import '../styles/HeroSection.css'

const HeroSection = () => {
    return (
        <section className="hero-section">
            <div className="hero-background">
                <div className="hero-overlay"></div>
            </div>
            <div className="container">
                <div className="hero-content">
                    <h1 className="hero-title">CLIMAFIX Summit 2025</h1>
                    <h2 className="hero-subtitle">India's Premier Climate Tech Conclave</h2>
                    <p className="hero-date">November 12-13, 2025 | Bangalore International Exhibition Centre</p>
                    <p className="hero-description">
                        India's largest climate technology summit returns for its third edition.
                        Join 500+ industry leaders, policymakers, and climate tech innovators
                        for intensive discussions on scaling green technologies, climate finance,
                        and accelerating India's net-zero transition.
                    </p>
                    <div className="hero-buttons">
                        <a href="#register" className="btn btn-primary">Early Bird Registration</a>
                        <a href="#agenda" className="btn btn-secondary">View Agenda</a>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default HeroSection