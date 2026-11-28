import { motion } from 'framer-motion';
import { Code2, Cpu, Compass, Terminal } from 'lucide-react';
import { PROFILE } from '../data/profile';
import SectionHeading from '../components/ui/SectionHeading';

const CARD_ICONS = [Cpu, Code2, Compass, Terminal];

export default function About() {
  return (
    <section id="about" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <SectionHeading
          index="01"
          eyebrow="About Me"
          title="Engineering intelligence into practical web products."
          subtitle="Combining machine learning models with responsive full-stack architecture."
        />

        <div className="grid gap-5 lg:grid-cols-12">
          {/* Primary Bio Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="glass-card spotlight-card rounded-3xl p-6 sm:p-8 lg:col-span-7"
          >
            <div className="mb-4 inline-flex items-center gap-2 rounded-lg bg-[#B9F36B]/10 px-3 py-1 font-mono text-xs text-[#B9F36B]">
              <span>who_i_am.md</span>
            </div>
            <div className="space-y-4 text-base leading-relaxed text-gray-300 sm:text-lg">
              {PROFILE.aboutParagraphs.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap gap-3 border-t border-white/10 pt-5 font-mono text-xs text-gray-400">
              <span className="rounded-lg border border-white/10 bg-[#101116] px-3 py-1.5">
                {PROFILE.college}
              </span>
              <span className="rounded-lg border border-white/10 bg-[#101116] px-3 py-1.5">
                {PROFILE.location}
              </span>
            </div>
          </motion.div>

          {/* Bento Highlight Grid */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5">
            {PROFILE.highlights.map((item, idx) => {
              const Icon = CARD_ICONS[idx % CARD_ICONS.length];
              return (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="glass-card spotlight-card flex flex-col justify-between rounded-2xl p-5"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#B9F36B]/25 bg-[#B9F36B]/10 text-[#B9F36B]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="mt-6">
                    <p className="font-mono text-xs uppercase tracking-wider text-gray-400">
                      {item.label}
                    </p>
                    <p className="mt-1 font-display text-lg font-semibold text-white">
                      {item.value}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
