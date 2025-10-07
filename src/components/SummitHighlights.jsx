import { FaBook, FaChartLine, FaHandshake, FaRocket, FaTrophy, FaUsers } from 'react-icons/fa'
import '../styles/SummitHighlights.css'

const SummitHighlights = () => {
    const highlights = [
        {
            icon: <FaUsers />,
            title: 'Industry Titans & Visionaries',
            description: 'Hear from CEOs of Fortune 500 companies, government ministers, and climate tech unicorn founders sharing their blueprint for India\'s green transformation.'
        },
        {
            icon: <FaHandshake />,
            title: 'Deal-Making Hub',
            description: 'Connect with 200+ climate tech startups, 50+ VCs, and 100+ corporate buyers in structured networking sessions and private meeting rooms.'
        },
        {
            icon: <FaRocket />,
            title: 'Live Tech Demonstrations',
            description: 'Experience breakthrough technologies first-hand: hydrogen fuel cells, advanced battery systems, carbon capture units, and smart grid solutions.'
        },
        {
            icon: <FaChartLine />,
            title: 'Investment Masterclasses',
            description: 'Learn from leading climate VCs about funding trends, valuation frameworks, and how to position your startup for Series A+ rounds.'
        },
        {
            icon: <FaBook />,
            title: 'Implementation Workshops',
            description: 'Deep-dive sessions on policy frameworks, carbon accounting, ESG reporting, and scaling climate solutions across India\'s diverse markets.'
        },
        {
            icon: <FaTrophy />,
            title: 'CLIMAFIX Awards 2025',
            description: 'Celebrate the most innovative climate solutions with awards across categories: Best Startup, Best Corporate Initiative, and Climate Impact Leader.'
        }
    ]

    return (
        <section className="summit-highlights section-padding">
            <div className="container">
                <h2 className="section-title">Why Attend CLIMAFIX 2025?</h2>
                <div className="highlights-grid">
                    {highlights.map((highlight, index) => (
                        <div key={index} className="highlight-card">
                            <div className="highlight-icon">{highlight.icon}</div>
                            <h3 className="highlight-title">{highlight.title}</h3>
                            <p className="highlight-description">{highlight.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default SummitHighlights