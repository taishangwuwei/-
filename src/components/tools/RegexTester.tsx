'use client';

import { useState } from 'react';

export default function RegexTester() {
  const [pattern, setPattern] = useState('');
  const [flags, setFlags] = useState('g');
  const [input, setInput] = useState('');
  const [matches, setMatches] = useState<string[]>([]);
  const [error, setError] = useState('');

  const test = () => {
    setError('');
    setMatches([]);
    if (!pattern) return;
    try {
      const re = new RegExp(pattern, flags);
      if (flags.includes('g')) {
        const m = [...input.matchAll(re)].map((m) => m[0]);
        setMatches(m);
      } else {
        const m = input.match(re);
        setMatches(m ? [m[0]] : []);
      }
    } catch (e: any) {
      setError(e.message);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      <div>
        <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">正则表达式</label>
        <div className="flex gap-2">
          <span className="flex items-center px-3 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-500 text-sm">/</span>
          <input className="flex-1 p-2 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 font-mono text-sm focus:ring-2 focus:ring-blue-500 outline-none" value={pattern} onChange={(e) => setPattern(e.target.value)} placeholder="正则表达式" />
          <span className="flex items-center px-3 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-500 text-sm">/</span>
          <input className="w-16 p-2 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 font-mono text-sm focus:ring-2 focus:ring-blue-500 outline-none" value={flags} onChange={(e) => setFlags(e.target.value)} placeholder="g" />
        </div>
        <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mt-4 mb-2">测试文本</label>
        <textarea className="w-full h-48 p-4 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-sm resize-none font-mono focus:ring-2 focus:ring-blue-500 outline-none" value={input} onChange={(e) => setInput(e.target.value)} placeholder="输入测试文本" />
        <button onClick={test} className="mt-3 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 transition">测试</button>
        {error && <div className="mt-2 text-sm text-red-500">{error}</div>}
      </div>
      <div>
        <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">匹配结果 ({matches.length})</label>
        <div className="max-h-96 overflow-auto rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 p-4">
          {matches.length === 0 ? (
            <p className="text-sm text-zinc-400">无匹配结果</p>
          ) : (
            matches.map((m, i) => (
              <div key={i} className="py-1 font-mono text-sm text-zinc-700 dark:text-zinc-300 border-b border-zinc-100 dark:border-zinc-800 last:border-0">
                [{i}]: {m}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
