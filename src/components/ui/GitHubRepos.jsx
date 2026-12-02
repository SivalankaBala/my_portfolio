import { useEffect, useState } from 'react';
import { ArrowUpRight, GitFork, Github, Star } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import SpotlightCard from './SpotlightCard';

const CACHE_KEY = 'gh_repos_sivalankabala_v1';
const CACHE_TTL_MS = 10 * 60 * 1000;

export default function GitHubRepos() {
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [unavailable, setUnavailable] = useState(false);

  useEffect(() => {
    let active = true;

    const loadRepos = async () => {
      try {
        const cachedRaw = sessionStorage.getItem(CACHE_KEY);
        if (cachedRaw) {
          const cached = JSON.parse(cachedRaw);
          if (Date.now() - cached.ts < CACHE_TTL_MS && Array.isArray(cached.data)) {
            if (active) {
              setRepos(cached.data);
              setLoading(false);
            }
            return;
          }
        }
      } catch {
        // Ignore sessionStorage errors
      }

      try {
        const res = await fetch(
          'https://api.github.com/users/SivalankaBala/repos?sort=updated&per_page=6'
        );
        if (!res.ok) throw new Error('GitHub API unavailable');
        const data = await res.json();
        const filtered = (Array.isArray(data) ? data : [])
          .filter((r) => !r.fork)
          .slice(0, 3);

        try {
          sessionStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), data: filtered }));
        } catch {
          // Ignore storage quota errors
        }

        if (active) {
          setRepos(filtered);
          setLoading(false);
        }
      } catch {
        if (active) {
          setUnavailable(true);
          setLoading(false);
        }
      }
    };

    loadRepos();
    return () => {
      active = false;
    };
  }, []);

  if (unavailable || (!loading && repos.length === 0)) {
    return null;
  }

  return (
    <div className="mt-14">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <Github className="h-5 w-5 text-[#B9F36B]" />
          <h3 className="font-display text-xl font-bold text-white">
            Latest on GitHub
          </h3>
        </div>
        <a
          href={PROFILE.github}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 font-mono text-xs text-[#B9F36B] hover:underline"
        >
          View All Repositories
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>

      {loading ? (
        <div className="grid gap-4 md:grid-cols-3">
          {[0, 1, 2].map((n) => (
            <div
              key={n}
              className="glass-card h-36 animate-pulse rounded-2xl p-5"
            />
          ))}
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-3">
          {repos.map((repo) => (
            <SpotlightCard
              key={repo.id}
              className="flex flex-col justify-between rounded-2xl p-5 transition-transform duration-300 hover:-translate-y-1"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <a
                    href={repo.html_url}
                    target="_blank"
                    rel="noreferrer"
                    className="font-display text-base font-semibold text-white transition hover:text-[#B9F36B]"
                  >
                    {repo.name}
                  </a>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-gray-500" />
                </div>
                <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-gray-400">
                  {repo.description || 'Repository hosted on GitHub.'}
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 font-mono text-[11px] text-gray-400">
                <span className="text-[#B9F36B]">{repo.language || 'Code'}</span>
                <span className="flex items-center gap-3">
                  <span className="inline-flex items-center gap-1">
                    <Star className="h-3 w-3" />
                    {repo.stargazers_count}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <GitFork className="h-3 w-3" />
                    {repo.forks_count}
                  </span>
                </span>
              </div>
            </SpotlightCard>
          ))}
        </div>
      )}
    </div>
  );
}
