import './About.css';

const About = () => {
    return (
        <section className="about section section-light" id="about">
            <div className="container">
                <div className="about__grid">
                    <div className="about__content">
                        <h2 className="about__title">
                            Our <span className="text-green">Story</span>
                        </h2>
                        <h3 className="about__subtitle">Change through Alternative Approaches</h3>
                        <p className="about__description">
                            HerbOzone began in 2010 in Tiruppur, Tamil Nadu, with a clear aim: to replace chemical-intensive processes with cleaner, plant-based alternatives.
                            What started as a focused effort in sustainable dyeing quickly proved that better outcomes and business scale can grow together.
                        </p>
                        <p className="about__description">
                            Over time, we strengthened our R&D and expanded into bio-based solutions for agriculture—supporting soil revival and helping reduce dependence on harsh inputs.
                            From there, our work extended into civil additives designed to improve performance while lowering cement and water usage.
                            Today, our science also supports animal care and aquaculture through our BlueZone initiatives, shaping HerbOzone into an integrated platform for regenerative growth, resource efficiency, and ecosystem responsibility.
                        </p>

                        <div className="about__features">
                            <div className="about__feature">
                                <span className="about__feature-icon">
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" width="28" height="28">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456ZM16.894 20.567 16.5 21.75l-.394-1.183a2.25 2.25 0 0 0-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 0 0 1.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 0 0 1.423 1.423l1.183.394-1.183.394a2.25 2.25 0 0 0-1.423 1.423Z" />
                                    </svg>
                                </span>
                                <div>
                                    <h4>Morale + Science</h4>
                                    <p>Ethical Innovation</p>
                                </div>
                            </div>
                            <div className="about__feature">
                                <span className="about__feature-icon">
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" width="28" height="28">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 0 1 7.843 4.582M12 3a8.997 8.997 0 0 0-7.843 4.582m15.686 0A11.953 11.953 0 0 1 12 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0 1 21 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0 1 12 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 0 1 3 12c0-1.605.42-3.113 1.157-4.418" />
                                    </svg>
                                </span>
                                <div>
                                    <h4>Ecosystem + Industry</h4>
                                    <p>Harmonious Growth</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="about__image">
                        <img
                            src="/images/hero/research.c9f79c3c90df310d5e9e.jpg"
                            alt="HerboZone Research"
                        />
                        <div className="about__badge">
                            <span className="about__badge-number">25+</span>
                            <span className="about__badge-text">Years Experience</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
