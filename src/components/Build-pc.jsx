import React, { useEffect, useState } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { Link } from 'react-router-dom';

const BuildPc = () => {
    useEffect(() => {
        AOS.init({
            duration: 1000,
            once: true,
            mirror: false
        });
    }, []);

    // --- Data: Options for each category ---
    const componentOptions = {
        Processor: [
            { id: 'cpu1', name: 'Intel Core i9-14900K', price: 589, image: 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?q=80&w=2574&auto=format&fit=crop' },
            { id: 'cpu2', name: 'AMD Ryzen 9 7950X3D', price: 699, image: 'https://images.unsplash.com/photo-1555616635-640960031f58?q=80&w=2574&auto=format&fit=crop' },
            { id: 'cpu3', name: 'Intel Core i7-13700K', price: 409, image: 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?q=80&w=2574&auto=format&fit=crop' }, // Reusing generic CPU
        ],
        "Graphics Card": [
            { id: 'gpu1', name: 'NVIDIA RTX 4090', price: 1599, image: 'https://images.unsplash.com/photo-1591488320449-011701bb6704?q=80&w=2670&auto=format&fit=crop' },
            { id: 'gpu2', name: 'NVIDIA RTX 4080 Super', price: 999, image: 'https://images.unsplash.com/photo-1555618568-9323719b48c3?q=80&w=2574&auto=format&fit=crop' },
            { id: 'gpu3', name: 'AMD Radeon RX 7900 XTX', price: 949, image: 'https://images.unsplash.com/photo-1624705002806-5d72df19c3ad?q=80&w=2669&auto=format&fit=crop' },
        ],
        Motherboard: [
            { id: 'mobo1', name: 'ASUS ROG Maximus Z790', price: 699, image: 'https://images.unsplash.com/photo-1544652478-6653e09f1826?q=80&w=2670&auto=format&fit=crop' },
            { id: 'mobo2', name: 'MSI MAG X670E Tomahawk', price: 299, image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2670&auto=format&fit=crop' },
        ],
        Memory: [
            { id: 'ram1', name: 'Corsair Dominator 64GB DDR5', price: 289, image: 'https://images.unsplash.com/photo-1562976540-1502c2145186?q=80&w=2669&auto=format&fit=crop' },
            { id: 'ram2', name: 'G.Skill Trident Z5 32GB', price: 139, image: 'https://images.unsplash.com/photo-1535295972055-1c762f4483e5?q=80&w=2581&auto=format&fit=crop' },
        ],
        Storage: [
            { id: 'ssd1', name: 'Samsung 990 Pro 2TB NVMe', price: 179, image: 'https://images.unsplash.com/photo-1628557044797-121a3036a5c2?q=80&w=2670&auto=format&fit=crop' },
            { id: 'ssd2', name: 'WD Black SN850X 4TB', price: 399, image: 'https://images.unsplash.com/photo-1531492353347-152e2570ce29?q=80&w=2692&auto=format&fit=crop' },
        ],
        Cooling: [
            { id: 'cool1', name: 'NZXT Kraken Z73 RGB', price: 279, image: 'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?q=80&w=2574&auto=format&fit=crop' },
            { id: 'cool2', name: 'Noctua NH-D15 Chromax', price: 119, image: 'https://images.unsplash.com/photo-1544731612-de7f96afe55f?q=80&w=2670&auto=format&fit=crop' },
        ],
        "Power Supply": [
            { id: 'psu1', name: 'ASUS ROG Thor 1000W P2', price: 329, image: 'https://images.unsplash.com/photo-1555680202-c86f0e12f086?q=80&w=2670&auto=format&fit=crop' },
            { id: 'psu2', name: 'Corsair RM1000x', price: 189, image: 'https://images.unsplash.com/photo-1587202372616-b4345a271442?q=80&w=2874&auto=format&fit=crop' }, // Generic internal
        ],
        Case: [
            { id: 'case1', name: 'Lian Li O11 Dynamic Evo', price: 169, image: 'https://images.unsplash.com/photo-1587202372634-32705e3bf49c?q=80&w=2669&auto=format&fit=crop' },
            { id: 'case2', name: 'Hyte Y60 Red', price: 199, image: 'https://images.unsplash.com/photo-1616423640778-28d1b53229bd?q=80&w=2670&auto=format&fit=crop' },
        ]
    };

    const builderCategories = [
        { title: "Processor", icon: "bi-cpu", desc: "Select the brain of your PC" },
        { title: "Graphics Card", icon: "bi-gpu-card", desc: "Choose your visual powerhouse" },
        { title: "Motherboard", icon: "bi-motherboard", desc: "The foundation of your build" },
        { title: "Memory", icon: "bi-memory", desc: "High-speed RAM for multitasking" },
        { title: "Storage", icon: "bi-device-ssd", desc: "NVMe SSDs for fast load times" },
        { title: "Cooling", icon: "bi-fan", desc: "Keep your temperatures low" },
        { title: "Power Supply", icon: "bi-plug", desc: "Reliable power delivery" },
        { title: "Case", icon: "bi-box", desc: "Showcase your hardware" },
    ];

    // --- State ---
    const [selectedCategory, setSelectedCategory] = useState(null); // Category name currently being selected
    const [buildState, setBuildState] = useState({}); // { "Processor": { productObj }, ... }
    const [totalPrice, setTotalPrice] = useState(0);

    // Update total price whenever buildState changes
    useEffect(() => {
        const newTotal = Object.values(buildState).reduce((sum, item) => sum + item.price, 0);
        setTotalPrice(newTotal);
    }, [buildState]);

    const handleSelectPart = (category, product) => {
        setBuildState(prev => ({
            ...prev,
            [category]: product
        }));
        setSelectedCategory(null); // Close modal
    };

    const handleRemovePart = (category, e) => {
        e.stopPropagation(); // Prevent opening modal when clicking remove
        const newState = { ...buildState };
        delete newState[category];
        setBuildState(newState);
    };

    return (
        <div className="home-wrapper">
            {/* Navbar - Sticky Top */}
            <nav className="navbar navbar-expand-lg navbar-dark navbar-custom fixed-top">
                <div className="container">
                    <Link className="navbar-brand" to="/">
                        <i className="bi bi-motherboard me-2 text-primary"></i>NEXUS HARDWARE
                    </Link>
                    <button
                        className="navbar-toggler"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#navbarNav"
                        aria-controls="navbarNav"
                        aria-expanded="false"
                        aria-label="Toggle navigation"
                    >
                        <span className="navbar-toggler-icon"></span>
                    </button>
                    <div className="collapse navbar-collapse" id="navbarNav">
                        <ul className="navbar-nav ms-auto align-items-center">
                            <li className="nav-item">
                                <Link className="nav-link" to="/">Home</Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link" to="/shop">Shop</Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link active" to="/build-pc">Build PC</Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link" to="/support">Support</Link>
                            </li>
                            <li className="nav-item ms-lg-3">
                                <Link to="/cart" className="btn btn-custom">
                                    Cart <span className="badge bg-light text-dark ms-1">0</span>
                                </Link>
                            </li>
                        </ul>
                    </div>
                </div>
            </nav>

            {/* Builder Header */}
            <header className="build-hero">
                <div className="container hero-content">
                    <h1 className="display-4 fw-bold text-white mb-3" data-aos="fade-down">Custom PC Builder</h1>
                    <p className="lead text-white-50" data-aos="fade-up">Select your components and build your dream machine.</p>
                </div>
            </header>

            {/* Builder Grid */}
            <section className="py-5">
                <div className="container">
                    <div className="row g-4">
                        {builderCategories.map((cat, index) => {
                            const selectedPart = buildState[cat.title];
                            return (
                                <div className="col-md-6 col-lg-3" key={index} data-aos="zoom-in" data-aos-delay={index * 50}>
                                    <div
                                        className={`product-card three-d-card text-center p-4 h-100 d-flex flex-column justify-content-center align-items-center ${selectedPart ? 'border-primary' : ''}`}
                                        style={{ cursor: 'pointer' }}
                                        onClick={() => setSelectedCategory(cat.title)}
                                    >
                                        {selectedPart ? (
                                            <>
                                                <div className="mb-3 position-relative" style={{ width: '100%', height: '150px' }}>
                                                    <img src={selectedPart.image} alt={selectedPart.name} style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '10px' }} />
                                                    <button
                                                        className="btn btn-danger btn-sm position-absolute top-0 end-0 m-1 rounded-circle"
                                                        onClick={(e) => handleRemovePart(cat.title, e)}
                                                    >
                                                        <i className="bi bi-x"></i>
                                                    </button>
                                                </div>
                                                <h5 className="text-white mb-1">{selectedPart.name}</h5>
                                                <p className="text-primary fw-bold mb-0">${selectedPart.price}</p>
                                            </>
                                        ) : (
                                            <>
                                                <div className="display-4 text-primary mb-3">
                                                    <i className={`bi ${cat.icon}`}></i>
                                                </div>
                                                <h4 className="text-light mb-2">{cat.title}</h4>
                                                <p className="text-muted small mb-3">{cat.desc}</p>
                                                <button className="btn btn-outline-primary btn-sm rounded-pill px-4 mt-auto">Select</button>
                                            </>
                                        )}
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    <div className="text-center mt-5" data-aos="fade-up">
                        <div className="p-4 border border-light border-opacity-10 rounded-4 d-inline-block bg-darker">
                            <h4 className="text-white mb-3">Total Estimated Price: <span className="text-primary">${totalPrice.toLocaleString()}</span></h4>
                            <button className="btn btn-custom btn-lg w-100">Review & Checkout</button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Selection Modal (Simple Custom Implementation) */}
            {selectedCategory && (
                <div className="modal d-block" style={{ background: 'rgba(0,0,0,0.8)' }} onClick={() => setSelectedCategory(null)}>
                    <div className="modal-dialog modal-dialog-centered modal-lg" onClick={e => e.stopPropagation()}>
                        <div className="modal-content bg-dark border border-light border-opacity-10">
                            <div className="modal-header border-bottom border-light border-opacity-10">
                                <h5 className="modal-title text-white">Select {selectedCategory}</h5>
                                <button type="button" className="btn-close btn-close-white" onClick={() => setSelectedCategory(null)}></button>
                            </div>
                            <div className="modal-body">
                                <div className="row g-3">
                                    {componentOptions[selectedCategory]?.map((option) => (
                                        <div className="col-md-6" key={option.id}>
                                            <div className="product-card p-3 d-flex align-items-center">
                                                <img src={option.image} alt={option.name} style={{ width: '80px', height: '80px', objectFit: 'cover', borderRadius: '8px' }} className="me-3" />
                                                <div className="flex-grow-1">
                                                    <h6 className="text-white mb-1">{option.name}</h6>
                                                    <p className="text-primary fw-bold mb-0">${option.price}</p>
                                                </div>
                                                <button className="btn btn-sm btn-custom" onClick={() => handleSelectPart(selectedCategory, option)}>Add</button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Rich Footer */}
            <footer className="footer">
                <div className="container">
                    <div className="row g-4">
                        {/* Brand Column */}
                        <div className="col-lg-4 col-md-6">
                            <Link to="/" className="footer-brand">NEXUS HARDWARE</Link>
                            <p className="footer-desc">
                                Your one-stop destination for premium PC components, custom builds, and gaming peripherals. We build dreams, one frame at a time.
                            </p>
                            <div className="social-icons mt-4">
                                <a href="#"><i className="bi bi-facebook"></i></a>
                                <a href="#"><i className="bi bi-twitter-x"></i></a>
                                <a href="#"><i className="bi bi-instagram"></i></a>
                                <a href="#"><i className="bi bi-youtube"></i></a>
                            </div>
                        </div>

                        {/* Quick Links */}
                        <div className="col-lg-2 col-md-6">
                            <h5>Quick Links</h5>
                            <ul className="footer-links">
                                <li><Link to="/">Home</Link></li>
                                <li><Link to="/shop">Shop All</Link></li>
                                <li><Link to="/build-pc">Custom Builder</Link></li>
                                <li><Link to="/refurbished">Refurbished</Link></li>
                            </ul>
                        </div>

                        {/* Support */}
                        <div className="col-lg-2 col-md-6">
                            <h5>Support</h5>
                            <ul className="footer-links">
                                <li><Link to="/faq">FAQ</Link></li>
                                <li><Link to="/tracking">Order Tracking</Link></li>
                                <li><Link to="/returns">Returns Policy</Link></li>
                                <li><Link to="/contact">Contact Us</Link></li>
                            </ul>
                        </div>

                        {/* Newsletter */}
                        <div className="col-lg-4 col-md-6">
                            <h5>Stay Updated</h5>
                            <p className="text-white-50 mb-4">Subscribe to get special offers, free giveaways, and once-in-a-lifetime deals.</p>
                            <form className="newsletter-form position-relative">
                                <input type="email" className="form-control text-white" placeholder="Enter your email" />
                                <button type="submit" className="btn btn-custom position-absolute top-0 end-0 m-1 px-4 py-1" style={{ height: 'calc(100% - 8px)' }}>Join</button>
                            </form>
                        </div>
                    </div>

                    <div className="copyright">
                        <div className="row align-items-center">
                            <div className="col-md-6 text-center text-md-start">
                                <p className="mb-0">&copy; 2024 Nexus Hardware. All rights reserved.</p>
                            </div>
                            <div className="col-md-6 text-center text-md-end mt-3 mt-md-0">
                                <ul className="list-inline mb-0">
                                    <li className="list-inline-item me-3"><Link to="/privacy" className="text-white-50 text-decoration-none">Privacy Policy</Link></li>
                                    <li className="list-inline-item"><Link to="/terms" className="text-white-50 text-decoration-none">Terms of Service</Link></li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default BuildPc;
