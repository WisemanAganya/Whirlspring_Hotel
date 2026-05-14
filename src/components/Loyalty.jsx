import React from 'react';
import { Award, Gift, Star, Zap } from 'lucide-react';
import { motion } from 'framer-motion';

const Loyalty = () => {
  return (
    <section className="section-padding" style={{ background: 'var(--primary)', color: 'var(--white)', overflow: 'hidden' }}>
      <div className="container" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5rem', alignItems: 'center' }}>
        <div style={{ position: 'relative' }}>
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
            style={{ 
              position: 'absolute', top: '-50px', left: '-50px', width: '200px', height: '200px', 
              border: '2px dashed var(--accent)', borderRadius: '50%', opacity: 0.2 
            }}
          />
          <h4 style={{ color: 'var(--accent)', letterSpacing: '2px', fontWeight: '600', marginBottom: '1rem' }}>GUEST LOYALTY</h4>
          <h2 style={{ fontSize: '3rem', marginBottom: '1.5rem' }}>Whirlspring Rewards</h2>
          <p style={{ opacity: 0.8, marginBottom: '2.5rem', lineHeight: '1.8' }}>
            Join our exclusive loyalty program and enjoy personalized benefits, priority reservations, and special rates every time you stay with us.
          </p>
          <div style={{ display: 'grid', gap: '1.5rem' }}>
            {[
              { icon: <Star />, title: "Silver Member", desc: "5% discount on all bookings and late checkout." },
              { icon: <Award />, title: "Gold Member", desc: "15% discount, room upgrades, and free spa session." },
              { icon: <Zap />, title: "Platinum Member", desc: "25% discount, VIP lounge access, and airport transfers." }
            ].map((tier, i) => (
              <div key={i} style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
                <div style={{ color: 'var(--accent)' }}>{tier.icon}</div>
                <div>
                  <h4 style={{ marginBottom: '0.5rem' }}>{tier.title}</h4>
                  <p style={{ fontSize: '0.9rem', opacity: 0.7 }}>{tier.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <button className="btn btn-accent" style={{ marginTop: '3rem' }}>Join Now</button>
        </div>
        <div style={{ textAlign: 'center' }}>
          <div className="glass-card" style={{ background: 'rgba(255,255,255,0.05)', padding: '3rem', border: '1px solid rgba(255,255,255,0.1)' }}>
            <Gift size={80} color="var(--accent)" style={{ marginBottom: '2rem' }} />
            <h3 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Earn Points</h3>
            <p style={{ opacity: 0.7, marginBottom: '2rem' }}>10 points for every Ksh 1,000 spent across our hotel wings, restaurant, and event venues.</p>
            <div style={{ fontSize: '3rem', fontWeight: '700', color: 'var(--accent)' }}>5,000 pts</div>
            <p style={{ fontSize: '0.8rem', opacity: 0.5 }}>Average points needed for a free night</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Loyalty;
