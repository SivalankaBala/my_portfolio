import { motion } from 'framer-motion';

export default function SectionHeading({ index, title, subtitle, icon: Icon }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="mb-12"
    >
      <div className="mb-3 flex items-center gap-3">
        <span className="font-mono text-xs font-semibold tracking-widest text-[#B9F36B]">
          {index} //
        </span>
        <span className="h-px w-10 bg-[#B9F36B]/50" />
      </div>

      <div className="flex items-center gap-3">
        {Icon && (
          <motion.span
            initial={{ opacity: 0, rotate: -18, scale: 0.8 }}
            whileInView={{ opacity: 1, rotate: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ type: 'spring', stiffness: 260, damping: 18 }}
            className="inline-flex"
          >
            <Icon className="h-6 w-6 shrink-0 text-[#B9F36B] sm:h-7 sm:w-7" />
          </motion.span>
        )}
        <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
          {title}
        </h2>
      </div>

      {subtitle && (
        <p className="mt-3 max-w-2xl text-base text-gray-400 sm:text-lg">{subtitle}</p>
      )}
    </motion.div>
  );
}
