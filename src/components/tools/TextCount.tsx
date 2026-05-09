'use client';

import { useState } from 'react';

export default function TextCount() {
  const [input, setInput] = useState('');

  const lines = input.split('\n').length;
  const chars = input.length;
  const charsNoSpaces = input.replace(/\s/g, '').length;
  const words = input.trim() ? input.trim().split(/\s+/).length : 0;
  // Chinese character count
  const chineseChars = (input.match(/[\u4e00-\u9fa5]/g) || []).length;
  const bytes = new TextEncoder().encode(input).length;

  const stats = [
    { label: '字符数（含空格）', value: chars },
    { label: '字符数（不含空格）', value: charsNoSpaces },
    { label: '单词数', value: words },
    { label: '中文字数', value: chineseChars },
    { label: '行数', value: lines },
    { label: '字节数 (UTF-8)', value: bytes },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      <div>
        <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">输入文本</label>
        <textarea className="w-full h-80 p-4 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-sm resize-none focus:ring-2 focus:ring-blue-500 outline-none" value={input} onChange={(e) => setInput(e.target.value)} placeholder="输入或粘贴文本..." />
      </div>
      <div>
        <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">统计结果</label>
        <div className="grid grid-cols-2 gap-3">
          {stats.map((s) => (
            <div key={s.label} className="p-3 rounded-lg bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700">
              <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">{s.value.toLocaleString()}</div>
              <div className="text-xs text-zinc-500 mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
