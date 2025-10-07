import '../styles/PastSummits.css'

const PastSummits = () => {
    const pastSummitImages = [
        {
            id: 1,
            src: 'https://images.unsplash.com/photo-1573164574511-73c773193279?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            alt: 'CLIMAFIX Summit 2024 - Opening Keynote by Union Minister',
            title: 'Ministerial Address 2024'
        },
        {
            id: 2,
            src: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            alt: 'CLIMAFIX Summit 2024 - Climate Finance Panel',
            title: 'Climate Finance Panel'
        },
        {
            id: 3,
            src: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            alt: 'CLIMAFIX Summit 2024 - Startup Pitch Session',
            title: 'Startup Pitches'
        },
        {
            id: 4,
            src: 'https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            alt: 'CLIMAFIX Summit 2024 - Green Hydrogen Demo',
            title: 'Tech Demos'
        },
        {
            id: 5,
            src: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            alt: 'CLIMAFIX Summit 2024 - Awards Night',
            title: 'Awards Night 2024'
        },
        {
            id: 6,
            src: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            alt: 'CLIMAFIX Summit 2024 - Investor Meet',
            title: 'Investor Meetings'
        }
    ]

    return (
        <section className="past-summits section-padding">
            <div className="container">
                <h2 className="section-title">Glimpses From Our Past Summits</h2>
                <p className="section-subtitle">
                    From 2023's inaugural summit to 2024's record-breaking 400+ attendees -
                    witness the evolution of India's climate tech movement
                </p>
                <div className="gallery-grid">
                    {pastSummitImages.map((image) => (
                        <div key={image.id} className="gallery-item">
                            <div className="gallery-image-container">
                                <img
                                    src={image.src}
                                    alt={image.alt}
                                    className="gallery-image"
                                />
                                <div className="gallery-overlay">
                                    <h4 className="gallery-title">{image.title}</h4>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default PastSummits