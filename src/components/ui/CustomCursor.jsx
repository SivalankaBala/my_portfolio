import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

/**
 * Custom pointer-tracking cursor enabled only on fine-pointer (desktop) devices.
 * Uses Framer Motion values + springs to avoid React re-renders on mousemove.
 */
export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [cursorVariant, setCursorVariant] = useState('default');
  const [cursorText, setCursorText] = useState('');

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springConfig = { stiffness: 420, damping: 32, mass: 0.4 };
  const x = useSpring(mouseX, springConfig);
  const y = useSpring(mouseY, springConfig);

  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFinePointer || prefersReduced) return;

    setEnabled(true);
    document.body.classList.add('has-custom-cursor');

    const handleMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    const handleOver = (e) => {
      const target = e.target.closest('[data-cursor], a, button');
      if (!target) {
        setCursorVariant('default');
        setCursorText('');
        return;
      }

      const customLabel = target.getAttribute('data-cursor-text');
      if (customLabel) {
        setCursorVariant('label');
        setCursorText(customLabel);
      } else {
        setCursorVariant('pointer');
        setCursorText('');
      }
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    window.addEventListener('mouseover', handleOver, { passive: true });

    return () => {
      document.body.classList.remove('has-custom-cursor');
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('mouseover', handleOver);
    };
  }, [mouseX, mouseY]);

  if (!enabled) return null;

  const isLabel = cursorVariant === 'label';
  const isPointer = cursorVariant === 'pointer';

  return (
    <>
      {/* Outer ring */}
      <motion.div
        aria-hidden="true"
        style={{ x, y, translateX: '-50%', translateY: '-50%' }}
        animate={{
          width: isLabel ? 72 : isPointer ? 44 : 28,
          height: isLabel ? 72 : isPointer ? 44 : 28,
          backgroundColor: isLabel
            ? 'rgba(185, 243, 107, 0.92)'
            : isPointer
              ? 'rgba(185, 243, 107, 0.14)'
              : 'rgba(185, 243, 107, 0)',
          borderColor: isPointer || isLabel ? 'rgba(185, 243, 107, 0.9)' : 'rgba(185, 243, 107, 0.45)',
        }}
        transition={{ type: 'spring', stiffness: 360, damping: 28 }}
        className="pointer-events-none fixed left-0 top-0 z-[100] flex items-center justify-center rounded-full border mix-blend-normal"
      >
        {isLabel && (
          <span className="font-mono text-[10px] font-semibold tracking-wider text-[#101116]">
            {cursorText}
          </span>
        )}
      </motion.div>

      {/* Center dot */}
      {!isLabel && (
        <motion.div
          aria-hidden="true"
          style={{ x: mouseX, y: mouseY, translateX: '-50%', translateY: '-50%' }}
          className="pointer-events-none fixed left-0 top-0 z-[101] h-1.5 w-1.5 rounded-full bg-[#B9F36B]"
        />
      )}
    </>
  );
}
