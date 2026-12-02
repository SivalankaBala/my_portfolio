import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Check,
  Command,
  Compass,
  Copy,
  FileText,
  FolderGit2,
  Github,
  Linkedin,
  Moon,
  Search,
  Sun,
  X,
} from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { PROJECTS } from '../../data/projects';

/**
 * Developer command palette (Ctrl+K / Cmd+K) for quick section jumps,
 * project exploration, social links, theme switching, and copying email.
 */
export default function CommandPalette({ open, onClose, theme = 'dark', onToggleTheme }) {
  const [query, setQuery] = useState('');
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const actions = useMemo(() => {
    const navItems = [
      { id: 'nav-hero', label: 'Go to Home', group: 'Navigate', href: '#hero', icon: Compass },
      { id: 'nav-about', label: 'Go to About Me', group: 'Navigate', href: '#about', icon: Compass },
      { id: 'nav-skills', label: 'Go to Skills & Stack', group: 'Navigate', href: '#skills', icon: Compass },
      { id: 'nav-projects', label: 'Go to Projects', group: 'Navigate', href: '#projects', icon: Compass },
      { id: 'nav-experience', label: 'Go to Experience', group: 'Navigate', href: '#experience', icon: Compass },
      { id: 'nav-education', label: 'Go to Academics', group: 'Navigate', href: '#education', icon: Compass },
      { id: 'nav-contact', label: 'Go to Contact', group: 'Navigate', href: '#contact', icon: Compass },
    ];

    const projectItems = PROJECTS.map((p) => ({
      id: `proj-${p.id}`,
      label: p.title,
      subtitle: p.category,
      group: 'Projects',
      href: '#projects',
      icon: FolderGit2,
    }));

    const quickItems = [
      {
        id: 'act-resume',
        label: 'Open Resume (PDF)',
        group: 'Actions',
        external: PROFILE.resumeUrl,
        icon: FileText,
      },
      {
        id: 'act-github',
        label: 'Open GitHub Profile',
        group: 'Actions',
        external: PROFILE.github,
        icon: Github,
      },
      {
        id: 'act-linkedin',
        label: 'Open LinkedIn Profile',
        group: 'Actions',
        external: PROFILE.linkedin,
        icon: Linkedin,
      },
      {
        id: 'act-theme',
        label: theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode',
        group: 'Actions',
        isThemeToggle: true,
        icon: theme === 'dark' ? Sun : Moon,
      },
      {
        id: 'act-copy-email',
        label: copiedEmail ? `Copied ${PROFILE.email}` : `Copy Email (${PROFILE.email})`,
        group: 'Actions',
        isCopyEmail: true,
        icon: copiedEmail ? Check : Copy,
      },
    ];

    return [...navItems, ...projectItems, ...quickItems];
  }, [copiedEmail, theme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        (item.subtitle && item.subtitle.toLowerCase().includes(q))
    );
  }, [actions, query]);

  useEffect(() => {
    setSelectedIdx(0);
  }, [query, open]);

  const runAction = async (item) => {
    if (!item) return;
    if (item.isThemeToggle) {
      if (onToggleTheme) onToggleTheme();
      onClose();
      return;
    }

    if (item.isCopyEmail) {
      try {
        await navigator.clipboard.writeText(PROFILE.email);
        setCopiedEmail(true);
        setTimeout(() => {
          setCopiedEmail(false);
          onClose();
        }, 700);
      } catch {
        onClose();
      }
      return;
    }

    if (item.external) {
      window.open(item.external, '_blank', 'noopener,noreferrer');
      onClose();
      return;
    }

    if (item.href) {
      const target = document.querySelector(item.href);
      if (target) target.scrollIntoView({ behavior: 'smooth' });
      onClose();
    }
  };

  useEffect(() => {
    if (!open) return undefined;

    const handleKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIdx((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIdx((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === 'Enter' && filtered[selectedIdx]) {
        e.preventDefault();
        runAction(filtered[selectedIdx]);
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, filtered, selectedIdx, onClose]);

  useEffect(() => {
    if (!open) setQuery('');
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Command Palette"
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 px-4 pt-20 backdrop-blur-md sm:pt-28"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -8 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-card w-full max-w-xl overflow-hidden rounded-2xl border border-white/15 shadow-2xl"
          >
            {/* Search input */}
            <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3.5">
              <Search className="h-4 w-4 shrink-0 text-[#B9F36B]" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to section, project, or action..."
                className="w-full bg-transparent text-sm text-white placeholder-gray-400 outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close command palette"
                className="rounded-lg p-1 text-gray-400 transition hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Results list */}
            <div className="max-h-80 overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <p className="py-8 text-center font-mono text-xs text-gray-400">
                  No matching commands found.
                </p>
              ) : (
                filtered.map((item, idx) => {
                  const Icon = item.icon;
                  const active = idx === selectedIdx;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => setSelectedIdx(idx)}
                      onClick={() => runAction(item)}
                      className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-sm transition ${
                        active
                          ? 'bg-[#B9F36B]/15 text-[#B9F36B]'
                          : 'text-gray-300 hover:bg-white/5'
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <Icon className="h-4 w-4 shrink-0" />
                        <span>{item.label}</span>
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-gray-500">
                        {item.subtitle || item.group}
                      </span>
                    </button>
                  );
                })
              )}
            </div>

            {/* Footer hints */}
            <div className="flex items-center justify-between border-t border-white/10 bg-[#101116]/70 px-4 py-2 font-mono text-[11px] text-gray-400">
              <span className="inline-flex items-center gap-1.5">
                <Command className="h-3 w-3 text-[#B9F36B]" />
                <span>↑↓ Navigate · Enter Select</span>
              </span>
              <span>Esc Close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
