import React, { useEffect, useState } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { Link } from 'react-router-dom';

const Cart = () => {
    useEffect(() => {
        AOS.init({
            duration: 1000,
            once: true,
            mirror: false
        });
    }, []);

    // Initialize cart from localStorage or mock data
    const [cartItems, setCartItems] = useState(() => {
        const savedCart = localStorage.getItem('nexus_cart');
        return savedCart ? JSON.parse(savedCart) : [
            {
                id: 1,
                name: "RTX 4090 Gaming OC",
                price: 1599,
                image: "https://images.unsplash.com/photo-1591488320449-011701bb6704?q=80&w=2670&auto=format&fit=crop",
                quantity: 1
            },
            {
                id: 2,
                name: "Ryzen 9 7950X3D",
                price: 699,
                image: "https://images.unsplash.com/photo-1555616635-640960031f58?q=80&w=2574&auto=format&fit=crop",
                quantity: 1
            }
        ];
    });

    const [subtotal, setSubtotal] = useState(0);
    const [isCheckingOut, setIsCheckingOut] = useState(false);
    const shipping = 29.99;

    // Persist cart to localStorage
    useEffect(() => {
        localStorage.setItem('nexus_cart', JSON.stringify(cartItems));

        // Calculate subtotal
        const newSubtotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
        setSubtotal(newSubtotal);
    }, [cartItems]);

    const updateQuantity = (id, change) => {
        setCartItems(cartItems.map(item => {
            if (item.id === id) {
                const newQuantity = Math.max(1, item.quantity + change);
                return { ...item, quantity: newQuantity };
            }
            return item;
        }));
    };

    const removeItem = (id) => {
        setCartItems(cartItems.filter(item => item.id !== id));
    };

    const clearCart = () => {
        if (window.confirm("Are you sure you want to clear your cart?")) {
            setCartItems([]);
        }
    };

    const handleCheckout = () => {
        if (cartItems.length === 0) return;

        setIsCheckingOut(true);
        // Simulate API call
        setTimeout(() => {
            setIsCheckingOut(false);
            setCartItems([]); // Clear cart on success
            alert("Order placed successfully! Thank you for choosing Nexus Hardware.");
        }, 2000);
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
                                <Link to="/cart" className="btn btn-custom active">
                                    Cart <span className="badge bg-light text-dark ms-1">{cartItems.length}</span>
                                </Link>
                            </li>
                        </ul>
                    </div>
                </div>
            </nav>

            {/* Cart Hero */}
            <header className="py-5 mt-5 bg-darker">
                <div className="container py-5 text-center">
                    <h1 className="display-4 fw-bold text-white mb-3" data-aos="fade-down">Your Cart</h1>
                    <p className="lead text-white-50" data-aos="fade-up">Review your selected items before checkout.</p>
                </div>
            </header>

            <section className="py-5">
                <div className="container">
                    <div className="row g-5">
                        {/* Cart Items List */}
                        <div className="col-lg-8">
                            <div className="d-flex flex-column gap-3">
                                {cartItems.length === 0 ? (
                                    <div className="text-center p-5 border border-light border-opacity-10 rounded-4">
                                        <h3 className="text-white mb-3">Your cart is empty</h3>
                                        <Link to="/shop" className="btn btn-outline-primary">Continue Shopping</Link>
                                    </div>
                                ) : (
                                    <>
                                        <div className="d-flex justify-content-between align-items-center mb-2">
                                            <h5 className="text-white mb-0">Items ({cartItems.length})</h5>
                                            <button className="btn btn-sm btn-outline-danger" onClick={clearCart}>
                                                Clear Cart
                                            </button>
                                        </div>
                                        {cartItems.map((item, index) => (
                                            <div className="product-card p-4 d-flex align-items-center gap-4" key={item.id} data-aos="fade-up" data-aos-delay={index * 50}>
                                                <img src={item.image} alt={item.name} className="d-none d-sm-block rounded-3" style={{ width: '100px', height: '100px', objectFit: 'cover' }} />
                                                <div className="flex-grow-1">
                                                    <h5 className="text-white mb-1">{item.name}</h5>
                                                    <p className="text-primary fw-bold mb-0">${item.price.toLocaleString()}</p>
                                                </div>
                                                <div className="d-flex align-items-center gap-3">
                                                    <button className="btn btn-outline-secondary btn-sm rounded-circle" onClick={() => updateQuantity(item.id, -1)}>-</button>
                                                    <span className="text-white fw-bold">{item.quantity}</span>
                                                    <button className="btn btn-outline-secondary btn-sm rounded-circle" onClick={() => updateQuantity(item.id, 1)}>+</button>
                                                </div>
                                                <button className="btn btn-outline-danger btn-sm rounded-circle" onClick={() => removeItem(item.id)}>
                                                    <i className="bi bi-trash"></i>
                                                </button>
                                            </div>
                                        ))}
                                    </>
                                )}
                            </div>
                        </div>

                        {/* Order Summary */}
                        <div className="col-lg-4">
                            <div className="product-card three-d-card p-4 h-100" data-aos="fade-left">
                                <h4 className="text-white mb-4">Order Summary</h4>
                                <div className="d-flex justify-content-between mb-3">
                                    <span className="text-white-50">Subtotal</span>
                                    <span className="text-white">${subtotal.toLocaleString()}</span>
                                </div>
                                <div className="d-flex justify-content-between mb-3">
                                    <span className="text-white-50">Shipping</span>
                                    <span className="text-white">${shipping}</span>
                                </div>
                                <hr className="border-light border-opacity-10 my-4" />
                                <div className="d-flex justify-content-between mb-4">
                                    <span className="h5 text-white">Total</span>
                                    <span className="h4 text-primary">${(subtotal + (cartItems.length > 0 ? shipping : 0)).toLocaleString()}</span>
                                </div>
                                <button
                                    className="btn btn-custom w-100 py-3 mb-3"
                                    onClick={handleCheckout}
                                    disabled={isCheckingOut || cartItems.length === 0}
                                >
                                    {isCheckingOut ? (
                                        <span><span className="spinner-border spinner-border-sm me-2"></span>Processing...</span>
                                    ) : (
                                        "Proceed to Checkout"
                                    )}
                                </button>
                                <Link to="/shop" className="btn btn-outline-light w-100 py-2 rounded-pill">Continue Shopping</Link>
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

export default Cart;
