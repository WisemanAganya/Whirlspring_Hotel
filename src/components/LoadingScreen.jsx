import React from 'react';
import { motion } from 'framer-motion';

const LoadingScreen = () => {
  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      background: '#000A1A',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      zIndex: 9999
    }}>
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        style={{ textAlign: 'center' }}
      >
        <h2 style={{ 
          fontFamily: "'Playfair Display', serif", 
          color: 'white', 
          fontSize: '2rem',
          letterSpacing: '4px',
          marginBottom: '1rem'
        }}>
          WHIRL<span style={{ color: '#E5C100' }}>SPRING</span>
        </h2>
        <div style={{
          width: '150px',
          height: '2px',
          background: 'rgba(255,255,255,0.1)',
          position: 'relative',
          margin: '0 auto',
          overflow: 'hidden'
        }}>
          <motion.div
            initial={{ left: '-100%' }}
            animate={{ left: '100%' }}
            transition={{ 
              repeat: Infinity, 
              duration: 1.5, 
              ease: "easeInOut" 
            }}
            style={{
              position: 'absolute',
              top: 0,
              width: '50%',
              height: '100%',
              background: '#E5C100',
              boxShadow: '0 0 10px #E5C100'
            }}
          />
        </div>
      </motion.div>
    </div>
  );
};

export default LoadingScreen;
