import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart, Clock, Utensils, Star, Trash2 } from 'lucide-react';
import Modal from './Modal';

const menuItems = [
  { 
    id: 1, 
    name: "Grilled Lake Tilapia", 
    price: 1200, 
    category: "Lake Catch", 
    image: "/assets/The%20Culinary%20Art/Grilled%20Lake%20Tilapia.PNG",
    desc: "Fresh from Lake Victoria, pan-seared with lemon-butter and served with traditional ugali." 
  },
  { 
    id: 2, 
    name: "Royal Beef Platter", 
    price: 2500, 
    category: "Chef's Special", 
    image: "/assets/The%20Culinary%20Art/Royal%20Beef%20Platter.PNG",
    desc: "Prime aged cuts served with aromatic saffron rice and seasonal organic vegetables." 
  },
  { 
    id: 3, 
    name: "Authentic Swahili Pilau", 
    price: 800, 
    category: "Local Heritage", 
    image: "/assets/The%20Culinary%20Art/Authentic%20Swahili%20Pilau.PNG",
    desc: "Traditional coast-spiced rice cooked with tender beef and served with kachumbari." 
  },
  { 
    id: 4, 
    name: "Grand Continental Breakfast", 
    price: 1500, 
    category: "Morning Feast", 
    image: "/assets/The%20Culinary%20Art/Grand%20Continental%20Breakfast.PNG",
    desc: "A spread of farm-fresh eggs, artisanal sausages, pastries, and Kisumu juices." 
  }
];

const Dining = () => {
  const [cart, setCart] = useState([]);
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);

  const addToCart = (item) => {
    // Generate unique ID in a pure way or move to useEffect if it causes issues, 
    // but here it's an event handler so it's fine.
    setCart([...cart, { ...item, cartId: Date.now() }]);
  };

  const removeFromCart = (cartId) => {
    setCart(cart.filter(item => item.cartId !== cartId));
  };

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <section id="dining" className="section-padding bg-alt">
      <div className="container">
        <div className="section-title">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="badge-outline">RESTAURANT</div>
            <h2>The <span className="text-gradient">Culinary Art</span></h2>
            <p>From local lake treasures to international classics, our chefs craft every dish to perfection.</p>
          </motion.div>
        </div>

        <div className="dining-layout">
          <div className="menu-section">
            {menuItems.map((item, index) => (
              <motion.div 
                key={item.id}
                className="menu-card glass-card"
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.02 }}
              >
                <div className="menu-card-img img-hover-zoom">
                  <img src={item.image} alt={item.name} loading="lazy" decoding="async" />
                </div>
                <div className="menu-info">
                  <span className="menu-category">{item.category}</span>
                  <h3>{item.name}</h3>
                  <p>{item.desc}</p>
                </div>
                <div className="menu-action">
                  <div className="menu-price">KSH {item.price.toLocaleString()}</div>
                  <button onClick={() => addToCart(item)} className="btn btn-primary btn-sm">Add to Order</button>
                </div>
              </motion.div>
            ))}
          </div>

          <aside className="order-sidebar">
            <div className="glass-card sticky-sidebar">
              <h3 className="sidebar-title">
                <ShoppingCart size={22} /> Your Selection
                {cart.length > 0 && <span className="cart-count">{cart.length}</span>}
              </h3>
              
              <div className="cart-items">
                <AnimatePresence mode="popLayout">
                  {cart.length === 0 ? (
                    <motion.div 
                      key="empty"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="empty-cart"
                    >
                      <Utensils size={40} opacity={0.2} />
                      <p>Your tray is currently empty.</p>
                    </motion.div>
                  ) : (
                    cart.map((item) => (
                      <motion.div 
                        key={item.cartId}
                        layout
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="cart-item"
                      >
                        <div className="cart-item-info">
                          <span className="item-name">{item.name}</span>
                          <span className="item-price">KSH {item.price}</span>
                        </div>
                        <button onClick={() => removeFromCart(item.cartId)} className="remove-item">
                          <Trash2 size={16} />
                        </button>
                      </motion.div>
                    ))
                  )}
                </AnimatePresence>
              </div>

              {cart.length > 0 && (
                <div className="cart-footer">
                  <div className="cart-total">
                    <span>Subtotal</span>
                    <span className="total-amount">KSH {total.toLocaleString()}</span>
                  </div>
                  <button 
                onClick={() => window.location.href = '/'} 
                className="btn btn-primary" 
                style={{ marginTop: '2rem', width: '100%' }}
              >
                Return to Homepage
              </button>
                </div>
              )}
            </div>
          </aside>
        </div>
      </div>

      <Modal isOpen={isOrderModalOpen} onClose={() => setIsOrderModalOpen(false)}>
        <div className="checkout-modal">
          <div className="modal-header">
            <div className="icon-badge"><Utensils size={32} /></div>
            <h3>Complete Your Order</h3>
            <p>Enter your details for M-Pesa payment and delivery.</p>
          </div>
          
          <div className="modal-body">
            <div className="input-group">
              <label>M-Pesa Phone Number</label>
              <input type="tel" placeholder="+254 7XX XXX XXX" className="premium-input" />
            </div>
            <div className="order-summary-mini">
              <span>Order Total:</span>
              <span className="amount">KSH {total.toLocaleString()}</span>
            </div>
            <button className="btn btn-primary w-full" onClick={() => window.location.href = '/'}>
              Finish & Return Home
            </button>
          </div>
        </div>
      </Modal>
    </section>
  );
};

export default Dining;
