import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import '../assets/style/style.css';
import { Link } from 'react-router-dom';

const Index = () => {
    useEffect(() => {
        AOS.init({
            duration: 1000,
            once: true,
            mirror: false
        });
    }, []);

    const products = [
        {
            id: 1,
            name: "RTX 4090 Gaming OC",
            price: "$1,599",
            image: "https://images.unsplash.com/photo-1591488320449-011701bb6704?q=80&w=2670&auto=format&fit=crop",
            category: "Graphics Card"
        },
        {
            id: 2,
            name: "Ryzen 9 7950X3D",
            price: "$699",
            image: "https://platform.theverge.com/wp-content/uploads/sites/2/chorus/uploads/chorus_asset/file/24456324/236550_AMD_Ryzen_9_7950X3D_TWarren_0001.jpg?quality=90&strip=all&crop=16.887254901961,0,66.225490196078,100", // Generic CPU/Mobo image
            category: "Processor"
        },
        {
            id: 3,
            name: "Corsair Dominator 64GB",
            price: "$289",
            image: "https://images.unsplash.com/photo-1562976540-1502c2145186?q=80&w=2669&auto=format&fit=crop", // RAM image
            category: "Memory"
        },
        {
            id: 4,
            name: "Lian Li O11 Dynamic",
            price: "$169",
            image: "https://images.unsplash.com/photo-1587202372634-32705e3bf49c?q=80&w=2669&auto=format&fit=crop", // PC Case
            category: "Chassis"
        }
    ];

    return (
        <div className="home-wrapper">
            {/* Navbar - Sticky Top */}
            <nav className="navbar navbar-expand-lg navbar-dark navbar-custom fixed-top">
                <div className="container">
                    <Link className="navbar-brand me-auto" to="/">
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
                                <Link className="nav-link active" to="/">Home</Link>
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
                                    Cart <span className="badge bg-light text-dark ms-1">0</span>
                                </Link>
                            </li>
                        </ul>
                    </div>
                </div>
            </nav>

            {/* Parallax Hero Section */}
            <header className="parallax-hero">
                <div className="container hero-content">
                    <div className="row justify-content-center">
                        <div className="col-lg-8" data-aos="fade-up">
                            <h1>Ultimate Performance Awaits</h1>
                            <p>Upgrade your battle station with the latest cutting-edge PC hardware.</p>
                            <div className="d-flex justify-content-center gap-3">
                                <Link to="/shop" className="btn btn-custom btn-lg">Shop Now</Link>
                                <button className="btn btn-outline-light btn-lg rounded-pill px-4">Learn More</button>
                            </div>

                            <div className="row mt-5 g-4 text-start">
                                <div className="col-md-4 d-flex align-items-center justify-content-center justify-content-md-start">
                                    <div className="display-5 text-primary me-3"><i className="bi bi-cpu-fill"></i></div>
                                    <div>
                                        <h5 className="mb-0 fw-bold">Custom Builds</h5>
                                        <small className="text-white-50">Tailored to your needs</small>
                                    </div>
                                </div>
                                <div className="col-md-4 d-flex align-items-center justify-content-center justify-content-md-start">
                                    <div className="display-5 text-primary me-3"><i className="bi bi-truck"></i></div>
                                    <div>
                                        <h5 className="mb-0 fw-bold">Global Shipping</h5>
                                        <small className="text-white-50">Fast & Secure Delivery</small>
                                    </div>
                                </div>
                                <div className="col-md-4 d-flex align-items-center justify-content-center justify-content-md-start">
                                    <div className="display-5 text-primary me-3"><i className="bi bi-shield-check"></i></div>
                                    <div>
                                        <h5 className="mb-0 fw-bold">Verified Quality</h5>
                                        <small className="text-white-50">100% Authentic Parts</small>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </header>

            {/* Featured Products */}
            <section className="py-5" id="products">
                <div className="container py-5">
                    <div className="section-title" data-aos="fade-up">
                        <h2>Trending Gear</h2>
                        <p className="text-white-50 mt-2">Handpicked selection for elite gamers</p>
                    </div>

                    <div className="row g-4">
                        {products.map((product, index) => (
                            <div className="col-12 col-md-6 col-lg-3" key={product.id} data-aos="fade-up" data-aos-delay={index * 100}>
                                <div className="product-card three-d-card">
                                    <div className="position-relative">
                                        <img src={product.image} alt={product.name} className="product-img" />
                                        <span className="badge bg-primary position-absolute top-0 start-0 m-3">{product.category}</span>
                                    </div>
                                    <div className="card-body">
                                        <h5 className="product-title">{product.name}</h5>
                                        <div className="product-price">{product.price}</div>
                                        <button className="btn btn-outline-primary w-100 rounded-pill">Add to Cart</button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="text-center mt-5">
                        <Link to="/shop" className="btn btn-outline-light rounded-pill px-5 py-2">View All Products</Link>
                    </div>
                </div>
            </section>

            {/* Parallax Showcase Strip */}
            < section className="parallax-showcase" >
                <div className="container" data-aos="fade-up">
                    <div className="row">
                        <div className="col-lg-6">
                            <div className="glass-card p-5">
                                <h2 className="display-4 fw-bold text-white mb-4">Built for the Elite</h2>
                                <p className="lead text-light mb-4">
                                    Experience gaming at its absolute peak. Our workstations are engineered with the world's most powerful components, ensuring zero lag and maximum FPS.
                                </p>
                                <ul className="list-unstyled text-light mb-4">
                                    <li className="mb-2"><i className="bi bi-check-circle-fill text-primary me-2"></i>Liquid Cooled Perfection</li>
                                    <li className="mb-2"><i className="bi bi-check-circle-fill text-primary me-2"></i>Cable Managed by Pros</li>
                                    <li className="mb-2"><i className="bi bi-check-circle-fill text-primary me-2"></i>Stress Tested for 48 Hours</li>
                                </ul>
                                <Link to="/build-pc" className="btn btn-custom px-4 py-2">Start Your Build</Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section >

            {/* Setup Gallery Grid */}
            < section className="py-5" >
                <div className="container py-5">
                    <div className="section-title" data-aos="fade-up">
                        <h2>Masterpiece Gallery</h2>
                        <p className="text-white-50 mt-2">See what we've built for others</p>
                    </div>
                    <div className="row g-4">
                        <div className="col-md-4" data-aos="zoom-in">
                            <div className="setup-card three-d-card">
                                <img src="https://images.unsplash.com/photo-1598550476439-6847785fcea6?q=80&w=2670&auto=format&fit=crop" alt="Setup 1" className="setup-img" />
                                <div className="setup-overlay">
                                    <h5 className="text-white">Arctic Beast</h5>
                                    <p className="text-white-50 small mb-0">RTX 4090 • White Build</p>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-4" data-aos="zoom-in" data-aos-delay="100">
                            <div className="setup-card three-d-card">
                                <img src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=2670&auto=format&fit=crop" alt="Setup 2" className="setup-img" />
                                <div className="setup-overlay">
                                    <h5 className="text-white">Neon Cyberpunk</h5>
                                    <p className="text-white-50 small mb-0">Custom Loop • RGB Overload</p>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-4" data-aos="zoom-in" data-aos-delay="200">
                            <div className="setup-card three-d-card">
                                <img src="https://images.unsplash.com/photo-1624705002806-5d72df19c3ad?q=80&w=2669&auto=format&fit=crop" alt="Setup 3" className="setup-img" />
                                <div className="setup-overlay">
                                    <h5 className="text-white">Streamer Pro</h5>
                                    <p className="text-white-50 small mb-0">Dual PC Setup • Audio Interface</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section >

            {/* Features/Info Section */}
            < section className="py-5 bg-darker" >
                <div className="container">
                    <div className="row g-4 text-center">
                        <div className="col-md-4" data-aos="fade-right">
                            <div className="p-4 border border-light border-opacity-10 rounded-4 h-100">
                                <h3 className="text-primary mb-3">🚀 Fast Shipping</h3>
                                <p className="text-white-50">Get your gear delivered next-day with our premium shipping partners.</p>
                            </div>
                        </div>
                        <div className="col-md-4" data-aos="fade-up">
                            <div className="p-4 border border-light border-opacity-10 rounded-4 h-100">
                                <h3 className="text-primary mb-3">🛡️ 2-Year Warranty</h3>
                                <p className="text-white-50">All our builds and parts come with comprehensive warranty coverage.</p>
                            </div>
                        </div>
                        <div className="col-md-4" data-aos="fade-left">
                            <div className="p-4 border border-light border-opacity-10 rounded-4 h-100">
                                <h3 className="text-primary mb-3">💡 Expert Support</h3>
                                <p className="text-white-50">24/7 technical support from our team of hardware enthusiasts.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section >

            {/* Rich Footer */}
            < footer className="footer" >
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
            </footer >
        </div >
    );
}

export default Index;
