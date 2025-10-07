import { useEffect, useState } from 'react'
import '../styles/Navigation.css'

const Navigation = () => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
    const [isScrolled, setIsScrolled] = useState(false)

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50)
        }

        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    const toggleMobileMenu = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen)
    }

    const closeMobileMenu = () => {
        setIsMobileMenuOpen(false)
    }

    return (
        <nav className={`navigation ${isScrolled ? 'scrolled' : ''}`}>
            <div className="container">
                <div className="nav-content">
                    <div className="logo">
                        <a href="/">
                            <span className="logo-text">CLIMAFIX</span>
                            <span className="logo-subtitle">Summit 2025</span>
                        </a>
                    </div>

                    <div className={`nav-links ${isMobileMenuOpen ? 'nav-links-open' : ''}`}>
                        <a href="#about" onClick={closeMobileMenu}>About</a>
                        <a href="#speakers" onClick={closeMobileMenu}>Speakers</a>
                        <a href="#agenda" onClick={closeMobileMenu}>Agenda</a>
                        <a href="#sponsors" onClick={closeMobileMenu}>Sponsors</a>
                        <a href="#register" className="btn btn-primary" onClick={closeMobileMenu}>Register Now</a>
                    </div>

                    <button
                        className={`mobile-menu-toggle ${isMobileMenuOpen ? 'active' : ''}`}
                        onClick={toggleMobileMenu}
                        aria-label="Toggle mobile menu"
                    >
                        <span></span>
                        <span></span>
                        <span></span>
                    </button>
                </div>
            </div>
        </nav>
    )
}

export default Navigation