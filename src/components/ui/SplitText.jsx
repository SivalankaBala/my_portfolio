import { motion } from 'framer-motion';

/**
 * Masked staggered word reveal for display headlines.
 * Animates immediately on mount when immediate=true (recommended for Hero LCP),
 * otherwise reveals once when entering the viewport.
 */
export default function SplitText({
  text,
  className = '',
  delay = 0,
  immediate = false,
  as: Tag = 'h1',
}) {
  const words = text.split(' ');

  const container = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.055,
        delayChildren: delay,
      },
    },
  };

  const wordVariant = {
    hidden: { y: '110%', opacity: 0 },
    visible: {
      y: '0%',
      opacity: 1,
      transition: {
        duration: 0.65,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <Tag className={className}>
      <motion.span
        variants={container}
        initial="hidden"
        {...(immediate
          ? { animate: 'visible' }
          : { whileInView: 'visible', viewport: { once: true, amount: 0.3 } })}
        className="inline-flex flex-wrap gap-x-[0.26em] gap-y-1"
      >
        {words.map((word, idx) => (
          <span key={`${word}-${idx}`} className="inline-block overflow-hidden py-0.5">
            <motion.span variants={wordVariant} className="inline-block">
              {word}
            </motion.span>
          </span>
        ))}
      </motion.span>
    </Tag>
  );
}
