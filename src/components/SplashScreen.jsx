import React, { useEffect, useState } from 'react';

const SplashScreen = ({ onFinish }) => {
    const [fade, setFade] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => {
            setFade(true);
            setTimeout(() => {
                onFinish();
            }, 500); // Wait for fade out animation to finish
        }, 4500); // Display time

        return () => clearTimeout(timer);
    }, [onFinish]);

    return (
        <div className={`splash-screen ${fade ? 'fade-out' : ''}`}>
            <div className="ps3-wave-container">
                <div className="wave w1"></div>
                <div className="wave w2"></div>
                <div className="wave w3"></div>
                <div className="wave w4"></div>
                <div className="wave w5"></div>
            </div>
            <div className="splash-content">
                <div className="splash-logo">
                    <span className="logo-text">NEXUS</span>
                    {/* <span className="logo-highlight">HARDWARE</span> PS3 style is usually simpler */}
                </div>
            </div>
        </div>
    );
};

export default SplashScreen;
