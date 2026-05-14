import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Sparkles, Gift, ArrowUpRight } from 'lucide-react';

const offers = [
  {
    id: 1,
    title: "Valentine's Romantic Escape",
    price: "25,000",
    image: "/assets/curated%20experience/Valentine's%20Romantic%20Escape.PNG",
    category: "Seasonal Experience"
  },
  {
    id: 2,
    title: "Royal Honeymoon Paradise",
    price: "85,000",
    image: "/assets/curated%20experience/Royal%20Honeymoon%20Paradise.PNG",
    category: "Signature Stay"
  },
  {
    id: 3,
    title: "Premium Weekend Getaway",
    price: "18,000",
    image: "/assets/curated%20experience/Premium%20Weekend%20Getaway.PNG",
    category: "Escape Package"
  }
];

const SpecialOffers = () => {
  return (
    <section className="section-padding container">
      <div className="section-title">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="badge-outline">LIMITED OFFERS</div>
          <h2>Curated <span className="text-gradient">Experiences</span></h2>
          <p>Indulge in our exclusive packages designed to make your stay unforgettable.</p>
        </motion.div>
      </div>

      <div className="offers-grid">
        {offers.map((offer, index) => (
          <motion.div 
            key={offer.id}
            className="offer-card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.2 }}
            whileHover={{ y: -10 }}
          >
            <div className="offer-image img-hover-zoom">
              <img src={offer.image} alt={offer.title} />
              <div className="offer-overlay"></div>
            </div>
            
            <div className="offer-content">
              <div className="offer-category">
                <Sparkles size={14} />
                <span>{offer.category}</span>
              </div>
              <h3>{offer.title}</h3>
              <div className="offer-price">
                <span className="from">FROM</span>
                <span className="currency">KSH</span>
                <span className="amount">{offer.price}</span>
              </div>
              <motion.button 
                whileHover={{ gap: '1rem' }}
                className="offer-btn"
              >
                Explore Offer <ArrowUpRight size={18} />
              </motion.button>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default SpecialOffers;
