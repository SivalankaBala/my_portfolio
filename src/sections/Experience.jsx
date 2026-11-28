import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Award } from 'lucide-react';
import { EXPERIENCES } from '../data/timeline';
import SectionHeading from '../components/ui/SectionHeading';

export default function Experience() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 65%'],
  });
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="experience" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <SectionHeading
          index="04"
          eyebrow="Experience & Achievements"
          title="Leadership, hackathons & continuous learning."
          subtitle="Milestones outside the classroom where I build, mentor, and ship."
        />

        <div ref={containerRef} className="relative ml-3 pl-8 sm:ml-6 sm:pl-12">
          {/* Static background track */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-0 w-[2px] bg-white/10"
          />
          {/* Scroll-animated neon spine */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: lineScaleY }}
            className="absolute top-2 bottom-2 left-0 w-[2px] origin-top bg-[#B9F36B]"
          />

          <div className="space-y-8">
            {EXPERIENCES.map((exp, idx) => (
              <motion.article
                key={exp.id}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="glass-card spotlight-card relative rounded-2xl p-6 sm:p-7"
              >
                {/* Timeline node dot */}
                <span
                  aria-hidden="true"
                  className="absolute top-7 -left-[39px] flex h-4 w-4 items-center justify-center rounded-full border-2 border-[#B9F36B] bg-[#101116] sm:-left-[55px]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#B9F36B]" />
                </span>

                <div className="flex items-center">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#B9F36B]/12 px-3 py-1 font-mono text-xs text-[#B9F36B]">
                    <Award className="h-3.5 w-3.5" />
                    {exp.type}
                  </span>
                </div>

                <h3 className="mt-3 font-display text-xl font-bold text-white">{exp.role}</h3>
                <p className="text-sm font-medium text-gray-300">{exp.organization}</p>
                <p className="mt-3 text-sm leading-relaxed text-gray-400">{exp.description}</p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {exp.highlights.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg border border-white/10 bg-[#101116] px-2.5 py-1 font-mono text-[11px] text-gray-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
