import { motion } from 'framer-motion';
import { SKILL_CATEGORIES } from '../data/skills';
import SectionHeading from '../components/ui/SectionHeading';
import SpotlightCard from '../components/ui/SpotlightCard';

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
        <SectionHeading index="02" title="SKILLS" />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid gap-5 md:grid-cols-2 lg:grid-cols-3"
        >
          {SKILL_CATEGORIES.map((group) => (
            <SpotlightCard
              key={group.id}
              variants={cardVariants}
              className="group rounded-2xl p-6 transition-transform duration-300 hover:-translate-y-1"
            >
              <div className="flex items-center gap-2.5">
                <span className="h-2 w-2 shrink-0 rounded-full bg-[#B9F36B]" />
                <h3 className="font-mono text-xs font-semibold tracking-widest text-white uppercase">
                  {group.category}
                </h3>
              </div>

              <div className="mt-5 flex flex-wrap gap-2.5">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-white/10 bg-[#101116]/90 px-4 py-1.5 text-xs font-medium text-gray-200 transition-colors duration-200 group-hover:border-white/18 hover:!border-[#B9F36B] hover:text-[#B9F36B]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </SpotlightCard>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
