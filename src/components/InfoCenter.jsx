import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, CreditCard, ShieldAlert, Clock, HelpCircle, Ban } from 'lucide-react';

const faqData = [
  {
    q: "Does Whirl Spring Hotel offer free cancellation?",
    a: "Yes, we have fully refundable room rates available. Cancellation terms depend on the specific property policy selected at booking. Please check your confirmation for exact terms."
  },
  {
    q: "Are pets allowed?",
    a: "Sorry, pets are not allowed at Whirl Spring Hotel."
  },
  {
    q: "Is parking offered on site?",
    a: "Yes, there is free self-parking available for all guests."
  },
  {
    q: "What are the check-in and check-out times?",
    a: "Check-in is from 3:00 PM to 6:00 PM. Check-out time is 10:00 AM. Contactless social distancing and check-out are available."
  }
];

const policyData = [
  { icon: <CreditCard size={20} />, title: "Payments", content: "We accept Visa and American Express. Cash is not accepted. Cashless transactions are available site-wide." },
  { icon: <ShieldAlert size={20} />, title: "Safety", content: "The property is equipped with smoke detectors and fire extinguishers for your safety." },
  { icon: <Ban size={20} />, title: "House Rules", content: "Minimum check-in age is 18. This property does not have lifts. No pets allowed." }
];

const InfoCenter = () => {
  const [activeFaq, setActiveFaq] = useState(null);

  return (
    <section id="info" className="section-padding bg-alt">
      <div className="container info-grid">
        <div className="policies-section">
          <div className="badge-outline">POLICIES</div>
          <h2>Hotel <span className="text-gradient">Guidelines</span></h2>
          <div className="policy-list">
            {policyData.map((policy, index) => (
              <motion.div 
                key={index}
                className="policy-card glass-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="policy-icon">{policy.icon}</div>
                <div className="policy-content">
                  <h4>{policy.title}</h4>
                  <p>{policy.content}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="faq-section">
          <div className="badge-outline">FAQ</div>
          <h2>Common <span className="text-gradient">Questions</span></h2>
          <div className="faq-list">
            {faqData.map((faq, index) => (
              <div key={index} className="faq-item glass-card">
                <button 
                  className={`faq-question ${activeFaq === index ? 'active' : ''}`}
                  onClick={() => setActiveFaq(activeFaq === index ? null : index)}
                >
                  <HelpCircle size={20} className="faq-q-icon" />
                  <span>{faq.q}</span>
                  <ChevronDown size={18} className="faq-arrow" />
                </button>
                <AnimatePresence>
                  {activeFaq === index && (
                    <motion.div 
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="faq-answer"
                    >
                      <p>{faq.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default InfoCenter;
