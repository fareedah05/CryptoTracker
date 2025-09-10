import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar/Navbar';
import Home from './pages/Home/Home';
import Coin from './pages/Coin/Coin';
import Footer from './components/Footer/Footer';
import Features from './pages/features/Features'; 
import Pricing from './pages/pricing/Pricing'
import Blog from './pages/blog/blog';
import SignUp from './pages/signup/signUp';


const App = () => {
  return (
   
      <div className="app">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/coin/:coinId" element={<Coin />} />
          <Route path="/features" element={<Features />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/signup" element={<SignUp />} />
        </Routes>
        <Footer />
      </div>
   
  );
};

export default App;


