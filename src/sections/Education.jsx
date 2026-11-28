import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import { EDUCATION } from '../data/timeline';
import SectionHeading from '../components/ui/SectionHeading';

export default function Education() {
  return (
    <section id="education" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <SectionHeading
          index="05"
          eyebrow="Academics"
          title="Academic background & milestones."
          subtitle="Educational progression from secondary school through Computer Science engineering."
        />

        <div className="space-y-6">
          {EDUCATION.map((edu, idx) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="glass-card spotlight-card rounded-3xl p-6 sm:p-8"
            >
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#B9F36B]/30 bg-[#B9F36B]/10 text-[#B9F36B]">
                    <GraduationCap className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
                      {edu.degree}
                    </h3>
                    <p className="mt-1 text-base font-medium text-gray-300">
                      {edu.institution}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 sm:flex-col sm:items-end">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full border border-[#B9F36B]/40 bg-[#B9F36B]/15 px-3 py-1 font-mono text-xs font-semibold text-[#B9F36B]">
                      {edu.score}
                    </span>
                    <span className="rounded-full border border-white/10 bg-[#101116] px-3 py-1 font-mono text-xs text-gray-300">
                      {edu.status}
                    </span>
                  </div>
                  <span className="font-mono text-xs text-gray-400">{edu.period}</span>
                </div>
              </div>

              <p className="mt-5 max-w-3xl text-sm leading-relaxed text-gray-400 sm:text-base">
                {edu.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-2 border-t border-white/10 pt-5">
                {edu.coursework.map((course) => (
                  <span
                    key={course}
                    className="rounded-lg border border-white/10 bg-[#101116] px-3 py-1.5 font-mono text-xs text-gray-300"
                  >
                    {course}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
