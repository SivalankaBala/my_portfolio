import { useRef } from 'react';
import { motion } from 'framer-motion';

/**
 * Reusable glass card that updates --mouse-x and --mouse-y CSS variables
 * on pointer movement so the radial neon-lime border spotlight tracks the cursor.
 */
export default function SpotlightCard({
  children,
  className = '',
  as = 'div',
  onMouseMove,
  ...motionProps
}) {
  const ref = useRef(null);
  const MotionTag = as === 'article' ? motion.article : motion.div;

  const updateSpotlight = (clientX, clientY) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mouse-x', `${clientX - rect.left}px`);
    el.style.setProperty('--mouse-y', `${clientY - rect.top}px`);
  };

  const handleMouseMove = (e) => {
    updateSpotlight(e.clientX, e.clientY);
    if (onMouseMove) onMouseMove(e);
  };

  const handleTouchStart = (e) => {
    const touch = e.touches?.[0];
    if (touch) updateSpotlight(touch.clientX, touch.clientY);
  };

  return (
    <MotionTag
      ref={ref}
      onMouseMove={handleMouseMove}
      onTouchStart={handleTouchStart}
      className={`glass-card spotlight-card ${className}`}
      {...motionProps}
    >
      {children}
    </MotionTag>
  );
}
