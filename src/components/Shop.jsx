import React, { useEffect, useState } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { Link } from 'react-router-dom';

const Shop = () => {
    useEffect(() => {
        AOS.init({
            duration: 1000,
            once: true,
            mirror: false
        });
    }, []);

    // Pagination state
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 8;

    // Internal Cart State (Sync with localStorage)
    const [cartCount, setCartCount] = useState(() => {
        const savedCart = localStorage.getItem('nexus_cart');
        return savedCart ? JSON.parse(savedCart).length : 0;
    });

    const addToCart = (product) => {
        const savedCart = JSON.parse(localStorage.getItem('nexus_cart')) || [];
        const existingItemIndex = savedCart.findIndex(item => item.id === product.id);

        if (existingItemIndex > -1) {
            // Increment quantity if exists
            savedCart[existingItemIndex].quantity += 1;
        } else {
            // Add new item (parse price string to number)
            const priceNumber = parseFloat(product.price.replace(/[^0-9.]/g, ''));
            savedCart.push({
                ...product,
                price: priceNumber,
                quantity: 1
            });
        }

        localStorage.setItem('nexus_cart', JSON.stringify(savedCart));
        setCartCount(savedCart.length);

        // Use a more subtle notification or keep the alert if requested
        alert(`${product.name} added to cart!`);
    };

    const shopProducts = [
        { id: 1, name: "RTX 4090 Gaming OC", price: "$1,599", image: "https://images.unsplash.com/photo-1591488320449-011701bb6704?q=80&w=2670&auto=format&fit=crop", category: "Graphics Card" },
        { id: 2, name: "Ryzen 9 7950X3D", price: "$699", image: "https://platform.theverge.com/wp-content/uploads/sites/2/chorus/uploads/chorus_asset/file/24456324/236550_AMD_Ryzen_9_7950X3D_TWarren_0001.jpg?quality=90&strip=all&crop=16.887254901961,0,66.225490196078,100", category: "Processor" },
        { id: 3, name: "Corsair Dominator 64GB", price: "$289", image: "https://images.unsplash.com/photo-1562976540-1502c2145186?q=80&w=2669&auto=format&fit=crop", category: "Memory" },
        { id: 4, name: "Lian Li O11 Dynamic", price: "$169", image: "https://images.unsplash.com/photo-1587202372634-32705e3bf49c?q=80&w=2669&auto=format&fit=crop", category: "Chassis" },
        { id: 5, name: "Samsung 990 Pro 2TB", price: "$179", image: "https://m.media-amazon.com/images/I/81Fx6barWbL.jpg", category: "Storage" },
        { id: 6, name: "ASUS ROG Thor 1000W", price: "$329", image: "https://images.unsplash.com/photo-1555680202-c86f0e12f086?q=80&w=2670&auto=format&fit=crop", category: "Power Supply" },
        { id: 7, name: "NZXT Kraken Z73", price: "$279", image: "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?q=80&w=2574&auto=format&fit=crop", category: "Cooling" },
        { id: 8, name: "Logitech G Pro X Superlight", price: "$149", image: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?q=80&w=2565&auto=format&fit=crop", category: "Peripherals" },
        // Page 2
        { id: 9, name: "Razer BlackWidow V4", price: "$229", image: "https://images.unsplash.com/photo-1595225476474-87563907a212?q=80&w=2671&auto=format&fit=crop", category: "Peripherals" },
        { id: 10, name: "LG Ultragear 27GP950", price: "$799", image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?q=80&w=2670&auto=format&fit=crop", category: "Monitor" },
        { id: 11, name: "Intel Core i9-14900K", price: "$589", image: "https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?q=80&w=2574&auto=format&fit=crop", category: "Processor" },
        { id: 12, name: "G.Skill Trident Z5 RGB", price: "$139", image: "https://m.media-amazon.com/images/I/71b5hJJ+L0L.jpg", category: "Memory" },
        { id: 13, name: "Secretlab Titan Evo", price: "$549", image: "https://images.unsplash.com/photo-1598550476439-6847785fcea6?q=80&w=2670&auto=format&fit=crop", category: "Furniture" },
        { id: 14, name: "Elgato Stream Deck MK.2", price: "$149", image: "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?q=80&w=2564&auto=format&fit=crop", category: "Streaming" },
        { id: 15, name: "Audio-Technica AT2020", price: "$99", image: "https://m.media-amazon.com/images/I/71hEySi42HL._AC_UF350,350_QL80_.jpg", category: "Audio" },
        { id: 16, name: "Glorious Model O 2", price: "$99", image: "https://images.unsplash.com/photo-1605773527852-c546a8584ea3?q=80&w=2574&auto=format&fit=crop", category: "Peripherals" },
        // Page 3
        { id: 17, name: "Hyte Y60 Red", price: "$199", image: "https://images.unsplash.com/photo-1616423640778-28d1b53229bd?q=80&w=2670&auto=format&fit=crop", category: "Chassis" },
        { id: 18, name: "MSI Suprim Liquid 4090", price: "$1,749", image: "https://m.media-amazon.com/images/I/71mKnFnBj+L.jpg", category: "Graphics Card" },
        { id: 19, name: "ASUS ROG Maximus Z790", price: "$699", image: "https://m.media-amazon.com/images/S/aplus-media-library-service-media/90efb216-7119-4022-922f-4491fa729603.__CR0,0,300,400_PT0_SX300_V1___.png", category: "Motherboard" },
        { id: 20, name: "Seagate FireCuda 8TB", price: "$229", image: "https://m.media-amazon.com/images/I/51qjnoFYOkL.jpg", category: "Storage" },
        { id: 21, name: "Noctua NH-D15 Black", price: "$119", image: "https://images.unsplash.com/photo-1544731612-de7f96afe55f?q=80&w=2670&auto=format&fit=crop", category: "Cooling" },
        { id: 22, name: "SteelSeries Arctis Nova Pro", price: "$349", image: "https://images.unsplash.com/photo-1583394838336-acd977736f90?q=80&w=2568&auto=format&fit=crop", category: "Audio" },
        { id: 23, name: "Keychron Q1 Pro", price: "$199", image: "https://images.unsplash.com/photo-1595225476474-87563907a212?q=80&w=2671&auto=format&fit=crop", category: "Peripherals" },
        { id: 24, name: "CableMod Pro ModMesh", price: "$99", image: "https://m.media-amazon.com/images/I/71RilP0wjHL.jpg", category: "Accessories" }
    ];

    // Logic for displaying current items
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentItems = shopProducts.slice(indexOfFirstItem, indexOfLastItem);

    // Logic for page numbers
    const pageNumbers = [];
    for (let i = 1; i <= Math.ceil(shopProducts.length / itemsPerPage); i++) {
        pageNumbers.push(i);
    }

    const paginate = (pageNumber) => {
        setCurrentPage(pageNumber);
        window.scrollTo({ top: 0, behavior: 'smooth' });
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
                                <Link className="nav-link active" to="/shop">Shop</Link>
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

            {/* Shop Header */}
            <header className="shop-hero">
                <div className="container hero-content">
                    <h1 className="display-4 fw-bold text-white mb-3" data-aos="fade-down">Shop All Products</h1>
                    <p className="lead text-white-50" data-aos="fade-up">Premium hardware for ultimate performance.</p>
                </div>
            </header>

            {/* Products Grid */}
            <section className="py-5">
                <div className="container">
                    <div className="row g-4 mb-5">
                        {currentItems.map((product, index) => (
                            <div className="col-12 col-md-6 col-lg-3" key={product.id} data-aos="fade-up" data-aos-delay={index * 50}>
                                <div className="product-card three-d-card h-100">
                                    <div className="position-relative">
                                        <img src={product.image} alt={product.name} className="product-img" />
                                        <span className="badge bg-primary position-absolute top-0 start-0 m-3">{product.category}</span>
                                    </div>
                                    <div className="card-body">
                                        <h5 className="product-title">{product.name}</h5>
                                        <div className="product-price">{product.price}</div>
                                        <button
                                            className="btn btn-outline-primary w-100 rounded-pill"
                                            onClick={() => addToCart(product)}
                                        >
                                            Add to Cart
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Pagination */}
                    <nav aria-label="Page navigation">
                        <ul className="pagination justify-content-center">
                            <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
                                <button className="page-link bg-dark text-white border-secondary" onClick={() => paginate(currentPage - 1)}>Previous</button>
                            </li>
                            {pageNumbers.map(number => (
                                <li key={number} className={`page-item ${currentPage === number ? 'active' : ''}`}>
                                    <button onClick={() => paginate(number)} className="page-link bg-dark text-white border-secondary">
                                        {number}
                                    </button>
                                </li>
                            ))}
                            <li className={`page-item ${currentPage === pageNumbers.length ? 'disabled' : ''}`}>
                                <button className="page-link bg-dark text-white border-secondary" onClick={() => paginate(currentPage + 1)}>Next</button>
                            </li>
                        </ul>
                    </nav>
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
}

export default Shop;
