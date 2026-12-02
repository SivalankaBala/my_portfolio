import { motion } from 'framer-motion';
import { Award, Calendar, GraduationCap, MapPin } from 'lucide-react';
import { EDUCATION } from '../data/timeline';
import SectionHeading from '../components/ui/SectionHeading';
import TiltCard from '../components/ui/TiltCard';

export default function Education() {
  return (
    <section id="education" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="border-t border-white/8 pt-12">
          <SectionHeading index="05" icon={GraduationCap} title="EDUCATION JOURNEY" />

          <div className="grid gap-5 md:grid-cols-3">
            {EDUCATION.map((edu, idx) => (
              <motion.div
                key={edu.id}
                initial={{ opacity: 0, y: 36, scale: 0.94 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                whileHover={{ y: -6 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <TiltCard
                  maxTilt={6}
                  className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl p-6"
                >
                  {/* Animated top accent sweep on hover */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-[#B9F36B] via-emerald-300 to-transparent transition-transform duration-500 group-hover:scale-x-100"
                  />

                  <div>
                    {/* Top row: Calendar + Date & optional CURRENT pill */}
                    <div className="flex min-h-[26px] items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-2 font-mono text-xs text-[#B9F36B]">
                        <Calendar className="h-3.5 w-3.5 shrink-0 transition-transform duration-300 group-hover:scale-110" />
                        {edu.period}
                      </span>

                      {edu.isCurrent && (
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#B9F36B]/40 bg-[#B9F36B]/10 px-3 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-[#B9F36B] uppercase">
                          <span className="relative flex h-1.5 w-1.5">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#B9F36B] opacity-75" />
                            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#B9F36B]" />
                          </span>
                          CURRENT
                        </span>
                      )}
                    </div>

                    {/* Institution */}
                    <h3 className="mt-4 font-display text-lg font-bold leading-snug text-white transition-colors duration-300 group-hover:text-[#B9F36B] sm:text-xl">
                      {edu.institution}
                    </h3>

                    {/* Location */}
                    <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-gray-400">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-gray-500 transition-transform duration-300 group-hover:-translate-y-0.5" />
                      {edu.location}
                    </p>

                    {/* Degree / Program */}
                    <p className="mt-4 text-sm text-gray-300">{edu.degree}</p>
                  </div>

                  {/* Bottom row: Performance label & score */}
                  <div className="mt-6 flex items-center justify-between gap-2 border-t border-white/10 pt-4">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-wider text-gray-400 uppercase">
                      <Award className="h-3.5 w-3.5 text-[#B9F36B] transition-transform duration-300 group-hover:rotate-12" />
                      PERFORMANCE
                    </span>
                    <span className="font-mono text-xs font-semibold text-[#B9F36B] transition-transform duration-300 group-hover:scale-105">
                      {edu.score}
                    </span>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
