import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Heart, Award, Star, MapPin } from 'lucide-react';

const About = () => {
  const values = [
    { icon: <Award size={32} />, title: "Five Star Service", desc: "Our commitment to excellence ensures every guest feels like royalty from arrival to departure." },
    { icon: <ShieldCheck size={32} />, title: "Absolute Privacy", desc: "Enjoy your stay with total peace of mind, backed by our world-class security and discretion." },
    { icon: <Star size={32} />, title: "Curated Comfort", desc: "Every corner of our hotel is designed for your ultimate relaxation and aesthetic pleasure." }
  ];

  return (
    <section id="about" className="section-padding container">
      <div className="about-grid">
        <motion.div 
          className="about-images"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <div className="img-large img-hover-zoom">
            <img 
              src="/assets/legacy%20of%20luxy%20&%20comfort/lc1.PNG" 
              alt="Luxury Interior" 
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="img-small img-hover-zoom glass-border">
            <img 
              src="/assets/legacy%20of%20luxy%20&%20comfort/lc2.PNG" 
              alt="Hotel Detail" 
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="experience-badge glass-card">
            <span className="years">15+</span>
            <span className="years-text">Years of <br />Excellence</span>
          </div>
        </motion.div>

        <motion.div 
          className="about-content"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <div className="badge-outline">SINCE 2011</div>
          <h2 className="about-title">A Legacy of <span className="text-gradient">Luxury & Comfort</span></h2>
          <p className="about-lead">
            Located in the vibrant heart of Kisumu, Whirlspring Hotel has been the 
            preferred choice for discerning travelers for over a decade.
          </p>
          <p className="about-text">
            We blend contemporary design with traditional Kenyan hospitality to create 
            a sanctuary that feels both world-class and intimately local. With 55 
            elegantly appointed rooms, we offer a boutique experience that prioritizes 
            your comfort and safety.
          </p>

          <div className="property-glance glass-card" style={{ padding: '1.5rem', marginBottom: '2rem' }}>
            <h4 style={{ color: 'var(--primary)', marginBottom: '1rem', fontSize: '0.9rem', textTransform: 'uppercase' }}>At a Glance</h4>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', fontSize: '0.85rem' }}>
              <div><strong>Check-in:</strong> 3:00 PM - 6:00 PM</div>
              <div><strong>Check-out:</strong> 10:00 AM</div>
              <div><strong>Rooms:</strong> 55 Guest Rooms</div>
              <div><strong>Min. Age:</strong> 18+</div>
            </div>
            <p style={{ fontSize: '0.8rem', marginTop: '1rem', color: 'var(--text-muted)' }}>*Contactless check-in and check-out are available for your convenience.</p>
          </div>

          <div className="about-features">
            <div className="feature-item">
              <div className="feature-icon"><MapPin size={20} /></div>
              <span>Prime Lakeside Location</span>
            </div>
            <div className="feature-item">
              <div className="feature-icon"><Heart size={20} /></div>
              <span>Award-Winning Hospitality</span>
            </div>
          </div>

          <motion.button 
            whileHover={{ scale: 1.05 }} 
            whileTap={{ scale: 0.95 }} 
            className="btn btn-primary"
          >
            Discover Our Story
          </motion.button>
        </motion.div>
      </div>

      <div className="values-grid">
        {values.map((value, index) => (
          <motion.div 
            key={index}
            className="value-card glass-card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.2 }}
            whileHover={{ translateY: -10 }}
          >
            <div className="value-icon-container">{value.icon}</div>
            <h3>{value.title}</h3>
            <p>{value.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default About;
