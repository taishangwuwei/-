'use client';

import { useState } from 'react';

export default function Timestamp() {
  const now = Math.floor(Date.now() / 1000);
  const [ts, setTs] = useState(String(now));
  const [dt, setDt] = useState(new Date().toISOString().slice(0, 19).replace('T', ' '));
  const [result, setResult] = useState('');

  const tsToDate = () => {
    const n = Number(ts);
    if (isNaN(n)) { setResult('请输入有效的时间戳'); return; }
    const d = new Date(n < 1e12 ? n * 1000 : n);
    setResult(d.toLocaleString('zh-CN', { timeZone: 'Asia/Shanghai' }));
    setDt(d.toISOString().slice(0, 19).replace('T', ' '));
  };

  const dateToTs = () => {
    const d = new Date(dt);
    if (isNaN(d.getTime())) { setResult('请输入有效的日期'); return; }
    const s = Math.floor(d.getTime() / 1000);
    setResult(`Unix 时间戳（秒）: ${s}\nUnix 时间戳（毫秒）: ${d.getTime()}`);
    setTs(String(s));
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">Unix 时间戳</label>
          <input className="w-full p-3 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 font-mono text-sm focus:ring-2 focus:ring-blue-500 outline-none" value={ts} onChange={(e) => setTs(e.target.value)} placeholder="1700000000" />
          <button onClick={tsToDate} className="mt-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 transition">转为日期</button>
        </div>
        <div>
          <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">日期时间</label>
          <input className="w-full p-3 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 font-mono text-sm focus:ring-2 focus:ring-blue-500 outline-none" value={dt} onChange={(e) => setDt(e.target.value)} placeholder="2025-01-01 12:00:00" />
          <button onClick={dateToTs} className="mt-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 transition">转为时间戳</button>
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">结果</label>
        <pre className="w-full h-64 p-4 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 font-mono text-sm whitespace-pre-wrap">{result || '结果将显示在这里'}</pre>
      </div>
    </div>
  );
}
