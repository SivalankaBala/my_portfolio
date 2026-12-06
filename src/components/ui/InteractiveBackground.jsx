import { useEffect, useRef } from 'react';
import { motion, useMotionTemplate, useMotionValue, useSpring } from 'framer-motion';

/**
 * Interactive background active in both Dark and Light themes:
 * - Desktop: cursor-following dual-tone ambient spotlight + pointer-reactive constellation.
 * - Mobile / Touch: gentle auto-drifting ambient aura, touch-reactive spotlight/nodes,
 *   and subtle scroll-linked particle drift so mobile view feels equally alive at 60fps.
 */
export default function InteractiveBackground({ theme = 'dark' }) {
  const isLight = theme === 'light';
  const canvasRef = useRef(null);
  const pointerRef = useRef({ x: -9999, y: -9999, active: false });
  const touchTimeoutRef = useRef(0);

  const rawX = useMotionValue(-400);
  const rawY = useMotionValue(-400);
  const smoothX = useSpring(rawX, { stiffness: 110, damping: 24, mass: 0.6 });
  const smoothY = useSpring(rawY, { stiffness: 110, damping: 24, mass: 0.6 });

  const darkAura = useMotionTemplate`radial-gradient(560px circle at ${smoothX}px ${smoothY}px, rgba(185, 243, 107, 0.1), rgba(56, 189, 248, 0.05) 42%, transparent 72%)`;
  const lightAura = useMotionTemplate`radial-gradient(560px circle at ${smoothX}px ${smoothY}px, rgba(132, 204, 22, 0.15), rgba(56, 189, 248, 0.09) 42%, transparent 72%)`;

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isTouchDevice = window.matchMedia('(pointer: coarse)').matches;
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let animId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let lastScrollY = window.scrollY;
    const dpr = Math.min(window.devicePixelRatio || 1, width < 768 ? 1.25 : 1.5);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    // Seed initial spotlight in the upper-center on touch devices so mobile glows immediately
    if (isTouchDevice || width < 768) {
      rawX.set(width * 0.5);
      rawY.set(height * 0.35);
    }

    const nodeCount = width < 768 ? 28 : 46;
    const connectionDist = width < 768 ? 115 : 135;
    const nodes = Array.from({ length: nodeCount }, (_, idx) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * (width < 768 ? 0.55 : 0.42),
      vy: (Math.random() - 0.5) * (width < 768 ? 0.55 : 0.42),
      r: idx % 3 === 0 ? 2.1 : 1.5,
      isSecondary: idx % 4 === 0,
    }));

      const handleMouseMove = (e) => {
        rawX.set(e.clientX);
        rawY.set(e.clientY);
        pointerRef.current = { x: e.clientX, y: e.clientY, active: true };
      };

        const handleMouseLeave = () => {
          pointerRef.current.active = false;
        };

        const handleTouch = (e) => {
          const touch = e.touches?.[0];
          if (!touch) return;
          clearTimeout(touchTimeoutRef.current);
          rawX.set(touch.clientX);
          rawY.set(touch.clientY);
          pointerRef.current = { x: touch.clientX, y: touch.clientY, active: true };
        };

        const handleTouchEnd = () => {
          clearTimeout(touchTimeoutRef.current);
          touchTimeoutRef.current = window.setTimeout(() => {
            pointerRef.current.active = false;
          }, 650);
        };

        const handleScroll = () => {
          if (prefersReduced) return;
          const currentY = window.scrollY;
          const deltaY = Math.max(-24, Math.min(24, currentY - lastScrollY));
          lastScrollY = currentY;
          for (let i = 0; i < nodes.length; i += 1) {
            nodes[i].y -= deltaY * 0.18;
            if (nodes[i].y < 0) nodes[i].y += height;
            if (nodes[i].y > height) nodes[i].y -= height;
          }
        };

        window.addEventListener('mousemove', handleMouseMove, { passive: true });
        window.addEventListener('mouseleave', handleMouseLeave);
        window.addEventListener('touchstart', handleTouch, { passive: true });
        window.addEventListener('touchmove', handleTouch, { passive: true });
        window.addEventListener('touchend', handleTouchEnd, { passive: true });
        window.addEventListener('scroll', handleScroll, { passive: true });
        window.addEventListener('resize', resize);

        const primaryRgb = isLight ? '77, 139, 17' : '185, 243, 107';
        const secondaryRgb = isLight ? '37, 99, 235' : '56, 189, 248';
        const startTime = performance.now();

          const renderFrame = (now) => {
            ctx.clearRect(0, 0, width, height);
            const ptr = pointerRef.current;

            // On touch/mobile when not actively touching, gently orbit the ambient spotlight
            if (!prefersReduced && (isTouchDevice || width < 768) && !ptr.active) {
              const t = (now - startTime) * 0.00055;
              rawX.set(width * (0.5 + 0.28 * Math.sin(t)));
              rawY.set(height * (0.42 + 0.22 * Math.cos(t * 0.85)));
            }

            for (let i = 0; i < nodes.length; i += 1) {
              const n = nodes[i];

              if (!prefersReduced) {
                n.x += n.vx;
                n.y += n.vy;

                if (n.x < 0) n.x = width;
                if (n.x > width) n.x = 0;
                if (n.y < 0) n.y = height;
                if (n.y > height) n.y = 0;

                if (ptr.active) {
                  const dx = ptr.x - n.x;
                  const dy = ptr.y - n.y;
                  const distSq = dx * dx + dy * dy;
                  if (distSq > 400 && distSq < 28000) {
                    const dist = Math.sqrt(distSq);
                    n.x -= (dx / dist) * 0.35;
                    n.y -= (dy / dist) * 0.35;
                  }
                }
              }

              // Draw node dot
              ctx.beginPath();
              ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
              ctx.fillStyle = n.isSecondary
          ?`rgba(${secondaryRgb}, ${isLight ? 0.4 : 0.48})`
          : `rgba(${primaryRgb}, ${isLight ? 0.46 : 0.48})`;
    ctx.fill();

    // Connect nearby nodes
    for (let j = i + 1; j < nodes.length; j += 1) {
      const m = nodes[j];
      const dx = n.x - m.x;
      const dy = n.y - m.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < connectionDist) {
          const alpha = (1 - dist / connectionDist) * (isLight ? 0.18 : 0.16);
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(m.x, m.y);
          ctx.strokeStyle = `rgba(${primaryRgb}, ${alpha})`;
          ctx.lineWidth = 0.85;
          ctx.stroke();
        }
      }

      // Connect nodes directly to active pointer / touch point
      if (ptr.active) {
        const pdx = ptr.x - n.x;
        const pdy = ptr.y - n.y;
        const pDist = Math.sqrt(pdx * pdx + pdy * pdy);
        if (pDist < 175) {
          const alpha = (1 - pDist / 175) * (isLight ? 0.36 : 0.34);
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(ptr.x, ptr.y);
          ctx.strokeStyle = n.isSecondary
            ? `rgba(${secondaryRgb}, ${alpha})`
            : `rgba(${primaryRgb}, ${alpha})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }

    if (!prefersReduced) {
      animId = requestAnimationFrame(renderFrame);
    }
  };

  animId = requestAnimationFrame(renderFrame);

  return () => {
    cancelAnimationFrame(animId);
    clearTimeout(touchTimeoutRef.current);
    window.removeEventListener('mousemove', handleMouseMove);
    window.removeEventListener('mouseleave', handleMouseLeave);
    window.removeEventListener('touchstart', handleTouch);
    window.removeEventListener('touchmove', handleTouch);
    window.removeEventListener('touchend', handleTouchEnd);
    window.removeEventListener('scroll', handleScroll);
    window.removeEventListener('resize', resize);
  };
}, [isLight, rawX, rawY]);

return (
  <div
    aria-hidden="true"
    className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
  >
    {/* Radial depth wash */}
    <div
      className={
        isLight
            ? 'absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(56,189,248,0.1),transparent),radial-gradient(ellipse_60%_50%_at_90%_90%,rgba(132,204,22,0.09),transparent)]'
            : 'absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(56,189,248,0.09),transparent),radial-gradient(ellipse_60%_50%_at_90%_90%,rgba(185,243,107,0.07),transparent)]'
      }
    />

    {/* Cursor / Touch-reactive ambient spotlight */}
    <motion.div
      style={{ background: isLight ? lightAura : darkAura }}
      className="absolute inset-0"
    />

    {/* Interactive neural particle field */}
    <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
  </div>
);
}
