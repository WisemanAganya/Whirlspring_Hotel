import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Users, Wifi, Wind, Tv, Coffee, Maximize } from 'lucide-react';
import Modal from './Modal';
import BookingEngine from './BookingEngine';

const rooms = [
  {
    id: 2,
    title: "Standard Room",
    price: "12,000",
    image: "/assets/s_rooms/sr1.PNG",
    size: "19m²",
    guests: "2 Adults",
    bed: "1 Double Bed",
    desc: "A comfortable and essential choice for your stay, featuring all modern comforts and premium amenities.",
    details: {
      bathroom: ["Children's slippers", "Free toiletries", "Rainfall showerhead", "Shower", "Slippers", "Towels"],
      bedroom: ["Bed sheets", "Fan", "Heating", "Memory foam mattress", "Premium bedding", "Separate bedroom"],
      entertainment: ["32-inch flat-screen TV", "Digital channels"],
      food: ["Free bottled water", "Room service (24 hours)"],
      more: ["Desk", "Housekeeping (daily)", "Wardrobe or closet"],
      safety: ["Smoke detector", "Fire extinguisher"],
      accessibility: ["Raised toilet seat"]
    }
  },
  {
    id: 3,
    title: "Deluxe Room",
    price: "15,000",
    image: "/assets/Rooms/r1.PNG",
    size: "19m²",
    guests: "2 Adults",
    bed: "1 Double Bed",
    desc: "A sophisticated haven featuring premium bedding, memory foam mattress, and a rainfall showerhead.",
    details: {
      bathroom: ["Children's slippers", "Free toiletries", "Rainfall showerhead", "Shower", "Slippers", "Towels"],
      bedroom: ["Bed sheets", "Fan", "Heating", "Memory foam mattress", "Premium bedding", "Separate bedroom"],
      entertainment: ["32-inch flat-screen TV", "Digital channels"],
      food: ["Free bottled water", "Room service (24 hours)"],
      more: ["Desk", "Housekeeping (daily)", "Wardrobe or closet"],
      safety: ["Smoke detector", "Fire extinguisher"],
      accessibility: ["Raised toilet seat"]
    }
  }
];

const Rooms = () => {
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [expandedRoomId, setExpandedRoomId] = useState(null);

  const handleBook = (room) => {
    setSelectedRoom(room);
    setIsModalOpen(true);
  };

  const toggleExpand = (id) => {
    setExpandedRoomId(expandedRoomId === id ? null : id);
  };

  return (
    <section id="rooms" className="section-padding bg-alt">
      <div className="container">
        <div className="section-title">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="badge-outline">ACCOMMODATION</div>
            <h2>Luxury <span className="text-gradient">Rooms & Suites</span></h2>
            <p>Each of our rooms is a masterpiece of design, offering unparalleled comfort and breathtaking views.</p>
          </motion.div>
        </div>

        <div className="rooms-grid">
          {rooms.map((room, index) => (
            <motion.div 
              key={room.id}
              className="room-card"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
            >
              <div className="room-image-container img-hover-zoom">
                <img src={room.image} alt={room.title} loading="lazy" decoding="async" />
                <div className="room-price-tag">
                  <span className="currency">KSH</span>
                  <span className="amount">{room.price}</span>
                  <span className="period">/ NIGHT</span>
                </div>
              </div>
              
              <div className="room-info">
                <div className="room-meta">
                  <span><Maximize size={16} /> {room.size}</span>
                  <span><Users size={16} /> {room.guests}</span>
                </div>
                <h3>{room.title}</h3>
                <p>{room.desc}</p>
                
                <div className="room-amenities">
                  <Wifi size={18} />
                  <Tv size={18} />
                  <Wind size={18} />
                  <Coffee size={18} />
                </div>

                {room.details && (
                  <div className="room-details-toggle">
                    <button 
                      onClick={() => toggleExpand(room.id)}
                      className="text-btn"
                    >
                      {expandedRoomId === room.id ? "Hide Details" : "View Full Room Details"}
                    </button>
                    
                    <AnimatePresence>
                      {expandedRoomId === room.id && (
                        <motion.div 
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="expanded-details"
                        >
                          <div className="details-grid">
                            <div className="details-col">
                              <h4>Bathroom</h4>
                              <ul>{room.details.bathroom.map((d, i) => <li key={i}>{d}</li>)}</ul>
                              <h4>Bedroom</h4>
                              <ul>{room.details.bedroom.map((d, i) => <li key={i}>{d}</li>)}</ul>
                            </div>
                            <div className="details-col">
                              <h4>Food & Drink</h4>
                              <ul>{room.details.food.map((d, i) => <li key={i}>{d}</li>)}</ul>
                              <h4>Safety</h4>
                              <ul>{room.details.safety.map((d, i) => <li key={i}>{d}</li>)}</ul>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                )}

                <motion.button 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="btn btn-primary w-full" 
                  onClick={() => handleBook(room)}
                  style={{ marginTop: '1.5rem' }}
                >
                  Book Reservation
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
        {selectedRoom && <BookingEngine roomType={selectedRoom.title} price={selectedRoom.price} />}
      </Modal>
    </section>
  );
};

export default Rooms;

