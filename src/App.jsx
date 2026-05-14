import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Amenities from './components/Amenities';
import Rooms from './components/Rooms';
import AdminDashboard from './components/AdminDashboard';
import Dining from './components/Dining';
import VoucherSystem from './components/VoucherSystem';
import Events from './components/Events';
import Transportation from './components/Transportation';
import SpecialOffers from './components/SpecialOffers';
import Location from './components/Location';
import InfoCenter from './components/InfoCenter';
import Loyalty from './components/Loyalty';
import './App.css';

import { Globe, Camera, Send, Share2, ArrowRight } from 'lucide-react';

const Footer = () => (
  <footer className="footer">
    <div className="container footer-grid">
      <div className="footer-brand">
        <h3 className="footer-logo">WHIRL<span className="logo-accent">SPRING</span> HOTEL</h3>
        <p>
          Experience the pinnacle of hospitality in the heart of Kisumu. 
          Our legacy of luxury and comfort awaits you.
        </p>
        <div className="social-links">
          <a href="#" className="social-icon"><Globe size={18} /></a>
          <a href="#" className="social-icon"><Camera size={18} /></a>
          <a href="#" className="social-icon"><Send size={18} /></a>
          <a href="#" className="social-icon"><Share2 size={18} /></a>
        </div>
      </div>

      <div className="footer-nav">
        <h4>Explore</h4>
        <ul>
          <li><a href="#home">Home</a></li>
          <li><a href="#rooms">Rooms & Suites</a></li>
          <li><a href="#dining">Dining Experience</a></li>
          <li><a href="#events">Meetings & Events</a></li>
          <li><a href="#about">About Our Story</a></li>
        </ul>
      </div>

      <div className="footer-contact">
        <h4>Get in Touch</h4>
        <ul>
          <li>Kisumu, Kenya</li>
          <li>+254 700 000 000</li>
          <li>reservations@whirlspring.com</li>
          <li>Available 24/7</li>
        </ul>
      </div>

      <div className="footer-newsletter">
        <h4>Newsletter</h4>
        <p>Subscribe for exclusive offers and updates.</p>
        <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
          <input type="email" placeholder="Your Email Address" />
          <button type="submit" className="newsletter-btn">
            <ArrowRight size={20} />
          </button>
        </form>
      </div>
    </div>
    <div className="footer-bottom">
      <div className="container">
        <div className="footer-bottom-content">
          <p>© 2026 Whirlspring Hotel. All rights reserved.</p>
          <div className="footer-legal">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
      </div>
    </div>
  </footer>
);



const LandingPage = () => (
  <>
    <Navbar />
    <Hero />
    <About />
    <Amenities />
    <Rooms />
    <SpecialOffers />
    <Dining />
    <Events />
    <Transportation />
    <Location />
    <InfoCenter />
    <Loyalty />
    <VoucherSystem />
    <Footer />
  </>
);


function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/admin/*" element={<AdminDashboard />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;

