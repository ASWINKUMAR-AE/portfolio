import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ExternalLink, FolderGit2, GitFork, Github, Search, Star } from 'lucide-react';
import AnimatedText from '../common/AnimatedText';
import ContributionSkyline from '@/components/ui/contribution-skyline';
import {
  GITHUB_PROFILE_URL,
  GITHUB_USERNAME,
  type GitHubRepo,
  INITIAL_CONTRIBUTION_END_DATE,
  INITIAL_CONTRIBUTIONS,
  INITIAL_REPOS,
} from '@/data/githubData';

const LANGUAGE_COLORS: Record<string, string> = {
  TypeScript: '#3178c6',
  Python: '#3572A5',
  JavaScript: '#f1e05a',
  Vue: '#41b883',
  HTML: '#e34c26',
  PHP: '#4F5D95',
  SCSS: '#c6538c',
  Roff: '#ecdebe',
};

function formatUpdatedDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

const GitHubSection: React.FC = () => {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  const [repos, setRepos] = useState<GitHubRepo[]>(INITIAL_REPOS);
  const [contributions, setContributions] = useState<number[]>(INITIAL_CONTRIBUTIONS);
  const [contribEndDate, setContribEndDate] = useState<Date>(INITIAL_CONTRIBUTION_END_DATE);
  const [contribKey, setContribKey] = useState<string>('initial');
  const [selectedLang, setSelectedLang] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  useEffect(() => {
    const controller = new AbortController();

    async function loadGitHubData() {
      try {
        const repoRes = await fetch(
          `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=100`,
          { signal: controller.signal },
        );
        if (repoRes.ok) {
          const data = (await repoRes.json()) as GitHubRepo[];
          if (Array.isArray(data) && data.length > 0) {
            setRepos(data);
          }
        }
      } catch {
        // Keep fallback repository snapshot if offline or rate-limited
      }

      try {
        const contribRes = await fetch(
          `https://github-contributions-api.jogruber.de/v4/${GITHUB_USERNAME}?y=last`,
          { signal: controller.signal },
        );
        if (contribRes.ok) {
          const payload = (await contribRes.json()) as {
            contributions?: { date: string; count: number }[];
          };
          if (Array.isArray(payload.contributions) && payload.contributions.length > 0) {
            const sorted = [...payload.contributions].sort((a, b) =>
              a.date.localeCompare(b.date),
            );
            const lastDateStr = sorted[sorted.length - 1]?.date;
            if (lastDateStr) {
              const [y, m, d] = lastDateStr.split('-').map(Number);
              if (y && m && d) {
                setContributions(sorted.map((item) => item.count));
                setContribEndDate(new Date(y, m - 1, d));
                setContribKey(lastDateStr);
              }
            }
          }
        }
      } catch {
        // Keep exact snapshot of ASWINKUMAR-AE contributions
      }
    }

    void loadGitHubData();
    return () => controller.abort();
  }, []);

  const languages = useMemo(() => {
    const counts = new Map<string, number>();
    for (const r of repos) {
      if (r.language) counts.set(r.language, (counts.get(r.language) ?? 0) + 1);
    }
    const top = Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([lang]) => lang);
    return ['All', ...top];
  }, [repos]);

  const filteredRepos = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return repos.filter((repo) => {
      const matchesLang = selectedLang === 'All' || repo.language === selectedLang;
      const matchesQuery =
        !q ||
        repo.name.toLowerCase().includes(q) ||
        (repo.description?.toLowerCase().includes(q) ?? false);
      return matchesLang && matchesQuery;
    });
  }, [repos, selectedLang, searchQuery]);

  const totalStars = useMemo(
    () => repos.reduce((sum, r) => sum + (r.stargazers_count || 0), 0),
    [repos],
  );

  return (
    <section id="github" className="py-24 bg-surface relative overflow-hidden">
      <div ref={ref} className="section-container">
        <div className="text-center mb-14">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.5 }}
            className="text-secondary uppercase tracking-widest text-sm mb-2"
          >
            Open Source &amp; Activity
          </motion.p>
          <AnimatedText
            text="GitHub Repositories"
            el="h2"
            className="heading-lg text-gradient"
            once
          />
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-4 text-secondary max-w-2xl mx-auto"
          >
            Last year of coding activity in interactive 3D Skyline side-view alongside my public repositories on GitHub.
          </motion.p>
        </div>

        {/* Side-by-side layout: Contributions Skyline (left) + Repositories list (right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Side: Profile header + 3D Contribution Skyline */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-7 space-y-5"
          >
            <div className="glass rounded-[24px] p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <h3 className="font-heading font-bold text-lg truncate">
                    @{GITHUB_USERNAME}
                  </h3>
                </div>
                <p className="text-xs text-secondary">
                  {repos.length} public repositories &bull; {totalStars} stars &bull; Drag skyline to rotate
                </p>
              </div>

              <a
                href={GITHUB_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 bg-primary text-background rounded-full text-sm font-medium inline-flex items-center gap-2 hover:bg-primary-hover transition-colors interactive shrink-0"
              >
                <Github size={16} />
                View Profile
              </a>
            </div>

            <ContributionSkyline
              key={contribKey}
              title={`${GITHUB_USERNAME} Contributions`}
              data={contributions}
              endDate={contribEndDate}
              defaultSkyline={true}
              sound={true}
              volume={0.6}
            />
          </motion.div>

          {/* Right Side View: Repositories Browser */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
            transition={{ duration: 0.5, delay: 0.35 }}
            className="lg:col-span-5 glass rounded-[28px] p-5 sm:p-6 flex flex-col"
          >
            <div className="flex items-center justify-between gap-3 mb-4">
              <div className="flex items-center gap-2">
                <FolderGit2 size={20} className="text-primary" />
                <h3 className="font-heading font-bold text-xl">Repositories</h3>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-accent text-xs text-secondary font-mono">
                {filteredRepos.length} / {repos.length}
              </span>
            </div>

            {/* Search input */}
            <div className="relative mb-3">
              <Search
                size={15}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-secondary pointer-events-none"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search repositories..."
                aria-label="Search GitHub repositories"
                className="w-full pl-9 pr-3 py-2 rounded-xl bg-background/70 border border-white/10 text-sm text-primary placeholder:text-secondary/70 focus:outline-none focus:border-white/30"
              />
            </div>

            {/* Language filter pills */}
            <div className="flex flex-wrap gap-1.5 mb-4">
              {languages.map((lang) => (
                <button
                  key={lang}
                  type="button"
                  onClick={() => setSelectedLang(lang)}
                  className={`px-3 py-1 rounded-full text-xs font-medium transition-colors interactive ${
                    selectedLang === lang
                      ? 'bg-primary text-background'
                      : 'bg-background/60 text-secondary hover:text-primary'
                  }`}
                >
                  {lang}
                </button>
              ))}
            </div>

            {/* Scrollable repository list */}
            <div className="space-y-3 max-h-[430px] overflow-y-auto pr-1">
              {filteredRepos.length === 0 ? (
                <p className="text-sm text-secondary text-center py-8">
                  No matching repositories found.
                </p>
              ) : (
                filteredRepos.map((repo) => (
                  <div
                    key={repo.name}
                    className="p-3.5 rounded-2xl bg-background/60 border border-white/10 hover:border-white/25 transition-colors group"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <a
                        href={repo.html_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-heading font-semibold text-sm text-primary hover:underline truncate interactive"
                      >
                        {repo.name}
                      </a>
                      <div className="flex items-center gap-1.5 shrink-0">
                        {repo.homepage && (
                          <a
                            href={repo.homepage}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Live demo for ${repo.name}`}
                            className="p-1.5 rounded-full bg-accent text-primary hover:bg-primary hover:text-background transition-colors interactive"
                          >
                            <ExternalLink size={12} />
                          </a>
                        )}
                        <a
                          href={repo.html_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Open ${repo.name} on GitHub`}
                          className="p-1.5 rounded-full bg-accent text-primary hover:bg-primary hover:text-background transition-colors interactive"
                        >
                          <Github size={12} />
                        </a>
                      </div>
                    </div>

                    {repo.description && (
                      <p className="text-xs text-secondary mt-1.5 line-clamp-2">
                        {repo.description}
                      </p>
                    )}

                    <div className="flex flex-wrap items-center gap-3 mt-2.5 text-[11px] text-secondary">
                      {repo.language && (
                        <span className="inline-flex items-center gap-1.5">
                          <span
                            className="w-2.5 h-2.5 rounded-full"
                            style={{
                              backgroundColor: LANGUAGE_COLORS[repo.language] ?? '#8b949e',
                            }}
                          />
                          {repo.language}
                        </span>
                      )}
                      <span className="inline-flex items-center gap-1">
                        <Star size={11} />
                        {repo.stargazers_count}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <GitFork size={11} />
                        {repo.forks_count}
                      </span>
                      <span className="ml-auto font-mono opacity-80">
                        {formatUpdatedDate(repo.updated_at)}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default GitHubSection;
