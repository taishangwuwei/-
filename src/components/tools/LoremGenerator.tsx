'use client';

import { useState } from 'react';

const WORDS = 'lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua ut enim ad minim veniam quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur excepteur sint occaecat cupidatat non proident sunt in culpa qui officia deserunt mollit anim id est laborum'.split(' ');

function generateLorem(type: 'paragraphs' | 'sentences' | 'words', count: number) {
  const result: string[] = [];
  for (let i = 0; i < count; i++) {
    const wc = 8 + Math.floor(Math.random() * 12);
    const words: string[] = [];
    for (let j = 0; j < wc; j++) words.push(WORDS[Math.floor(Math.random() * WORDS.length)]);
    if (type === 'words') { result.push(words.join(' ')); continue; }
    const sentence = words[0].charAt(0).toUpperCase() + words.slice(1).join(' ') + '.';
    result.push(sentence);
  }
  if (type === 'paragraphs') {
    const paragraphs: string[] = [];
    for (let i = 0; i < result.length; i += 4) paragraphs.push(result.slice(i, i + 4).join(' ') + '\n');
    return paragraphs.join('\n');
  }
  return result.join(' ');
}

export default function LoremGenerator() {
  const [type, setType] = useState<'paragraphs' | 'sentences' | 'words'>('paragraphs');
  const [count, setCount] = useState(3);
  const [output, setOutput] = useState('');

  return (
    <div className="max-w-2xl space-y-4">
      <div className="flex items-center gap-4 flex-wrap">
        <select value={type} onChange={(e) => setType(e.target.value as typeof type)} className="px-3 py-2 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-sm">
          <option value="paragraphs">段落</option>
          <option value="sentences">句子</option>
          <option value="words">单词</option>
        </select>
        <input type="number" min={1} max={100} value={count} onChange={(e) => setCount(+e.target.value)} className="w-20 p-2 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-sm focus:ring-2 focus:ring-blue-500 outline-none" />
        <button onClick={() => setOutput(generateLorem(type, count))} className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 transition">生成</button>
      </div>
      {output && (
        <textarea className="w-full h-64 p-4 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-sm resize-none outline-none" value={output} readOnly />
      )}
    </div>
  );
}
