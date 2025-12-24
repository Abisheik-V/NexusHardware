import React, { useEffect, useState } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { Link } from 'react-router-dom';

const Refurbished = () => {
    useEffect(() => {
        AOS.init({
            duration: 1000,
            once: true,
            mirror: false
        });
    }, []);

    // Internal Cart State (Sync with localStorage)
    const [cartCount, setCartCount] = useState(() => {
        const savedCart = localStorage.getItem('nexus_cart');
        return savedCart ? JSON.parse(savedCart).length : 0;
    });

    const addToCart = (product) => {
        const savedCart = JSON.parse(localStorage.getItem('nexus_cart')) || [];
        const existingItemIndex = savedCart.findIndex(item => item.id === product.id);

        if (existingItemIndex > -1) {
            savedCart[existingItemIndex].quantity += 1;
        } else {
            const priceNumber = parseFloat(product.price.replace(/[^0-9.]/g, ''));
            savedCart.push({
                ...product,
                price: priceNumber,
                quantity: 1
            });
        }

        localStorage.setItem('nexus_cart', JSON.stringify(savedCart));
        setCartCount(savedCart.length);
        alert(`${product.name} added to cart!`);
    };

    const refurbishedProducts = [
        { id: 101, name: "RTX 3080 Founders (Open Box)", price: "$499", image: "https://images.unsplash.com/photo-1591488320449-011701bb6704?q=80&w=2670&auto=format&fit=crop", category: "Graphics Card" },
        { id: 102, name: "Ryzen 9 5950X (Refurbished)", price: "$299", image: "https://images.unsplash.com/photo-1555616635-640960031f58?q=80&w=2574&auto=format&fit=crop", category: "Processor" },
        { id: 103, name: "MacBook Pro M1 16GB", price: "$899", image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca4?q=80&w=2526&auto=format&fit=crop", category: "Laptop" },
        { id: 104, name: "Sony WH-1000XM4", price: "$199", image: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?q=80&w=2588&auto=format&fit=crop", category: "Audio" },
        { id: 105, name: "Samsung Odyssey G9 (Grade B)", price: "$799", image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?q=80&w=2670&auto=format&fit=crop", category: "Monitor" },
        { id: 106, name: "Keychron K2 V2", price: "$59", image: "https://images.unsplash.com/photo-1595225476474-87563907a212?q=80&w=2671&auto=format&fit=crop", category: "Peripherals" },
    ];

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
                                <Link className="nav-link" to="/build-pc">Build PC</Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link active" to="/refurbished">Refurbished</Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link" to="/support">Support</Link>
                            </li>
                            <li className="nav-item ms-lg-3">
                                <Link to="/cart" className="btn btn-custom">
                                    Cart <span className="badge bg-light text-dark ms-1">{cartCount}</span>
                                </Link>
                            </li>
                        </ul>
                    </div>
                </div>
            </nav>

            {/* Refurbished Hero */}
            <header className="refurbished-hero">
                <div className="container hero-content">
                    <h1 className="display-4 fw-bold text-white mb-3" data-aos="fade-down">Certified Refurbished</h1>
                    <p className="lead text-white-50" data-aos="fade-up">Premium gear, restored to perfection. Unbeatable prices.</p>
                </div>
            </header>

            {/* Products Grid */}
            <section className="py-5">
                <div className="container">
                    <div className="row g-4">
                        {refurbishedProducts.map((product, index) => (
                            <div className="col-12 col-md-6 col-lg-4" key={product.id} data-aos="fade-up" data-aos-delay={index * 50}>
                                <div className="product-card three-d-card h-100">
                                    <div className="position-relative">
                                        <img src={product.image} alt={product.name} className="product-img" />
                                        <span className="badge bg-success position-absolute top-0 start-0 m-3">Refurbished</span>
                                        <span className="badge bg-danger position-absolute top-0 end-0 m-3">Sale</span>
                                    </div>
                                    <div className="card-body">
                                        <h5 className="product-title">{product.name}</h5>
                                        <div className="product-price text-success">{product.price}</div>
                                        <button
                                            className="btn btn-outline-success w-100 rounded-pill"
                                            onClick={() => addToCart(product)}
                                        >
                                            Add to Cart
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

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

export default Refurbished;
