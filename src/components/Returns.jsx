import React, { useEffect, useState } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { Link } from 'react-router-dom';

const Returns = () => {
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

            {/* Returns Hero */}
            <header className="returns-hero">
                <div className="container hero-content">
                    <h1 className="display-4 fw-bold text-white mb-3" data-aos="fade-down">Returns & Refunds</h1>
                    <p className="lead text-white-50" data-aos="fade-up">Simple, transparent, and hassle-free.</p>
                </div>
            </header>

            {/* Policy Content */}
            <section className="py-5">
                <div className="container">
                    <div className="row justify-content-center">
                        <div className="col-lg-8" data-aos="fade-up">
                            {/* Section 1 */}
                            <div className="mb-5">
                                <h3 className="text-primary mb-3">30-Day Return Policy</h3>
                                <p className="text-white-50">
                                    At Nexus Hardware, we want you to be completely satisfied with your purchase. If you change your mind,
                                    you may return any new, unopened item within 30 days of delivery for a full refund.
                                </p>
                            </div>

                            {/* Section 2 */}
                            <div className="mb-5">
                                <h3 className="text-primary mb-3">Condition of Items</h3>
                                <p className="text-white-50 mb-3">
                                    To be eligible for a return, your item must be in the same condition that you received it:
                                </p>
                                <ul className="text-white-50">
                                    <li>Unopened and in original packaging</li>
                                    <li>Includes all accessories, manuals, and documentation</li>
                                    <li>Free from physical damage or signs of wear</li>
                                </ul>
                            </div>

                            {/* Section 3 */}
                            <div className="mb-5">
                                <h3 className="text-primary mb-3">Restocking Fees</h3>
                                <p className="text-white-50">
                                    Opened items that are returned for reasons other than a defect or error on our part may be subject to a
                                    15% restocking fee. Custom-built PCs are subject to a 20% restocking fee if returned for non-defect reasons.
                                </p>
                            </div>

                            {/* Section 4 */}
                            <div className="mb-5">
                                <h3 className="text-primary mb-3">How to Initiate a Return</h3>
                                <p className="text-white-50 mb-3">
                                    To start a return, please follow these steps:
                                </p>
                                <ol className="text-white-50">
                                    <li className="mb-2">Visit our <Link to="/support" className="text-primary text-decoration-none">Support Page</Link> and fill out the contact form.</li>
                                    <li className="mb-2">Select "Returns" as the subject.</li>
                                    <li className="mb-2">Include your Order ID and the reason for the return.</li>
                                    <li>Our team will respond within 24 hours with a return shipping label and instructions.</li>
                                </ol>
                            </div>

                            {/* Alert */}
                            <div className="alert alert-dark border border-secondary text-white-50 mt-5">
                                <i className="bi bi-info-circle me-2 text-"></i>
                                Refunds are processed within 5-7 business days after we receive and inspect your return.
                            </div>
                        </div>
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

export default Returns;
