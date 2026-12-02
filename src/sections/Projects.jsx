import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Github, Layers } from 'lucide-react';
import { PROJECTS } from '../data/projects';
import SectionHeading from '../components/ui/SectionHeading';
import TiltCard from '../components/ui/TiltCard';
import ProjectModal from '../components/ui/ProjectModal';
import GitHubRepos from '../components/ui/GitHubRepos';

const FILTERS = ['All', 'AI / ML', 'Full-Stack', 'Hackathon'];

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeFilter, setActiveFilter] = useState('All');

  const visibleProjects = useMemo(() => {
    if (activeFilter === 'All') return PROJECTS;
    return PROJECTS.filter((p) => p.filterTags?.includes(activeFilter));
  }, [activeFilter]);

  return (
    <section id="projects" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <SectionHeading
          index="03"
          eyebrow="Featured Work"
          title="Projects built to solve real problems."
          subtitle="Filter by domain or click any project card to explore the problem statement, architecture, and core capabilities."
        />

        {/* Animated category filter pills */}
        <div className="mb-8 flex flex-wrap items-center gap-2">
          {FILTERS.map((filter) => {
            const isActive = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                className={`relative rounded-xl px-4 py-2 font-mono text-xs font-medium transition ${
                  isActive
                    ? 'text-[#101116]'
                    : 'border border-white/10 bg-[#20232C]/70 text-gray-300 hover:border-white/25 hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="project-filter-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-xl bg-[#B9F36B]"
                  />
                )}
                <span className="relative z-10">{filter}</span>
              </button>
            );
          })}
        </div>

        <motion.div layout className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, idx) => (
              <motion.div
                layout
                key={project.id}
                initial={{ opacity: 0, scale: 0.96, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94, y: 12 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
              >
              <TiltCard
                cursorText="VIEW"
                onClick={() => setSelectedProject(project)}
                className="flex h-full cursor-pointer flex-col justify-between p-6"
              >
                <div>
                  {/* Stylized Architectural Header Banner */}
                  <div className="relative mb-5 overflow-hidden rounded-xl border border-white/8 bg-[#101116] p-4">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-10 -right-10 h-28 w-28 rounded-full blur-2xl"
                      style={{ backgroundColor: project.accentHue, opacity: 0.2 }}
                    />
                    <div className="relative flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#B9F36B]">
                        <Layers className="h-3.5 w-3.5" />
                        {project.category}
                      </span>
                      <span className="font-mono text-[11px] text-gray-500">{project.year}</span>
                    </div>
                    <div className="relative mt-4 grid grid-cols-2 gap-2">
                      {project.metrics.map((m) => (
                        <div
                          key={m.label}
                          className="rounded-lg border border-white/8 bg-[#20232C]/60 px-2.5 py-2"
                        >
                          <p className="font-mono text-[10px] text-gray-400">{m.label}</p>
                          <p className="mt-0.5 text-xs font-semibold text-white">{m.value}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <h3 className="font-display text-xl font-bold text-white transition group-hover:text-[#B9F36B]">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-gray-400">
                    {project.summary}
                  </p>
                </div>

                <div className="mt-6">
                  <div className="flex flex-wrap gap-1.5">
                    {project.techStack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-white/10 bg-[#101116] px-2.5 py-1 font-mono text-[11px] text-gray-300"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.techStack.length > 4 && (
                      <span className="rounded-md border border-white/10 bg-[#101116] px-2.5 py-1 font-mono text-[11px] text-[#B9F36B]">
                        +{project.techStack.length - 4}
                      </span>
                    )}
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedProject(project);
                      }}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#B9F36B] hover:underline"
                    >
                      View Details
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      aria-label={`${project.title} GitHub repository`}
                      className="inline-flex items-center gap-1 text-xs text-gray-400 transition hover:text-white"
                    >
                      <Github className="h-4 w-4" />
                      Code
                    </a>
                  </div>
                </div>
              </TiltCard>
            </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        <GitHubRepos />
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}
