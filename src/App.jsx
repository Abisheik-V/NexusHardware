import React, { useState } from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import Index from './components/Index';
import BuildPc from './components/Build-pc';
import Shop from './components/Shop';
import Support from './components/Support';
import Cart from './components/Cart';
import Refurbished from './components/Refurbished';
import Faq from './components/Faq';
import Tracking from './components/Tracking';
import Returns from './components/Returns';
import Contact from './components/Contact';
import SplashScreen from './components/SplashScreen';

function App() {
  const [loading, setLoading] = useState(true);

  return (
    <HashRouter>
      {loading && <SplashScreen onFinish={() => setLoading(false)} />}
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/build-pc" element={<BuildPc />} />
        <Route path="/refurbished" element={<Refurbished />} />
        <Route path="/faq" element={<Faq />} />
        <Route path="/tracking" element={<Tracking />} />
        <Route path="/returns" element={<Returns />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/support" element={<Support />} />
        <Route path="/cart" element={<Cart />} />
      </Routes>
    </HashRouter>
  );
}

export default App;
