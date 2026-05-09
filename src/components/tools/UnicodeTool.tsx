'use client';

import { useState } from 'react';

export default function UnicodeTool() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');

  const encode = () => {
    let result = '';
    for (let i = 0; i < input.length; i++) {
      result += '\\u' + input.charCodeAt(i).toString(16).padStart(4, '0');
    }
    setOutput(result);
  };

  const decode = () => {
    try {
      setOutput(input.replace(/\\u([\dA-Fa-f]{4})/g, (_, hex) => String.fromCharCode(parseInt(hex, 16))));
    } catch {
      setOutput('解码失败');
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      <div>
        <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">输入</label>
        <textarea className="w-full h-64 p-4 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 font-mono text-sm resize-none focus:ring-2 focus:ring-blue-500 outline-none" value={input} onChange={(e) => setInput(e.target.value)} placeholder="输入文本或 \\uXXXX 格式" />
        <div className="flex gap-2 mt-3">
          <button onClick={encode} className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 transition">转为 Unicode</button>
          <button onClick={decode} className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 transition">Unicode 转文字</button>
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">结果</label>
        <textarea className="w-full h-64 p-4 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 font-mono text-sm resize-none outline-none" value={output} readOnly placeholder="结果将显示在这里" />
      </div>
    </div>
  );
}
