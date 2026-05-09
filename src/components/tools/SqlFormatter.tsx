'use client';

import { useState } from 'react';
import { format as sqlFormat } from 'sql-formatter';

export default function SqlFormatter() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [error, setError] = useState('');

  const format = () => {
    try {
      setOutput(sqlFormat(input, { language: 'sql' }));
      setError('');
    } catch (e: any) {
      setError(e.message);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      <div>
        <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">输入 SQL</label>
        <textarea className="w-full h-80 p-4 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 font-mono text-sm resize-none focus:ring-2 focus:ring-blue-500 outline-none" value={input} onChange={(e) => setInput(e.target.value)} placeholder="SELECT * FROM users WHERE id = 1" />
        <button onClick={format} className="mt-3 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 transition">格式化</button>
      </div>
      <div>
        <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">结果</label>
        <textarea className="w-full h-80 p-4 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 font-mono text-sm resize-none outline-none" value={output} readOnly placeholder="格式化结果" />
        {error && <div className="mt-2 text-sm text-red-500">{error}</div>}
      </div>
    </div>
  );
}
