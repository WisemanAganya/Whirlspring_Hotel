import React from 'react';
import { Car, Plane, MapPin, Shield } from 'lucide-react';
import { motion } from 'framer-motion';

const services = [
  { 
    icon: <Plane size={24} />, 
    title: "Airport Transfer", 
    desc: "Seamless, luxury transfers from Kisumu International Airport." 
  },
  { 
    icon: <Car size={24} />, 
    title: "Elite Chauffeur", 
    desc: "Professional drivers and premium fleet at your disposal." 
  },
  { 
    icon: <MapPin size={24} />, 
    title: "Bespoke Tours", 
    desc: "Curated experiences to explore the gems of the Lake Region." 
  },
  { 
    icon: <Shield size={24} />, 
    title: "Private Escort", 
    desc: "Discreet and highly professional security detail for VIP guests." 
  }
];

const Transportation = () => {
  return (
    <section className="section-padding container">
      <div className="transport-layout">
        <motion.div 
          className="transport-content"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <div className="badge-outline">MOVING WITH EASE</div>
          <h2 className="section-heading">Luxury <span className="text-gradient">Chauffeur</span> Services</h2>
          <p className="lead-text">
            Your journey doesn't begin at our doorstep; it starts the moment you arrive. 
            Experience unparalleled comfort with our elite transportation solutions.
          </p>
          
          <div className="transport-features">
            {services.map((service, index) => (
              <motion.div 
                key={index}
                className="transport-service-item"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="service-icon-box">{service.icon}</div>
                <div className="service-text">
                  <h4>{service.title}</h4>
                  <p>{service.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
          
          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="btn btn-primary"
          >
            Arrange Transportation
          </motion.button>
        </motion.div>

        <motion.div 
          className="transport-visual"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <div className="image-stack">
            <div className="transport-card-img">
              <img 
                src="/assets/Luxury%20Chauffeur%20Services/car.PNG" 
                alt="Luxury Fleet" 
              />
            </div>
            <div className="floating-stat-card glass-card">
              <div className="stat-number">24/7</div>
              <div className="stat-label">VIP Support</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Transportation;
