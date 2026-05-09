'use client';

import { useState } from 'react';

export default function JsonFormatter() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [error, setError] = useState('');

  const format = () => {
    try {
      setOutput(JSON.stringify(JSON.parse(input), null, 2));
      setError('');
    } catch (e) {
      setError('JSON 格式错误，请检查');
    }
  };

  const compress = () => {
    try {
      setOutput(JSON.stringify(JSON.parse(input)));
      setError('');
    } catch (e) {
      setError('JSON 格式错误，请检查');
    }
  };

  const validate = () => {
    try {
      JSON.parse(input);
      setError('✅ JSON 格式正确');
    } catch (e) {
      setError('❌ JSON 格式错误');
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      <div>
        <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">输入</label>
        <textarea
          className="w-full h-80 p-4 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 font-mono text-sm resize-none focus:ring-2 focus:ring-blue-500 outline-none"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder='{"key": "value"}'
        />
        <div className="flex gap-2 mt-3">
          <button onClick={format} className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 transition">格式化</button>
          <button onClick={compress} className="px-4 py-2 bg-zinc-600 text-white rounded-lg text-sm hover:bg-zinc-700 transition">压缩</button>
          <button onClick={validate} className="px-4 py-2 bg-zinc-200 dark:bg-zinc-700 text-zinc-700 dark:text-zinc-300 rounded-lg text-sm hover:bg-zinc-300 dark:hover:bg-zinc-600 transition">验证</button>
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">输出</label>
        <textarea
          className="w-full h-80 p-4 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 font-mono text-sm resize-none outline-none"
          value={output}
          readOnly
          placeholder="格式化结果将显示在这里"
        />
        {error && <div className={`mt-2 text-sm ${error.startsWith('✅') ? 'text-green-600' : 'text-red-500'}`}>{error}</div>}
      </div>
    </div>
  );
}
