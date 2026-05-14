import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Car, Clock, Info } from 'lucide-react';

const nearbyPlaces = [
  { name: "Masai Craft Market", distance: "0.6 km", time: "7 min walk", type: "walk" },
  { name: "Kisumu Clock Tower", distance: "0.9 km", time: "10 min walk", type: "walk" },
  { name: "Kisumu Museum", distance: "1.7 km", time: "20 min walk", type: "walk" },
  { name: "Kisumu Impala Sanctuary", distance: "1.5 km", time: "2 min drive", type: "drive" },
  { name: "Dunga Bay", distance: "1.9 km", time: "2 min drive", type: "drive" }
];

const Location = () => {
  return (
    <section id="location" className="section-padding container">
      <div className="location-grid">
        <motion.div 
          className="location-info"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <div className="badge-outline">EXPLORE KISUMU</div>
          <h2>About <span className="text-gradient">The Area</span></h2>
          <p className="location-address">
            <MapPin size={20} className="accent-color" />
            Nzoia RD, Kisumu, Kenya
          </p>
          
          <div className="nearby-list">
            <h3>What's Nearby</h3>
            {nearbyPlaces.map((place, index) => (
              <div key={index} className="nearby-item glass-card">
                <div className="nearby-icon">
                  {place.type === 'walk' ? <MapPin size={18} /> : <Car size={18} />}
                </div>
                <div className="nearby-details">
                  <span className="place-name">{place.name}</span>
                  <span className="place-meta">{place.time} • {place.distance}</span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div 
          className="location-map-container"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
        >
          <div className="map-placeholder glass-card">
            <div className="map-overlay">
              <MapPin size={40} className="pulse-animation" />
              <h3>Find Us in Kisumu</h3>
              <p>Nzoia Road, perfectly positioned for both city access and sanctuary visits.</p>
              <button className="btn btn-secondary">View in Google Maps</button>
            </div>
            {/* Image representing a map or aerial view */}
            <img 
              src="https://images.unsplash.com/photo-1526772662000-3f88f10405ff?auto=format&fit=crop&q=80&w=1000" 
              alt="Kisumu Area Map"
              className="map-bg-img"
            />
          </div>
          
          <div className="faq-teaser glass-card">
            <div className="teaser-content">
              <Info size={24} className="accent-color" />
              <div>
                <h4>Have Questions?</h4>
                <p>Learn about our cancellation policies, pet rules, and parking.</p>
              </div>
            </div>
            <button className="text-btn">View FAQ</button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Location;
