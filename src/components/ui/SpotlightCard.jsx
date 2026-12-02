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

  const handleMouseMove = (e) => {
    const el = ref.current;
    if (el) {
      const rect = el.getBoundingClientRect();
      el.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
      el.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
    }
    if (onMouseMove) onMouseMove(e);
  };

  return (
    <MotionTag
      ref={ref}
      onMouseMove={handleMouseMove}
      className={`glass-card spotlight-card ${className}`}
      {...motionProps}
    >
      {children}
    </MotionTag>
  );
}
