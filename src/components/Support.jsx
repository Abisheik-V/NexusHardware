import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { Link } from 'react-router-dom';

const Support = () => {
    useEffect(() => {
        AOS.init({
            duration: 1000,
            once: true,
            mirror: false
        });
    }, []);

    const faqs = [
        {
            question: "How long does shipping take?",
            answer: "We offer next-day shipping on all pre-built systems. Custom builds typically take 3-5 business days to assemble and test before shipping."
        },
        {
            question: "What is your warranty policy?",
            answer: "All Nexus Hardware PCs come with a comprehensive 2-year warranty covering parts and labor. Individual components carry their manufacturer warranties."
        },
        {
            question: "Do you offer international shipping?",
            answer: "Yes, we ship globally! Shipping rates and times vary by location. You can calculate shipping costs at checkout."
        },
        {
            question: "Can I upgrade my PC later?",
            answer: "Absolutely. All our builds use standard off-the-shelf components, making them fully upgradeable. We also offer trade-in programs for GPUs."
        }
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
                                <Link className="nav-link active" to="/support">Support</Link>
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

            {/* Support Hero */}
            <header className="support-hero">
                <div className="container hero-content">
                    <h1 className="display-4 fw-bold text-white mb-3" data-aos="fade-down">How can we help?</h1>
                    <p className="lead text-white-50" data-aos="fade-up">Support, FAQs, and expert advice for your hardware.</p>
                </div>
            </header>

            <section className="py-5">
                <div className="container">
                    <div className="row g-5">
                        {/* Contact Form */}
                        <div className="col-lg-6" data-aos="fade-right">
                            <div className="product-card three-d-card p-5 h-100">
                                <h3 className="text-white mb-4">Contact Us</h3>
                                <form>
                                    <div className="mb-3">
                                        <label className="form-label text-white-50">Name</label>
                                        <input type="text" className="form-control bg-dark text-white border-secondary" placeholder="John Doe" />
                                    </div>
                                    <div className="mb-3">
                                        <label className="form-label text-white-50">Email</label>
                                        <input type="email" className="form-control bg-dark text-white border-secondary" placeholder="john@example.com" />
                                    </div>
                                    <div className="mb-3">
                                        <label className="form-label text-white-50">Subject</label>
                                        <select className="form-select bg-dark text-white border-secondary">
                                            <option>Order Status</option>
                                            <option>Technical Support</option>
                                            <option>Returns & Warranty</option>
                                            <option>Other</option>
                                        </select>
                                    </div>
                                    <div className="mb-4">
                                        <label className="form-label text-white-50">Message</label>
                                        <textarea className="form-control bg-dark text-white border-secondary" rows="5" placeholder="How can we help you?"></textarea>
                                    </div>
                                    <button type="submit" className="btn btn-custom w-100">Send Message</button>
                                </form>
                            </div>
                        </div>

                        {/* FAQ Section */}
                        <div className="col-lg-6" data-aos="fade-left">
                            <h3 className="text-white mb-4 ps-2">Frequently Asked Questions</h3>
                            <div className="accordion" id="faqAccordion">
                                {faqs.map((faq, index) => (
                                    <div className="accordion-item bg-transparent border-0 mb-3" key={index}>
                                        <h2 className="accordion-header">
                                            <button
                                                className="accordion-button collapsed bg-darker text-white border border-light border-opacity-10 rounded-3"
                                                type="button"
                                                data-bs-toggle="collapse"
                                                data-bs-target={`#collapse${index}`}
                                                aria-expanded="false"
                                                aria-controls={`collapse${index}`}
                                                style={{ boxShadow: 'none' }}
                                            >
                                                {faq.question}
                                            </button>
                                        </h2>
                                        <div
                                            id={`collapse${index}`}
                                            className="accordion-collapse collapse"
                                            data-bs-parent="#faqAccordion"
                                        >
                                            <div className="accordion-body text-muted border-start border-primary ms-3">
                                                {faq.answer}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="mt-5 p-4 bg-darker rounded-4 border border-light border-opacity-10 text-center">
                                <h4 className="text-white mb-3">Still need help?</h4>
                                <p className="text-white-50 mb-4">Our support team is available 24/7 via live chat.</p>
                                <button className="btn btn-outline-primary rounded-pill px-4">Start Live Chat</button>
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

export default Support;
