import React, { useEffect, useState } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { Link } from 'react-router-dom';

const Tracking = () => {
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

    const [orderId, setOrderId] = useState('');
    const [email, setEmail] = useState('');
    const [status, setStatus] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleTrack = (e) => {
        e.preventDefault();
        setLoading(true);
        setStatus(null);

        // Simulate API call
        setTimeout(() => {
            setLoading(false);
            // Randomly simulate a status for demo purposes
            const statuses = [
                { state: 'Processing', message: 'Your order is being prepared.', progress: 25 },
                { state: 'Shipped', message: 'Your order is on the way!', progress: 75 },
                { state: 'Delivered', message: 'Your order has been delivered.', progress: 100 },
                { state: 'Not Found', message: 'Order ID not found. Please check and try again.', progress: 0 }
            ];
            // Deterministic mock based on length of input to give consistent result for same ID
            const index = orderId.length % statuses.length;
            setStatus(statuses[index]);
        }, 1500);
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

            {/* Tracking Hero */}
            <header className="tracking-hero">
                <div className="container hero-content">
                    <h1 className="display-4 fw-bold text-white mb-3" data-aos="fade-down">Track Your Order</h1>
                    <p className="lead text-white-50" data-aos="fade-up">Enter your order details to see real-time updates.</p>
                </div>
            </header>

            {/* Tracking Form Section */}
            <section className="py-5">
                <div className="container">
                    <div className="row justify-content-center">
                        <div className="col-lg-6" data-aos="fade-up">
                            <div className="product-card three-d-card p-5">
                                <form onSubmit={handleTrack}>
                                    <div className="mb-4">
                                        <label className="form-label text-white-50">Order ID</label>
                                        <input
                                            type="text"
                                            className="form-control bg-dark border-secondary text-white"
                                            placeholder="e.g., NEX-12345"
                                            value={orderId}
                                            onChange={(e) => setOrderId(e.target.value)}
                                            required
                                        />
                                    </div>
                                    <div className="mb-4">
                                        <label className="form-label text-white-50">Email Address</label>
                                        <input
                                            type="email"
                                            className="form-control bg-dark border-secondary text-white"
                                            placeholder="your@email.com"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            required
                                        />
                                    </div>
                                    <button type="submit" className="btn btn-primary w-100 rounded-pill" disabled={loading}>
                                        {loading ? 'Tracking...' : 'Track Order'}
                                    </button>
                                </form>

                                {status && (
                                    <div className="mt-5 text-center animate__animated animate__fadeIn">
                                        {status.state === 'Not Found' ? (
                                            <div className="alert alert-danger border-0 text-white" style={{ background: 'rgba(220, 53, 69, 0.2)' }}>
                                                {status.message}
                                            </div>
                                        ) : (
                                            <>
                                                <h4 className={`mb-3 ${status.progress === 100 ? 'text-success' : 'text-primary'}`}>
                                                    {status.state}
                                                </h4>
                                                <p className="text-white-50 mb-3">{status.message}</p>
                                                <div className="progress" style={{ height: '10px', backgroundColor: 'rgba(255,255,255,0.1)' }}>
                                                    <div
                                                        className={`progress-bar ${status.progress === 100 ? 'bg-success' : 'bg-primary'}`}
                                                        role="progressbar"
                                                        style={{ width: `${status.progress}%` }}
                                                    ></div>
                                                </div>
                                            </>
                                        )}
                                    </div>
                                )}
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

export default Tracking;
