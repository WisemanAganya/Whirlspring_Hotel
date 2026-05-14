import React from 'react';
import { motion } from 'framer-motion';
import { 
  Wifi, Coffee, Car, Clock, Utensils, 
  Tv, Bed, Sparkles, Users, 
  Briefcase, Shield, Languages, Wine
} from 'lucide-react';

const amenityGroups = [
  {
    title: "Main Amenities",
    icon: <Sparkles size={24} />,
    items: [
      { name: "Daily housekeeping", icon: <Sparkles size={18} /> },
      { name: "24-hour room service", icon: <Utensils size={18} /> },
      { name: "24-hour front desk", icon: <Clock size={18} /> },
      { name: "Luggage storage", icon: <Briefcase size={18} /> },
      { name: "Restaurants and bar/lounge", icon: <Wine size={18} /> },
      { name: "Meeting rooms", icon: <Users size={18} /> },
      { name: "Banquet hall", icon: <Shield size={18} /> }
    ]
  },
  {
    title: "Feel At Home",
    icon: <Bed size={24} />,
    items: [
      { name: "Television", icon: <Tv size={18} /> },
      { name: "Premium bedding", icon: <Bed size={18} /> },
      { name: "Free toiletries", icon: <Sparkles size={18} /> },
      { name: "Daily housekeeping", icon: <Sparkles size={18} /> },
      { name: "Free self-parking", icon: <Car size={18} /> }
    ]
  },
  {
    title: "Facilities",
    icon: <Shield size={24} />,
    items: [
      { name: "Free Wi-Fi", icon: <Wifi size={18} /> },
      { name: "Mosquito nets", icon: <Shield size={18} /> },
      { name: "English & Swahili", icon: <Languages size={18} /> },
      { name: "24/7 Front Desk", icon: <Clock size={18} /> }
    ]
  }
];

const Amenities = () => {
  return (
    <section id="amenities" className="section-padding container">
      <div className="section-title">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="badge-outline">HOSPITALITY REDEFINED</div>
          <h2>World-Class <span className="text-gradient">Amenities</span></h2>
          <p>Experience the perfect blend of comfort and convenience with our comprehensive range of facilities.</p>
        </motion.div>
      </div>

      <div className="amenities-container">
        {amenityGroups.map((group, gIndex) => (
          <motion.div 
            key={gIndex}
            className="amenity-group glass-card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: gIndex * 0.2 }}
          >
            <div className="group-header">
              <div className="group-icon">{group.icon}</div>
              <h3>{group.title}</h3>
            </div>
            <div className="group-items">
              {group.items.map((item, iIndex) => (
                <div key={iIndex} className="amenity-item">
                  <div className="item-icon">{item.icon}</div>
                  <span>{item.name}</span>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Amenities;
