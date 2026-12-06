import { Github, Home, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../../data/profile';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-white/10 bg-[#101116] py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-5 sm:flex-row sm:px-6">
        <div className="text-center sm:text-left">
          <p className="font-display text-base font-semibold text-white">{PROFILE.name}</p>
          <p className="mt-1 text-xs text-gray-400">Software Developer</p>
        </div>

          <div className="flex flex-col items-center gap-3 sm:items-end">
            <div className="flex items-center gap-3">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub profile"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#20232C] text-gray-300 transition hover:border-[#B9F36B]/50 hover:text-[#B9F36B]"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn profile"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#20232C] text-gray-300 transition hover:border-[#B9F36B]/50 hover:text-[#B9F36B]"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                aria-label="Send email"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#20232C] text-gray-300 transition hover:border-[#B9F36B]/50 hover:text-[#B9F36B]"
              >
                <Mail className="h-4 w-4" />
              </a>
              <button
                type="button"
                onClick={scrollToTop}
                aria-label="Go to home section"
                className="ml-2 inline-flex items-center gap-1.5 rounded-xl border border-[#B9F36B]/30 bg-[#B9F36B]/10 px-3.5 py-2 font-mono text-xs font-medium text-[#B9F36B] transition hover:bg-[#B9F36B] hover:text-[#101116]"
              >
                <Home className="h-3.5 w-3.5" />
                Home
              </button>
            </div>
            <p className="text-xs text-gray-400">Designed with purpose. Built with passion.</p>
          </div>
        </div>
    </footer>
  );
}
