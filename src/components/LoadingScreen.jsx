import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Icon3D from './Icon3D';
import './LoadingScreen.css';

export default function LoadingScreen({ isVisible }) {
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="loader-overlay"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] } }}
          aria-live="polite"
          aria-label="Loading portfolio"
        >
          <div className="loader-ambient" aria-hidden="true" />
          <div className="loader-content">
            <div className="loader-ring">
              <Icon3D name="logo-3d" size={50} sizeVariant="lg" loading="eager" alt="" />
            </div>
            <p className="loader-label">CLINT HAZAEL D. TAMBACAN</p>
            <div className="loader-bar-track" aria-hidden="true">
              <div className="loader-bar-fill" />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
