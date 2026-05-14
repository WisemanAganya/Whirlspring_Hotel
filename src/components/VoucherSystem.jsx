import React, { useState } from 'react';
import { QrCode, Ticket, Download, Share2 } from 'lucide-react';
import { motion } from 'framer-motion';

const vouchers = [
  { id: 1, type: "Breakfast Voucher", price: 1500, validity: "30 Days" },
  { id: 2, type: "Full Day Meal Pass", price: 4500, validity: "24 Hours" },
  { id: 3, type: "Executive Spa Session", price: 6000, validity: "60 Days" }
];

const VoucherSystem = () => {
  const [selectedVoucher, setSelectedVoucher] = useState(null);
  const [isPurchased, setIsPurchased] = useState(false);

  const handlePurchase = (v) => {
    setSelectedVoucher(v);
    // Simulate payment
    setTimeout(() => setIsPurchased(true), 2000);
  };

  return (
    <section id="vouchers" className="section-padding" style={{ background: 'var(--primary)', color: 'var(--white)' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h4 style={{ color: 'var(--accent)', letterSpacing: '2px', fontWeight: '600' }}>DIGITAL VOUCHERS</h4>
          <h2 style={{ fontSize: '3rem' }}>Gifts of Hospitality</h2>
        </div>

        {!isPurchased ? (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
            {vouchers.map(v => (
              <motion.div 
                key={v.id}
                whileHover={{ scale: 1.05 }}
                style={{ 
                  background: 'rgba(255,255,255,0.05)', 
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '16px', padding: '2rem', textAlign: 'center'
                }}
              >
                <Ticket size={48} color="var(--accent)" style={{ marginBottom: '1.5rem' }} />
                <h3>{v.type}</h3>
                <p style={{ opacity: 0.7, margin: '1rem 0' }}>Valid for {v.validity}</p>
                <div style={{ fontSize: '1.8rem', fontWeight: '700', color: 'var(--accent)', marginBottom: '1.5rem' }}>Ksh {v.price}</div>
                <button onClick={() => handlePurchase(v)} className="btn btn-accent" style={{ width: '100%' }}>Buy Voucher</button>
              </motion.div>
            ))}
          </div>
        ) : (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-card" 
            style={{ maxWidth: '500px', margin: '0 auto', textAlign: 'center', background: 'white', color: 'var(--primary)' }}
          >
            <h2 style={{ marginBottom: '1.5rem' }}>Your Voucher is Ready!</h2>
            <div style={{ 
              background: '#f8f9fa', padding: '2rem', borderRadius: '12px', 
              border: '2px dashed var(--accent)', marginBottom: '2rem'
            }}>
              <QrCode size={200} style={{ margin: '0 auto' }} />
              <div style={{ marginTop: '1rem', fontWeight: '700', fontSize: '1.2rem' }}>WS-V-{Math.random().toString(36).substr(2, 9).toUpperCase()}</div>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Scan this at the reception or restaurant</p>
            </div>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <button className="btn btn-primary" style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                <Download size={18} /> Download
              </button>
              <button className="btn btn-accent" style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                <Share2 size={18} /> Share
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default VoucherSystem;
