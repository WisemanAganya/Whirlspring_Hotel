import React, { useState } from 'react';
import { Calendar, Users, CreditCard, CheckCircle, Package, ArrowRight, Download, QrCode, ArrowLeft } from 'lucide-react';
import { format, differenceInDays } from 'date-fns';
import { motion, AnimatePresence } from 'framer-motion';

const packages = [
  { id: 'none', title: "Room Only", price: 0, desc: "Standard reservation without additional packages." },
  { id: 'val', title: "Valentine's Romantic Escape", price: 25000, desc: "Includes dinner, spa for two, and room decoration." },
  { id: 'hon', title: "Royal Honeymoon Paradise", price: 85000, desc: "Ultra-luxury package with lake view dinner and excursions." },
  { id: 'wek', title: "Premium Weekend Getaway", price: 18000, desc: "Complimentary breakfast and late check-out." }
];

const BookingEngine = ({ roomType, price, onClose }) => {
  const [step, setStep] = useState(1);
  const [selectedPkg, setSelectedPkg] = useState(packages[0]);
  const [bookingData, setBookingData] = useState({
    checkIn: '',
    checkOut: '',
    guests: 1,
    name: '',
    phone: '',
    email: ''
  });

  const roomPrice = parseInt(price.replace(/[^0-9]/g, ''));
  
  const calculateDays = () => {
    if (!bookingData.checkIn || !bookingData.checkOut) return 1;
    const start = new Date(bookingData.checkIn);
    const end = new Date(bookingData.checkOut);
    const days = differenceInDays(end, start);
    return Math.max(days, 1);
  };

  const calculateTotal = () => {
    const days = calculateDays();
    return (days * roomPrice) + selectedPkg.price;
  };

  const handleMpesaPush = () => {
    setStep(4);
    setTimeout(() => setStep(5), 3000); // Simulate processing
  };

  const steps = [
    { n: 1, label: "Dates" },
    { n: 2, label: "Experience" },
    { n: 3, label: "Guest Info" },
    { n: 4, label: "Payment" },
    { n: 5, label: "Confirm" }
  ];

  return (
    <div className="booking-engine-modern">
      {/* Progress Bar */}
      <div className="booking-steps">
        {steps.map(s => (
          <div key={s.n} className={`step-item ${step >= s.n ? 'active' : ''} ${step > s.n ? 'completed' : ''}`}>
            <div className="step-circle">{step > s.n ? <CheckCircle size={16} /> : s.n}</div>
            <span className="step-label">{s.label}</span>
          </div>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {step === 1 && (
          <motion.div 
            key="step1"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="booking-step-content"
          >
            <div className="step-header">
              <Calendar size={24} className="accent-color" />
              <div>
                <h3>Select Your Dates</h3>
                <p>Booking {roomType} at Ksh {price}/night</p>
              </div>
            </div>
            
            <div className="booking-form">
              <div className="form-grid-2">
                <div className="input-group">
                  <label>Check-in Date</label>
                  <input 
                    type="date" 
                    className="premium-input" 
                    value={bookingData.checkIn}
                    onChange={e => setBookingData({...bookingData, checkIn: e.target.value})} 
                  />
                </div>
                <div className="input-group">
                  <label>Check-out Date</label>
                  <input 
                    type="date" 
                    className="premium-input" 
                    value={bookingData.checkOut}
                    onChange={e => setBookingData({...bookingData, checkOut: e.target.value})} 
                  />
                </div>
              </div>
              <div className="input-group">
                <label>Number of Guests</label>
                <div className="guests-selector">
                  <Users size={18} />
                  <select 
                    className="premium-input"
                    value={bookingData.guests}
                    onChange={e => setBookingData({...bookingData, guests: e.target.value})}
                  >
                    {[1, 2, 3, 4, 5].map(n => <option key={n} value={n}>{n} {n === 1 ? 'Guest' : 'Guests'}</option>)}
                  </select>
                </div>
              </div>
              <button 
                disabled={!bookingData.checkIn || !bookingData.checkOut}
                className="btn btn-accent w-full" 
                onClick={() => setStep(2)}
              >
                Choose Experience <ArrowRight size={18} />
              </button>
            </div>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div 
            key="step2"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="booking-step-content"
          >
            <div className="step-header">
              <Package size={24} className="accent-color" />
              <div>
                <h3>Enhance Your Stay</h3>
                <p>Choose a luxury package to bundle with your room.</p>
              </div>
            </div>
            
            <div className="package-list">
              {packages.map(pkg => (
                <div 
                  key={pkg.id} 
                  className={`package-option glass-card ${selectedPkg.id === pkg.id ? 'selected' : ''}`}
                  onClick={() => setSelectedPkg(pkg)}
                >
                  <div className="pkg-info">
                    <h4>{pkg.title}</h4>
                    <p>{pkg.desc}</p>
                  </div>
                  <div className="pkg-price">
                    {pkg.price > 0 ? `+ Ksh ${pkg.price.toLocaleString()}` : 'Free'}
                  </div>
                </div>
              ))}
            </div>

            <div className="step-actions">
              <button className="text-btn" onClick={() => setStep(1)}><ArrowLeft size={16} /> Back</button>
              <button className="btn btn-accent" onClick={() => setStep(3)}>Continue to Guest Info <ArrowRight size={18} /></button>
            </div>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div 
            key="step3"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="booking-step-content"
          >
            <div className="step-header">
              <Users size={24} className="accent-color" />
              <div>
                <h3>Guest Details</h3>
                <p>Almost there! We just need some final info.</p>
              </div>
            </div>
            
            <div className="booking-form">
              <div className="input-group">
                <label>Full Name</label>
                <input 
                  type="text" 
                  placeholder="John Doe" 
                  className="premium-input"
                  value={bookingData.name}
                  onChange={e => setBookingData({...bookingData, name: e.target.value})}
                />
              </div>
              <div className="input-group">
                <label>Email Address</label>
                <input 
                  type="email" 
                  placeholder="john@example.com" 
                  className="premium-input"
                  value={bookingData.email}
                  onChange={e => setBookingData({...bookingData, email: e.target.value})}
                />
              </div>
              <div className="input-group">
                <label>M-Pesa Phone (STK Push)</label>
                <input 
                  type="tel" 
                  placeholder="2547XXXXXXXX" 
                  className="premium-input"
                  value={bookingData.phone}
                  onChange={e => setBookingData({...bookingData, phone: e.target.value})}
                />
              </div>

              <div className="price-summary glass-card">
                <div className="summary-row">
                  <span>{roomType} ({calculateDays()} nights)</span>
                  <span>Ksh {(calculateDays() * roomPrice).toLocaleString()}</span>
                </div>
                {selectedPkg.id !== 'none' && (
                  <div className="summary-row pkg-row">
                    <span>Package: {selectedPkg.title}</span>
                    <span>Ksh {selectedPkg.price.toLocaleString()}</span>
                  </div>
                )}
                <div className="total-row">
                  <span>Total Amount</span>
                  <span className="total-value text-gradient">Ksh {calculateTotal().toLocaleString()}</span>
                </div>
              </div>

              <div className="step-actions">
                <button className="text-btn" onClick={() => setStep(2)}><ArrowLeft size={16} /> Back</button>
                <button 
                  disabled={!bookingData.name || !bookingData.phone}
                  className="btn btn-accent" 
                  onClick={handleMpesaPush}
                >
                  Pay via M-Pesa <CreditCard size={18} />
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {step === 4 && (
          <motion.div 
            key="step4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="payment-processing"
          >
            <div className="spinner-large"></div>
            <h3>Waiting for Payment</h3>
            <p>Please enter your M-Pesa PIN on the phone prompt sent to <strong>{bookingData.phone}</strong></p>
          </motion.div>
        )}

        {step === 5 && (
          <motion.div 
            key="step5"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="booking-confirmation"
          >
            <div className="success-banner">
              <CheckCircle size={48} />
              <h2>Booking Complete!</h2>
            </div>
            
            <p className="conf-msg">A confirmation email has been sent to <strong>{bookingData.email}</strong>.</p>

            {selectedPkg.id !== 'none' && (
              <div className="digital-voucher glass-card">
                <div className="voucher-header">
                  <div className="logo-text">WHIRLSPRING<span>HOTEL</span></div>
                  <div className="v-tag">OFFICIAL VOUCHER</div>
                </div>
                <div className="voucher-main">
                  <div className="v-info">
                    <span className="v-label">EXPERIENCE</span>
                    <h4 className="v-value">{selectedPkg.title}</h4>
                    <div className="v-grid">
                      <div>
                        <span className="v-label">HOLDER</span>
                        <span className="v-value-s">{bookingData.name}</span>
                      </div>
                      <div>
                        <span className="v-label">GUESTS</span>
                        <span className="v-value-s">{bookingData.guests} Adults</span>
                      </div>
                    </div>
                  </div>
                  <div className="v-qr">
                    <QrCode size={80} />
                    <span className="v-code">WS-{Math.random().toString(36).substring(7).toUpperCase()}</span>
                  </div>
                </div>
                <button className="download-btn">
                  <Download size={16} /> Download Voucher PDF
                </button>
              </div>
            )}

            <button className="btn btn-primary w-full" onClick={() => window.location.href = '/'}>
              Finish & Return Home
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <style jsx>{`
        .booking-steps {
          display: flex;
          justify-content: space-between;
          margin-bottom: 2.5rem;
          position: relative;
        }
        .booking-steps::before {
          content: '';
          position: absolute;
          top: 15px;
          left: 0;
          right: 0;
          height: 2px;
          background: var(--surface-alt);
          z-index: 0;
        }
        .step-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.5rem;
          z-index: 1;
        }
        .step-circle {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          background: var(--surface);
          border: 2px solid var(--surface-alt);
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          font-size: 0.8rem;
          color: var(--text-muted);
          transition: all 0.3s ease;
        }
        .step-item.active .step-circle {
          border-color: var(--accent);
          color: var(--accent);
          background: var(--surface);
        }
        .step-item.completed .step-circle {
          background: var(--accent);
          border-color: var(--accent);
          color: var(--primary);
        }
        .step-label {
          font-size: 0.7rem;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          font-weight: 600;
          color: var(--text-muted);
        }
        .step-item.active .step-label {
          color: var(--text);
        }
        
        .step-header {
          display: flex;
          gap: 1rem;
          margin-bottom: 2rem;
          align-items: flex-start;
        }
        .step-header h3 { margin: 0; font-size: 1.25rem; }
        .step-header p { margin: 0.2rem 0 0; color: var(--text-muted); font-size: 0.9rem; }
        
        .form-grid-2 {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1.5rem;
          margin-bottom: 1.5rem;
        }
        
        .package-list {
          display: grid;
          gap: 1rem;
          margin-bottom: 2rem;
        }
        .package-option {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1.2rem;
          cursor: pointer;
          transition: all 0.2s ease;
          border: 2px solid transparent;
        }
        .package-option:hover { background: var(--surface-alt); }
        .package-option.selected {
          border-color: var(--accent);
          background: rgba(var(--accent-rgb), 0.05);
        }
        .pkg-info h4 { margin: 0 0 0.25rem; font-size: 1rem; }
        .pkg-info p { margin: 0; font-size: 0.85rem; color: var(--text-muted); }
        .pkg-price { font-weight: 700; color: var(--accent); font-size: 0.95rem; }
        
        .price-summary {
          padding: 1.5rem;
          margin: 1.5rem 0;
          background: var(--surface-alt);
        }
        .summary-row {
          display: flex;
          justify-content: space-between;
          font-size: 0.9rem;
          margin-bottom: 0.5rem;
        }
        .pkg-row { color: var(--accent); font-weight: 600; }
        .total-row {
          display: flex;
          justify-content: space-between;
          border-top: 1px solid rgba(255,255,255,0.1);
          padding-top: 0.8rem;
          margin-top: 0.5rem;
          font-weight: 800;
          font-size: 1.1rem;
        }
        
        .step-actions {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-top: 2rem;
        }
        
        .payment-processing {
          text-align: center;
          padding: 3rem 0;
        }
        .spinner-large {
          width: 60px;
          height: 60px;
          border: 4px solid var(--surface-alt);
          border-top-color: var(--accent);
          border-radius: 50%;
          animation: spin 1s linear infinite;
          margin: 0 auto 2rem;
        }
        @keyframes spin { to { transform: rotate(360deg); } }
        
        .digital-voucher {
          margin: 2rem 0;
          padding: 0;
          overflow: hidden;
          background: white;
          color: #1a1a1a;
          text-align: left;
        }
        .voucher-header {
          background: #001f3f;
          color: white;
          padding: 1rem 1.5rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .logo-text { font-weight: 900; font-size: 0.8rem; letter-spacing: 0.1em; }
        .logo-text span { color: var(--accent); }
        .v-tag { font-size: 0.6rem; font-weight: 800; border: 1px solid rgba(255,255,255,0.3); padding: 2px 6px; border-radius: 4px; }
        
        .voucher-main {
          padding: 1.5rem;
          display: grid;
          grid-template-columns: 1fr auto;
          gap: 1.5rem;
          align-items: center;
        }
        .v-label { font-size: 0.65rem; font-weight: 800; color: #888; text-transform: uppercase; display: block; margin-bottom: 0.2rem; }
        .v-value { margin: 0 0 1rem; font-size: 1.1rem; color: #001f3f; }
        .v-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
        .v-value-s { font-weight: 700; font-size: 0.9rem; }
        .v-qr { text-align: center; border-left: 1px dashed #ddd; padding-left: 1.5rem; }
        .v-code { display: block; font-family: monospace; font-size: 0.7rem; margin-top: 0.5rem; font-weight: 700; }
        
        .download-btn {
          width: 100%;
          border: none;
          background: #f5f5f5;
          padding: 0.8rem;
          font-weight: 700;
          font-size: 0.8rem;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          transition: background 0.2s;
        }
        .download-btn:hover { background: #eee; }
        
        .success-banner {
          color: #4CAF50;
          margin-bottom: 1.5rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1rem;
        }
        .success-banner h2 { margin: 0; color: var(--text); }
        .conf-msg { color: var(--text-muted); font-size: 0.9rem; }
      `}</style>
    </div>
  );
};

export default BookingEngine;
