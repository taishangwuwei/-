'use client';

import { useState } from 'react';

export default function TextDedup() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [stats, setStats] = useState('');

  const dedup = () => {
    const lines = input.split('\n');
    const seen = new Set<string>();
    const unique: string[] = [];
    let removed = 0;
    for (const line of lines) {
      if (seen.has(line)) { removed++; continue; }
      seen.add(line);
      unique.push(line);
    }
    setOutput(unique.join('\n'));
    setStats(`原始 ${lines.length} 行 → 去重后 ${unique.length} 行，移除 ${removed} 行重复`);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      <div>
        <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">输入文本</label>
        <textarea className="w-full h-80 p-4 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-sm resize-none font-mono focus:ring-2 focus:ring-blue-500 outline-none" value={input} onChange={(e) => setInput(e.target.value)} placeholder="每行一条数据" />
        <button onClick={dedup} className="mt-3 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 transition">去重</button>
      </div>
      <div>
        <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">结果</label>
        <textarea className="w-full h-80 p-4 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-sm resize-none font-mono outline-none" value={output} readOnly placeholder="去重结果" />
        {stats && <div className="mt-2 text-sm text-zinc-500">{stats}</div>}
      </div>
    </div>
  );
}
