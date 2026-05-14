import React, { useState } from 'react';
import { Calendar, Users, Music, Camera, Utensils, CheckCircle2, MapPin, Clock, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Modal from './Modal';

const eventPackages = [
  {
    title: "Corporate Grandeur",
    capacity: "50 - 200 Guests",
    price: "50,000",
    unit: "/ Day",
    features: ["Advanced Audio-Visual Suite", "High-speed Dedicated Wi-Fi", "Premium Coffee Breaks", "Executive Stationery"]
  },
  {
    title: "Royal Wedding Banquet",
    capacity: "100 - 500 Guests",
    price: "150,000",
    unit: "/ Event",
    features: ["Bespoke Floral Decoration", "Five-Course Gourmet Catering", "Professional Stage & Lighting", "Complimentary Bridal Suite"]
  },
  {
    title: "Private Executive Seminar",
    capacity: "10 - 40 Guests",
    price: "20,000",
    unit: "/ Day",
    features: ["Intimate Boardroom Setup", "Interactive Smart Screens", "VIP Lounge Access", "Dedicated Event Liaison"]
  }
];

const Events = () => {
  const [selectedPkg, setSelectedPkg] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [bookingStep, setBookingStep] = useState(1); // 1: Form, 2: Success

  const handleReserve = (pkg) => {
    setSelectedPkg(pkg);
    setBookingStep(1);
    setIsModalOpen(true);
  };

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    setBookingStep(2);
  };

  return (
    <section id="events" className="section-padding container">
      <div className="section-title">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="badge-outline">VENUES & EVENTS</div>
          <h2>Settings for <span className="text-gradient">Timeless Moments</span></h2>
          <p>From high-stakes board meetings to the wedding of your dreams, we provide the perfect stage.</p>
        </motion.div>
      </div>

      <div className="events-grid">
        {eventPackages.map((pkg, index) => (
          <motion.div 
            key={index}
            className="event-card glass-card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.2 }}
            whileHover={{ translateY: -10 }}
          >
            <div className="event-header">
              <h3>{pkg.title}</h3>
              <div className="event-capacity">
                <Users size={16} /> {pkg.capacity}
              </div>
            </div>
            
            <ul className="event-features">
              {pkg.features.map((feature, i) => (
                <li key={i}>
                  <CheckCircle2 size={16} className="text-gradient" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
            
            <div className="event-footer">
              <div className="event-price">
                <span className="currency">KSH</span>
                <span className="amount">{pkg.price}</span>
                <span className="unit">{pkg.unit}</span>
              </div>
              <button onClick={() => handleReserve(pkg)} className="btn btn-primary w-full">Reserve Venue</button>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div 
        className="custom-event-cta glass-card"
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
      >
        <div className="events-cta-img">
          <img 
            src="/assets/Crafting%20Your%20Unique%20Vision/c1.PNG" 
            alt="Bespoke Event Setup" 
          />
        </div>
        <div className="cta-content">
          <div className="badge-outline">BESPOKE PLANNING</div>
          <h3>Crafting Your Unique Vision</h3>
          <p>
            Looking for something truly one-of-a-kind? Our master event coordinators 
            specialize in bringing complex, personalized visions to life with 
            impeccable attention to detail.
          </p>
          <div className="cta-features">
            <div className="cta-feature"><Camera size={18} /> <span>Professional Media</span></div>
            <div className="cta-feature"><Music size={18} /> <span>Live Entertainment</span></div>
            <div className="cta-feature"><Utensils size={18} /> <span>Custom Catering</span></div>
            <div className="cta-feature"><Calendar size={18} /> <span>Full Coordination</span></div>
          </div>
          <button onClick={() => handleReserve({ title: "Bespoke Event" })} className="btn btn-accent">Request Private Quotation</button>
        </div>
      </motion.div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
        <div className="event-booking-modal">
          {bookingStep === 1 ? (
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="booking-form-container"
            >
              <div className="modal-header">
                <div className="icon-badge"><Calendar size={32} /></div>
                <h3>{selectedPkg?.title}</h3>
                <p>Please provide your event details to check availability.</p>
              </div>
              
              <form onSubmit={handleBookingSubmit} className="modal-body">
                <div className="form-row">
                  <div className="input-group">
                    <label>Event Date</label>
                    <input type="date" required className="premium-input" />
                  </div>
                  <div className="input-group">
                    <label>Guest Count</label>
                    <input type="number" placeholder="Estimated" className="premium-input" />
                  </div>
                </div>
                <div className="input-group">
                  <label>Full Name</label>
                  <input type="text" placeholder="Your Name" required className="premium-input" />
                </div>
                <div className="input-group">
                  <label>Phone Number</label>
                  <input type="tel" placeholder="+254 7XX XXX XXX" required className="premium-input" />
                </div>
                <button type="submit" className="btn btn-accent w-full" style={{ marginTop: '1rem' }}>
                  Submit Inquiry
                </button>
              </form>
            </motion.div>
          ) : (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="booking-success-container"
              style={{ textAlign: 'center', padding: '2rem' }}
            >
              <div className="success-icon-wrapper" style={{ color: 'var(--accent)', marginBottom: '1.5rem' }}>
                <CheckCircle2 size={64} style={{ margin: '0 auto' }} />
              </div>
              <h2 style={{ marginBottom: '1rem' }}>Inquiry Received!</h2>
              <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>
                Thank you for choosing Whirlspring Hotel. We have received your request for <strong>{selectedPkg?.title}</strong>.
              </p>
              
              <div className="next-steps-card glass-card" style={{ textAlign: 'left', padding: '1.5rem', background: 'var(--surface-alt)' }}>
                <h4 style={{ fontSize: '0.9rem', textTransform: 'uppercase', marginBottom: '1rem', color: 'var(--primary)' }}>Next Steps</h4>
                <ul style={{ listStyle: 'none', padding: 0, fontSize: '0.85rem', display: 'grid', gap: '0.8rem' }}>
                  <li style={{ display: 'flex', gap: '0.8rem' }}><Clock size={16} className="accent-color" /> Our event liaison will contact you within 24 hours.</li>
                  <li style={{ display: 'flex', gap: '0.8rem' }}><MapPin size={16} className="accent-color" /> We'll arrange a physical tour of the venue.</li>
                  <li style={{ display: 'flex', gap: '0.8rem' }}><Utensils size={16} className="accent-color" /> You'll receive a customized catering menu.</li>
                </ul>
              </div>

              <button 
                onClick={() => window.location.href = '/'} 
                className="btn btn-primary" 
                style={{ marginTop: '2rem', width: '100%' }}
              >
                Return to Homepage
              </button>
            </motion.div>
          )}
        </div>
      </Modal>
    </section>
  );
};

export default Events;
