import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Play } from 'lucide-react';

const heroImages = [
  "/assets/WH/h2.PNG",
  "/assets/WH/h3.PNG",
  "/assets/WH/h4.PNG",
  "/assets/WH/h6.PNG",
  "/assets/WH/h7.PNG"
];

const Hero = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    // Preload hero images
    heroImages.forEach(src => {
      const img = new Image();
      img.src = src;
    });

    const timer = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { 
        duration: 0.8, 
        ease: [0.22, 1, 0.36, 1] 
      } 
    }
  };

  return (
    <section id="home" className="hero">
      <div className="hero-overlay" style={{ 
        background: 'linear-gradient(to bottom, rgba(0, 10, 26, 0.7), rgba(0, 31, 63, 0.3), rgba(0, 10, 26, 0.7))',
        zIndex: 1
      }}></div>
      
      {/* Background Slider */}
      <div className="hero-slider">
        <AnimatePresence mode='wait'>
          <motion.div
            key={currentImageIndex}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            className="hero-bg"
            style={{ 
              backgroundImage: `url(${heroImages[currentImageIndex]})`,
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              zIndex: 0
            }}
          />
        </AnimatePresence>
      </div>

      <div className="hero-content container" style={{ position: 'relative', zIndex: 2 }}>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={itemVariants} className="hero-badge">
            <span className="badge-dot"></span>
            <span className="badge-text">NOW OPEN IN KISUMU</span>
          </motion.div>

          <motion.h1 variants={itemVariants}>
            Experience the <br />
            <span className="text-gradient">Art of Living</span>
          </motion.h1>

          <motion.p variants={itemVariants} className="hero-description">
            Discover a sanctuary of elegance and modern luxury. From bespoke services 
            to breathtaking views of Lake Victoria, we redefine hospitality.
          </motion.p>

          <motion.div variants={itemVariants} className="hero-actions">
            <motion.button 
              whileHover={{ scale: 1.05 }} 
              whileTap={{ scale: 0.95 }} 
              className="btn btn-accent"
              onClick={() => {
                const el = document.getElementById('rooms');
                el?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Reserve Now <ArrowRight size={18} />
            </motion.button>
            
            <motion.button 
              whileHover={{ scale: 1.05 }} 
              whileTap={{ scale: 0.95 }} 
              className="btn btn-outline"
            >
              <Play size={18} fill="white" /> Watch Tour
            </motion.button>
          </motion.div>

          <motion.div variants={itemVariants} className="hero-stats">
            <div className="stat-item">
              <span className="stat-number">55</span>
              <span className="stat-label">Luxury Rooms</span>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <span className="stat-number">4.9</span>
              <span className="stat-label">Guest Rating</span>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <span className="stat-number">24/7</span>
              <span className="stat-label">Concierge</span>
            </div>
          </motion.div>
        </motion.div>
      </div>

      <motion.div 
        className="scroll-indicator"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        style={{ zIndex: 2 }}
      >
        <div className="mouse">
          <div className="wheel"></div>
        </div>
        <span>Scroll to Explore</span>
      </motion.div>
    </section>
  );
};

export default Hero;
