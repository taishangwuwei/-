'use client';

import { useState } from 'react';
import { tools } from '@/lib/tools';

export default function Header() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<typeof tools>([]);

  const handleSearch = (q: string) => {
    setQuery(q);
    if (q.trim()) {
      setResults(
        tools.filter(
          (t) =>
            t.name.includes(q) ||
            t.description.includes(q) ||
            t.slug.includes(q.toLowerCase())
        )
      );
    } else {
      setResults([]);
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-zinc-200 dark:bg-zinc-950/80 dark:border-zinc-800">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
        <a href="/" className="flex items-center gap-2 shrink-0">
          <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            打工工具
          </span>
        </a>

        <div className="relative flex-1 max-w-md">
          <input
            type="text"
            placeholder="搜索工具..."
            value={query}
            onChange={(e) => handleSearch(e.target.value)}
            className="w-full h-10 px-4 rounded-lg bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-sm outline-none focus:ring-2 focus:ring-blue-500 transition"
          />
          {results.length > 0 && query && (
            <div className="absolute top-full mt-1 left-0 right-0 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded-lg shadow-lg max-h-64 overflow-auto">
              {results.map((t) => (
                <a
                  key={t.slug}
                  href={`/tool/${t.slug}`}
                  className="flex items-center gap-3 px-4 py-3 hover:bg-zinc-50 dark:hover:bg-zinc-800 transition text-sm"
                  onClick={() => { setQuery(''); setResults([]); }}
                >
                  <span className="text-lg">{t.icon}</span>
                  <div>
                    <div className="font-medium text-zinc-900 dark:text-zinc-100">{t.name}</div>
                    <div className="text-zinc-500 text-xs">{t.description}</div>
                  </div>
                </a>
              ))}
            </div>
          )}
        </div>

        <a
          href="https://github.com"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden sm:flex items-center gap-1.5 text-sm text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 transition"
        >
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>
          GitHub
        </a>
      </div>
    </header>
  );
}
