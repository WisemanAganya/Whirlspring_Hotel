import React, { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LoadingScreen from './components/LoadingScreen';

const Navbar = lazy(() => import('./components/Navbar'));
const Hero = lazy(() => import('./components/Hero'));
const About = lazy(() => import('./components/About'));
const Amenities = lazy(() => import('./components/Amenities'));
const Rooms = lazy(() => import('./components/Rooms'));
const AdminDashboard = lazy(() => import('./components/AdminDashboard'));
const Dining = lazy(() => import('./components/Dining'));
const VoucherSystem = lazy(() => import('./components/VoucherSystem'));
const Events = lazy(() => import('./components/Events'));
const Transportation = lazy(() => import('./components/Transportation'));
const SpecialOffers = lazy(() => import('./components/SpecialOffers'));
const Location = lazy(() => import('./components/Location'));
const InfoCenter = lazy(() => import('./components/InfoCenter'));
const Loyalty = lazy(() => import('./components/Loyalty'));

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
        <Suspense fallback={<LoadingScreen />}>
          <Routes>
            <Route path="/" element={
              <Suspense fallback={<LoadingScreen />}>
                <LandingPage />
              </Suspense>
            } />
            <Route path="/admin/*" element={
              <Suspense fallback={<LoadingScreen />}>
                <AdminDashboard />
              </Suspense>
            } />
          </Routes>
        </Suspense>
      </div>
    </Router>
  );
}


export default App;

