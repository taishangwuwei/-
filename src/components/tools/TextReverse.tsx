'use client';

import { useState } from 'react';

export default function TextReverse() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');

  const reverseChar = () => setOutput(input.split('').reverse().join(''));
  const reverseWord = () => setOutput(input.split(' ').reverse().join(' '));
  const reverseLine = () => setOutput(input.split('\n').reverse().join('\n'));
  const reverseWordInLine = () => setOutput(input.split('\n').map((l) => l.split(' ').reverse().join(' ')).join('\n'));

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      <div>
        <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">输入文本</label>
        <textarea className="w-full h-64 p-4 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-sm resize-none font-mono focus:ring-2 focus:ring-blue-500 outline-none" value={input} onChange={(e) => setInput(e.target.value)} placeholder="输入要反转的文本" />
        <div className="flex flex-wrap gap-2 mt-3">
          <button onClick={reverseChar} className="px-3 py-1.5 bg-blue-600 text-white rounded-lg text-xs hover:bg-blue-700 transition">逐字反转</button>
          <button onClick={reverseWord} className="px-3 py-1.5 bg-blue-600 text-white rounded-lg text-xs hover:bg-blue-700 transition">逐词反转</button>
          <button onClick={reverseLine} className="px-3 py-1.5 bg-blue-600 text-white rounded-lg text-xs hover:bg-blue-700 transition">逐行反转</button>
          <button onClick={reverseWordInLine} className="px-3 py-1.5 bg-blue-600 text-white rounded-lg text-xs hover:bg-blue-700 transition">行内逐词反转</button>
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">结果</label>
        <textarea className="w-full h-64 p-4 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-sm resize-none font-mono outline-none" value={output} readOnly placeholder="反转结果" />
      </div>
    </div>
  );
}
