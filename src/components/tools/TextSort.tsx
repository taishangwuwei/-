'use client';

import { useState } from 'react';

export default function TextSort() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [order, setOrder] = useState<'asc' | 'desc'>('asc');
  const [caseSensitive, setCaseSensitive] = useState(false);

  const sort = () => {
    const lines = input.split('\n');
    const sorted = [...lines].sort((a, b) => {
      const va = caseSensitive ? a : a.toLowerCase();
      const vb = caseSensitive ? b : b.toLowerCase();
      return order === 'asc' ? va.localeCompare(vb) : vb.localeCompare(va);
    });
    setOutput(sorted.join('\n'));
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      <div>
        <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">输入文本（每行一条）</label>
        <textarea className="w-full h-72 p-4 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-sm resize-none font-mono focus:ring-2 focus:ring-blue-500 outline-none" value={input} onChange={(e) => setInput(e.target.value)} placeholder="每行一条数据" />
        <div className="flex items-center gap-4 mt-3">
          <select value={order} onChange={(e) => setOrder(e.target.value as 'asc' | 'desc')} className="px-3 py-2 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-sm">
            <option value="asc">升序</option>
            <option value="desc">降序</option>
          </select>
          <label className="flex items-center gap-2 text-sm text-zinc-700 dark:text-zinc-300">
            <input type="checkbox" checked={caseSensitive} onChange={(e) => setCaseSensitive(e.target.checked)} className="rounded" />
            区分大小写
          </label>
          <button onClick={sort} className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 transition">排序</button>
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">结果</label>
        <textarea className="w-full h-72 p-4 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-sm resize-none font-mono outline-none" value={output} readOnly placeholder="排序结果" />
      </div>
    </div>
  );
}
