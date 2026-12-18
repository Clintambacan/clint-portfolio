import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, MapPin } from 'lucide-react';
import './LightboxModal.css';

export default function LightboxModal({ item, onClose }) {
  useEffect(() => {
    if (!item) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [item, onClose]);

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          className="lightbox-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={item.title || 'Image preview'}
        >
          <motion.div
            className="lightbox-dialog glass-card"
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="lightbox-close"
              onClick={onClose}
              aria-label="Close preview"
            >
              <X size={20} />
            </button>

            <div className="lightbox-media">
              <img src={item.image} alt={item.imageAlt || item.alt || item.title} />
            </div>

            <div className="lightbox-caption">
              <h3>{item.title}</h3>
              {(item.event || item.organizer) && (
                <p className="lightbox-sub">{item.event || item.organizer}</p>
              )}
              <div className="lightbox-meta">
                {item.date && (
                  <span>
                    <Calendar size={14} aria-hidden="true" />
                    {item.date}
                  </span>
                )}
                {item.venue && (
                  <span>
                    <MapPin size={14} aria-hidden="true" />
                    {item.venue}
                  </span>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
