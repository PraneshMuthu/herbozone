import './Resources.css';

const Resources = () => {
    const buildPdfHref = (relativePath) => `/pdfs/${encodeURI(relativePath)}`;

    const resourceSections = [
        {
            title: 'Company',
            items: [
                {
                    title: 'HerbOzone Lab R&D Profile',
                    type: 'Company Profile',
                    href: buildPdfHref('HerbOzone Lab R&D Profile.pdf'),
                    image: '/images/branding/Herbozone.f0a341f3805585c19925.png'
                },
                {
                    title: 'HerbOzone Lab Motto',
                    type: 'PDF',
                    href: buildPdfHref('HerbOzone lab motto.pdf'),
                    image: '/images/branding/Herbozone.f0a341f3805585c19925.png'
                }
            ]
        },
        {
            title: 'Agriculture',
            items: [
                {
                    title: 'Agriculture Supplements - Product Brochure',
                    type: 'Product Brochure',
                    href: buildPdfHref('Agriculture /Agriculture Supplements - Product Brochure.pdf'),
                    image: '/images/products/agri_npk_bio_fertilizer1.jpg'
                },
                {
                    title: 'NPK - Product Information',
                    type: 'Product Information',
                    href: buildPdfHref('Agriculture /NPK - Product Information.pdf'),
                    image: '/images/products/agri_npk_bio_fertilizer1.jpg'
                },
                {
                    title: 'Venus stim - Product Information',
                    type: 'Product Information',
                    href: buildPdfHref('Agriculture /Venus stim - Product Information.pdf'),
                    image: '/images/products/agri_venus_stim1.jpg'
                }
            ]
        },
        {
            title: 'Aquaculture',
            items: [
                {
                    title: 'NEPTUNE - Product Information',
                    type: 'Product Information',
                    href: buildPdfHref('Aquaculture/NEPTUNE - Product Information.pdf'),
                    image: '/images/products/aqua_neptune.jpg'
                },
                {
                    title: 'OXYZONE - Product Information',
                    type: 'Product Information',
                    href: buildPdfHref('Aquaculture/OXYZONE - Product Information.pdf'),
                    image: '/images/products/aqua_oxy_gen_plus.jpg'
                },
                {
                    title: 'PROZONE - Product Information',
                    type: 'Product Information',
                    href: buildPdfHref('Aquaculture/PROZONE - Product Information.pdf'),
                    image: '/images/products/aqua_gut_pro.jpg'
                },
                {
                    title: 'IMMUNE - Product Information',
                    type: 'Product Information',
                    href: buildPdfHref('Aquaculture/IMMUNE - Product Information.pdf'),
                    image: '/images/products/animal_immunizer2.jpg'
                },
                {
                    title: 'NEUTRO - Product Information',
                    type: 'Product Information',
                    href: buildPdfHref('Aquaculture/NEUTRO - Product Information.pdf'),
                    image: '/images/products/aqua_mineral_max.jpg'
                },
                {
                    title: 'GEO - Product Information',
                    type: 'Product Information',
                    href: buildPdfHref('Aquaculture/GEO - Product Information.pdf'),
                    image: '/images/products/aqua_geo_soil_pro.jpg'
                },
                {
                    title: "Herbozone's Protocol for Shrimp Stocking",
                    type: 'Protocol',
                    href: buildPdfHref('Aquaculture/Herbozone_s Protocol for shrimp stocking.pdf'),
                    image: '/images/hero/aqua.7504599534c8ad173e3b.jpg'
                },
                {
                    title: "Herbozone's EHP Control Protocol",
                    type: 'Protocol',
                    href: buildPdfHref('Aquaculture/HerbOzone_s EHP Control Protocol.pdf'),
                    image: '/images/hero/aqua.7504599534c8ad173e3b.jpg'
                },
                {
                    title: "Herbozone's Shrimp Cyanobacteria Treatment Protocol",
                    type: 'Protocol',
                    href: buildPdfHref('Aquaculture/HerbOzone_s Shrimp Cyanobacteria Treatment Protocol.pdf'),
                    image: '/images/hero/aqua.7504599534c8ad173e3b.jpg'
                }
            ]
        },
        {
            title: 'Poultry Supplements',
            items: [
                {
                    title: 'Poultry Feed Additives',
                    type: 'PDF',
                    href: buildPdfHref('Poultry supplements/ Poultry Feed Additives.pdf'),
                    image: '/images/products/animal_proteinizer.jpg'
                }
            ]
        }
    ];

    return (
        <section className="resources section section-light" id="resources">
            <div className="container">
                <div className="section-header">
                    <h2><span className="text-green">Resources</span></h2>
                    <p>Knowledge and technical information</p>
                </div>

                <div className="resources__sections">
                    {resourceSections.map((section, sectionIndex) => (
                        <details
                            key={section.title}
                            className="resources__section"
                            open={sectionIndex === 0}
                        >
                            <summary className="resources__section-title">
                                {section.title}
                            </summary>
                            <div className="resources__grid">
                                {section.items.map((item) => (
                                    <a
                                        key={item.href}
                                        href={item.href}
                                        className="resources__card"
                                        target="_blank"
                                        rel="noreferrer"
                                    >
                                        <div className="resources__thumb">
                                            <img src={item.image} alt={item.title} loading="lazy" />
                                        </div>
                                        <div className="resources__meta">
                                            <span className="resources__type">{item.type}</span>
                                            <span className="resources__title">{item.title}</span>
                                        </div>
                                        <span className="resources__arrow">→</span>
                                    </a>
                                ))}
                            </div>
                        </details>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Resources;
