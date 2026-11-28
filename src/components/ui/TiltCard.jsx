import { useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

/**
 * Interactive 3D perspective card with radial spotlight hover border.
 * Automatically avoids tilt distortion on touch devices.
 */
export default function TiltCard({
  children,
  className = '',
  maxTilt = 7,
  onClick,
  cursorText,
}) {
  const cardRef = useRef(null);

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rotateX = useSpring(rawRotateX, { stiffness: 260, damping: 24 });
  const rotateY = useSpring(rawRotateY, { stiffness: 260, damping: 24 });

  const handleMouseMove = (e) => {
    const el = cardRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    el.style.setProperty('--mouse-x', `${x}px`);
    el.style.setProperty('--mouse-y', `${y}px`);

    if (!window.matchMedia('(pointer: fine)').matches) return;

    const nx = x / rect.width - 0.5;
    const ny = y / rect.height - 0.5;
    rawRotateY.set(nx * maxTilt * 2);
    rawRotateX.set(-ny * maxTilt * 2);
  };

  const handleMouseLeave = () => {
    rawRotateX.set(0);
    rawRotateY.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      data-cursor={cursorText ? 'label' : undefined}
      data-cursor-text={cursorText}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 1000,
        transformStyle: 'preserve-3d',
      }}
      className={`spotlight-card glass-card rounded-2xl transition-shadow duration-300 hover:shadow-[0_20px_50px_-15px_rgba(185,243,107,0.12)] ${className}`}
    >
      {children}
    </motion.div>
  );
}
