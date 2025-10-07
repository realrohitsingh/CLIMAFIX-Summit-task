import '../styles/KeyTopics.css'

const KeyTopics = () => {
    const topics = [
        'Green Hydrogen Production',
        'Advanced Battery Systems',
        'Carbon Capture & Storage',
        'Climate Finance & ESG',
        'Smart Grid Technologies',
        'Circular Economy Models',
        'Sustainable Agriculture Tech',
        'Clean Transportation'
    ]

    return (
        <section className="key-topics section-padding">
            <div className="container">
                <h2 className="section-title">Key Topics of Discussion</h2>
                <p className="section-subtitle">
                    Deep-dive into the technologies and strategies driving India's ambitious
                    2070 net-zero target and $500B climate tech opportunity
                </p>
                <div className="topics-grid">
                    {topics.map((topic, index) => (
                        <div key={index} className="topic-box">
                            <h3 className="topic-title">{topic}</h3>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default KeyTopics