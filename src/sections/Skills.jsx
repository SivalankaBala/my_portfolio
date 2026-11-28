import { motion } from 'framer-motion';
import { SKILL_CATEGORIES } from '../data/skills';
import SectionHeading from '../components/ui/SectionHeading';

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Skills() {
  return (
    <section id="skills" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <SectionHeading
          index="02"
          eyebrow="Skills & Stack"
          title="Technologies I build with."
          subtitle="Organized across full-stack engineering, data systems, and applied machine learning."
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid gap-5 md:grid-cols-2 lg:grid-cols-3"
        >
          {SKILL_CATEGORIES.map((group) => (
            <motion.div
              key={group.id}
              variants={cardVariants}
              className="glass-card spotlight-card group rounded-2xl p-6 transition-transform duration-300 hover:-translate-y-1"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-display text-xl font-semibold text-white">
                    {group.category}
                  </h3>
                  <p className="mt-1 text-xs text-gray-400">{group.subtitle}</p>
                </div>
                <span className="rounded-md border border-[#B9F36B]/25 bg-[#B9F36B]/10 px-2 py-0.5 font-mono text-[10px] font-medium text-[#B9F36B]">
                  {group.accentTag}
                </span>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-xl border border-white/10 bg-[#101116]/85 px-3 py-1.5 font-mono text-xs text-gray-200 transition-colors duration-200 group-hover:border-white/20 hover:!border-[#B9F36B] hover:text-[#B9F36B]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
