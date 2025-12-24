import React, { useEffect, useState } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { Link } from 'react-router-dom';

const Contact = () => {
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

            {/* Contact Hero */}
            <header className="contact-hero">
                <div className="container hero-content">
                    <h1 className="display-4 fw-bold text-white mb-3" data-aos="fade-down">Contact Us</h1>
                    <p className="lead text-white-50" data-aos="fade-up">We'd love to hear from you.</p>
                </div>
            </header>

            {/* Contact Content */}
            <section className="py-5">
                <div className="container">
                    <div className="row g-5">
                        {/* Contact Form */}
                        <div className="col-lg-7" data-aos="fade-right">
                            <div className="product-card three-d-card p-5 h-100">
                                <h3 className="text-white mb-4">Send us a Message</h3>
                                <form>
                                    <div className="row g-3">
                                        <div className="col-md-6">
                                            <div className="form-floating mb-3">
                                                <input type="text" className="form-control bg-dark border-secondary text-white" id="name" placeholder="John Doe" />
                                                <label htmlFor="name" className="text-white-50">Name</label>
                                            </div>
                                        </div>
                                        <div className="col-md-6">
                                            <div className="form-floating mb-3">
                                                <input type="email" className="form-control bg-dark border-secondary text-white" id="email" placeholder="name@example.com" />
                                                <label htmlFor="email" className="text-white-50">Email</label>
                                            </div>
                                        </div>
                                        <div className="col-12">
                                            <div className="form-floating mb-3">
                                                <input type="text" className="form-control bg-dark border-secondary text-white" id="subject" placeholder="Subject" />
                                                <label htmlFor="subject" className="text-white-50">Subject</label>
                                            </div>
                                        </div>
                                        <div className="col-12">
                                            <div className="form-floating mb-3">
                                                <textarea className="form-control bg-dark border-secondary text-white" placeholder="Leave a comment here" id="message" style={{ height: '150px' }}></textarea>
                                                <label htmlFor="message" className="text-white-50">Message</label>
                                            </div>
                                        </div>
                                        <div className="col-12">
                                            <button type="button" className="btn btn-primary w-100 rounded-pill py-3" onClick={() => alert('Message Sent!')}>Send Message</button>
                                        </div>
                                    </div>
                                </form>
                            </div>
                        </div>

                        {/* Contact Info */}
                        <div className="col-lg-5" data-aos="fade-left">
                            <div className="d-flex flex-column gap-4 h-100">
                                <div className="product-card three-d-card p-4">
                                    <div className="d-flex align-items-center mb-3">
                                        <div className="display-6 text-primary me-3"><i className="bi bi-geo-alt-fill"></i></div>
                                        <div>
                                            <h5 className="text-white mb-1">Our Location</h5>
                                            <p className="text-white-50 mb-0">123 Tech Avenue, Silicon Valley, CA 94025</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="product-card three-d-card p-4">
                                    <div className="d-flex align-items-center mb-3">
                                        <div className="display-6 text-primary me-3"><i className="bi bi-envelope-fill"></i></div>
                                        <div>
                                            <h5 className="text-white mb-1">Email Us</h5>
                                            <p className="text-white-50 mb-0">support@nexushardware.com</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="product-card three-d-card p-4">
                                    <div className="d-flex align-items-center mb-3">
                                        <div className="display-6 text-primary me-3"><i className="bi bi-telephone-fill"></i></div>
                                        <div>
                                            <h5 className="text-white mb-1">Call Us</h5>
                                            <p className="text-white-50 mb-0">+1 (555) 123-4567</p>
                                        </div>
                                    </div>
                                </div>
                                {/* Map Simulation */}
                                <div className="product-card three-d-card p-0 flex-grow-1 overflow-hidden" style={{ minHeight: '200px' }}>
                                    <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=2674&auto=format&fit=crop" alt="Map" className="w-100 h-100 object-fit-cover opacity-50" />
                                </div>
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

export default Contact;
