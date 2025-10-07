import '../styles/Footer.css'

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-content">
                    <div className="footer-section footer-brand">
                        <div className="footer-logo">
                            <span className="logo-text">CLIMAFIX</span>
                            <span className="logo-subtitle">Summit 2025</span>
                        </div>
                        <p className="footer-description">
                            Since 2023, CLIMAFIX Summit has been India's definitive climate tech
                            gathering, facilitating $2B+ in deals and partnerships. Join us in
                            accelerating India's path to net-zero by 2070.
                        </p>
                        <div className="social-links">
                            <a href="#" className="social-link" aria-label="LinkedIn">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                                </svg>
                            </a>
                            <a href="#" className="social-link" aria-label="Twitter">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
                                </svg>
                            </a>
                            <a href="#" className="social-link" aria-label="Instagram">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 6.62 5.367 11.987 11.988 11.987s11.987-5.367 11.987-11.987C24.004 5.367 18.637.001 12.017.001zM8.449 16.988c-1.297 0-2.448-.49-3.323-1.297L3.323 17.5c.875.807 2.026 1.297 3.323 1.297 2.688 0 4.87-2.182 4.87-4.87s-2.182-4.87-4.87-4.87c-1.297 0-2.448.49-3.323 1.297L5.126 8.449c.875-.807 2.026-1.297 3.323-1.297 2.688 0 4.87 2.182 4.87 4.87s-2.182 4.87-4.87 4.87z" />
                                </svg>
                            </a>
                            <a href="#" className="social-link" aria-label="YouTube">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                                </svg>
                            </a>
                        </div>
                    </div>

                    <div className="footer-section">
                        <h4 className="footer-title">Quick Links</h4>
                        <ul className="footer-links">
                            <li><a href="#about">About CLIMAFIX</a></li>
                            <li><a href="#speakers">Speaker Lineup</a></li>
                            <li><a href="#agenda">Full Agenda</a></li>
                            <li><a href="#sponsors">Partnership</a></li>
                            <li><a href="#register">Registration</a></li>
                            <li><a href="#media">Media Kit</a></li>
                        </ul>
                    </div>

                    <div className="footer-section">
                        <h4 className="footer-title">Contact Us</h4>
                        <div className="contact-info">
                            <div className="contact-item">
                                <span className="contact-label">General Inquiries:</span>
                                <a href="mailto:summit@climafix.in">summit@climafix.in</a>
                            </div>
                            <div className="contact-item">
                                <span className="contact-label">Partnership:</span>
                                <a href="mailto:partnerships@climafix.in">partnerships@climafix.in</a>
                            </div>
                            <div className="contact-item">
                                <span className="contact-label">Phone:</span>
                                <a href="tel:+91-80-4960-1234">+91-80-4960-1234</a>
                            </div>
                            <div className="contact-item">
                                <span className="contact-label">Venue:</span>
                                <span>BIEC, Tumkur Road, Bangalore</span>
                            </div>
                            <div className="contact-item">
                                <span className="contact-label">Event Dates:</span>
                                <span>Nov 12-13, 2025</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="footer-bottom">
                    <div className="footer-bottom-content">
                        <p className="copyright">
                            © 2025 CLIMAFIX Summit. All rights reserved.
                        </p>
                        <div className="footer-bottom-links">
                            <a href="#privacy">Privacy Policy</a>
                            <a href="#terms">Terms of Service</a>
                            <a href="#cookies">Cookie Policy</a>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer