import '../styles/CallToAction.css'

const CallToAction = () => {
    return (
        <section className="call-to-action section-padding">
            <div className="container">
                <div className="cta-content">
                    <h2 className="cta-title">Shape India's Climate Future</h2>
                    <p className="cta-description">
                        Join the summit that's catalyzing $2B+ in climate investments and
                        launching 50+ partnerships annually. Be part of the ecosystem
                        transforming India into the global climate tech capital.
                    </p>
                    <div className="cta-buttons">
                        <a href="#register" className="btn btn-primary cta-primary-btn">
                            Secure Your Spot - Early Bird ₹15,999
                        </a>
                        <a href="#sponsor" className="btn btn-secondary cta-secondary-btn">
                            Become a Sponsor
                        </a>
                    </div>
                    <div className="cta-stats">
                        <div className="stat-item">
                            <span className="stat-number">500+</span>
                            <span className="stat-label">Industry Leaders</span>
                        </div>
                        <div className="stat-item">
                            <span className="stat-number">75+</span>
                            <span className="stat-label">Expert Speakers</span>
                        </div>
                        <div className="stat-item">
                            <span className="stat-number">40+</span>
                            <span className="stat-label">Sessions & Demos</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default CallToAction