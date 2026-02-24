import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { products, productCategories } from '../../data/products';
import './Products.css';

const ProductModal = ({ product, onClose }) => {
    useEffect(() => {
        if (!product) return;
        const handleKey = (e) => { if (e.key === 'Escape') onClose(); };
        document.addEventListener('keydown', handleKey);
        document.body.style.overflow = 'hidden';
        return () => {
            document.removeEventListener('keydown', handleKey);
            document.body.style.overflow = '';
        };
    }, [product, onClose]);

    if (!product) return null;

    return createPortal(
        <div className="pmodal" role="dialog" aria-modal="true">
            <button className="pmodal__backdrop" onClick={onClose} aria-label="Close" />
            <div className="pmodal__container">
                <div className="pmodal__header">
                    <h3 className="pmodal__title">{product.name}</h3>
                    <button className="pmodal__close" onClick={onClose} aria-label="Close">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" width="20" height="20">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>
                <div className="pmodal__body">
                    {product.image && (
                        <div className="pmodal__image">
                            <img src={product.image} alt={product.name} />
                        </div>
                    )}
                    <p className="pmodal__description">{product.description}</p>

                    {product.advantages?.length > 0 && (
                        <div className="pmodal__section">
                            <h4 className="pmodal__heading">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" width="20" height="20">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                                </svg>
                                Advantages
                            </h4>
                            <ul className="pmodal__list">
                                {product.advantages.map((item, idx) => (
                                    <li key={idx}>{item}</li>
                                ))}
                            </ul>
                        </div>
                    )}

                    {product.benefits?.length > 0 && (
                        <div className="pmodal__section">
                            <h4 className="pmodal__heading">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" width="20" height="20">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 0 1 1.04 0l2.125 5.111a.563.563 0 0 0 .475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 0 0-.182.557l1.285 5.385a.562.562 0 0 1-.84.61l-4.725-2.885a.562.562 0 0 0-.586 0L6.982 20.54a.562.562 0 0 1-.84-.61l1.285-5.386a.562.562 0 0 0-.182-.557l-4.204-3.602a.562.562 0 0 1 .321-.988l5.518-.442a.563.563 0 0 0 .475-.345L11.48 3.5Z" />
                                </svg>
                                Benefits
                            </h4>
                            <ul className="pmodal__list">
                                {product.benefits.map((item, idx) => (
                                    <li key={idx}>{item}</li>
                                ))}
                            </ul>
                        </div>
                    )}

                    {product.composition && (
                        <div className="pmodal__section pmodal__section--inline">
                            <h4 className="pmodal__heading">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" width="20" height="20">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 0 1-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 0 1 4.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0 1 12 15a9.065 9.065 0 0 0-6.23.693L5 14.5m14.8.8 1.402 1.402c1.232 1.232.65 3.318-1.067 3.611A48.309 48.309 0 0 1 12 21c-2.773 0-5.491-.235-8.135-.687-1.718-.293-2.3-2.379-1.067-3.61L5 14.5" />
                                </svg>
                                Composition
                            </h4>
                            <p className="pmodal__text">{product.composition}</p>
                        </div>
                    )}

                    {product.dosage && (
                        <div className="pmodal__section pmodal__section--inline">
                            <h4 className="pmodal__heading">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" width="20" height="20">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v17.25m0 0c-1.472 0-2.882.265-4.185.75M12 20.25c1.472 0 2.882.265 4.185.75M18.75 4.97A48.416 48.416 0 0 0 12 4.5c-2.291 0-4.545.16-6.75.47m13.5 0c1.01.143 2.01.317 3 .52m-3-.52 2.62 10.726c.122.499-.106 1.028-.589 1.202a5.988 5.988 0 0 1-2.031.352 5.988 5.988 0 0 1-2.031-.352c-.483-.174-.711-.703-.59-1.202L18.75 4.971Zm-16.5.52c.99-.203 1.99-.377 3-.52m0 0 2.62 10.726c.122.499-.106 1.028-.589 1.202a5.989 5.989 0 0 1-2.031.352 5.989 5.989 0 0 1-2.031-.352c-.483-.174-.711-.703-.59-1.202L5.25 4.971Z" />
                                </svg>
                                Dosage
                            </h4>
                            <p className="pmodal__text">{product.dosage}</p>
                        </div>
                    )}

                    <div className="pmodal__actions">
                        <a href="#contact" className="btn btn-primary" onClick={onClose}>
                            Contact Us
                        </a>
                        <button type="button" className="btn btn-secondary" onClick={onClose}>
                            Close
                        </button>
                    </div>
                </div>
            </div>
        </div>,
        document.body
    );
};

const Products = () => {
    const [activeCategory, setActiveCategory] = useState('agriculturalFootprint');
    const [selectedProduct, setSelectedProduct] = useState(null);

    return (
        <section className="products section" id="products">
            <div className="container">
                <div className="section-header">
                    <h2>
                        Our <span className="text-green">Products</span>
                    </h2>
                    <p>
                        Innovative bioenzyme solutions for sustainable growth across industries
                    </p>
                </div>

                {/* Category Tabs */}
                <div className="products__tabs">
                    {productCategories.map((category) => (
                        <button
                            key={category.id}
                            className={`products__tab ${activeCategory === category.id ? 'products__tab--active' : ''}`}
                            onClick={() => setActiveCategory(category.id)}
                        >
                            <span className="products__tab-label">{category.label}</span>
                        </button>
                    ))}
                </div>

                {/* Product Grid */}
                <div className="products__grid">
                    {products[activeCategory]?.map((product) => (
                        <div
                            key={product.id}
                            className="products__card"
                            onClick={() => setSelectedProduct(product)}
                        >
                            <div className="products__card-image">
                                <img src={product.image} alt={product.name} />
                            </div>
                            <div className="products__card-body">
                                <h3 className="products__card-title">{product.name}</h3>
                                <p className="products__card-desc">{product.description}</p>
                                <span className="products__card-link">
                                    Learn More
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" width="14" height="14">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                                    </svg>
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
        </section>
    );
};

export default Products;
