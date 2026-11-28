import { motion } from 'framer-motion';

export default function SectionHeading({ index, eyebrow, title, subtitle }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="mb-12 md:mb-14"
    >
      <div className="mb-3 inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-[#20232C]/80 px-3.5 py-1">
        <span className="font-mono text-xs font-medium text-[#B9F36B]">{index}</span>
        <span className="h-1 w-1 rounded-full bg-white/30" />
        <span className="font-mono text-xs uppercase tracking-widest text-gray-300">
          {eyebrow}
        </span>
      </div>
      <h2 className="text-3xl font-bold tracking-tight text-[#F4F5F7] sm:text-4xl md:text-5xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 max-w-2xl text-base text-gray-400 sm:text-lg">{subtitle}</p>
      )}
    </motion.div>
  );
}
