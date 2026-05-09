'use client';

import { useState } from 'react';
import CryptoJS from 'crypto-js';

export default function Sha256Tool() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      <div>
        <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">输入</label>
        <textarea className="w-full h-64 p-4 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 font-mono text-sm resize-none focus:ring-2 focus:ring-blue-500 outline-none" value={input} onChange={(e) => setInput(e.target.value)} placeholder="输入文本" />
        <button onClick={() => setOutput(CryptoJS.SHA256(input).toString())} className="mt-3 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 transition">生成 SHA256</button>
      </div>
      <div>
        <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">SHA256 结果</label>
        <div className="w-full min-h-16 p-4 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 font-mono text-sm flex items-center break-all">{output || '结果将显示在这里'}</div>
      </div>
    </div>
  );
}
