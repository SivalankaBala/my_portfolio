import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Github, ExternalLink, CheckCircle2, Layers } from 'lucide-react';

/**
 * Accessible project detail modal with Escape-to-close and backdrop click dismissal.
 */
export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="glass-card relative max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-white/12 p-6 shadow-2xl sm:p-8"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
              <div>
                <div className="mb-2 flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-[#B9F36B]/15 px-3 py-0.5 font-mono text-xs font-medium text-[#B9F36B]">
                    {project.category}
                  </span>
                  <span className="font-mono text-xs text-gray-400">{project.year}</span>
                </div>
                <h3
                  id="project-modal-title"
                  className="text-2xl font-bold text-[#F4F5F7] sm:text-3xl"
                >
                  {project.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 bg-[#101116] text-gray-300 transition hover:border-[#B9F36B]/50 hover:text-[#B9F36B]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Body */}
            <div className="mt-6 space-y-6">
              <p className="text-base leading-relaxed text-gray-300">{project.summary}</p>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-white/8 bg-[#101116]/70 p-4">
                  <h4 className="mb-1.5 font-mono text-xs uppercase tracking-wider text-[#B9F36B]">
                    Problem Statement
                  </h4>
                  <p className="text-sm leading-relaxed text-gray-300">{project.problem}</p>
                </div>
                <div className="rounded-2xl border border-white/8 bg-[#101116]/70 p-4">
                  <h4 className="mb-1.5 font-mono text-xs uppercase tracking-wider text-[#B9F36B]">
                    Engineering Solution
                  </h4>
                  <p className="text-sm leading-relaxed text-gray-300">{project.solution}</p>
                </div>
              </div>

              {/* Key Features */}
              <div>
                <h4 className="mb-3 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-gray-400">
                  <Layers className="h-4 w-4 text-[#B9F36B]" />
                  Core Capabilities
                </h4>
                <ul className="grid gap-2.5 sm:grid-cols-2">
                  {project.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 rounded-xl border border-white/6 bg-white/[0.02] p-3 text-sm text-gray-300"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#B9F36B]" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech Stack */}
              <div>
                <h4 className="mb-2.5 font-mono text-xs uppercase tracking-wider text-gray-400">
                  Technologies Used
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-white/10 bg-[#101116] px-3 py-1.5 font-mono text-xs text-gray-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#B9F36B] px-5 py-2.5 text-sm font-semibold text-[#101116] transition hover:brightness-110"
                  >
                    <Github className="h-4 w-4" />
                    Source Code
                  </a>
                )}
                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white transition hover:border-[#B9F36B]/50 hover:text-[#B9F36B]"
                  >
                    <ExternalLink className="h-4 w-4" />
                    Live Demo
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5 font-mono text-xs text-gray-400">
                    Demo link ready to attach
                  </span>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
