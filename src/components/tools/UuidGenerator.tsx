'use client';

import { useState } from 'react';

export default function UuidGenerator() {
  const [uuids, setUuids] = useState<string[]>([]);
  const [count, setCount] = useState(1);

  const generate = () => {
    const result: string[] = [];
    for (let i = 0; i < count; i++) {
      result.push(crypto.randomUUID());
    }
    setUuids(result);
  };

  return (
    <div className="space-y-4 max-w-2xl">
      <div className="flex items-center gap-4">
        <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">生成数量</label>
        <input type="number" min={1} max={100} value={count} onChange={(e) => setCount(+e.target.value)} className="w-20 p-2 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-sm focus:ring-2 focus:ring-blue-500 outline-none" />
        <button onClick={generate} className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 transition">生成 UUID</button>
      </div>
      {uuids.length > 0 && (
        <div className="space-y-2">
          {uuids.map((u, i) => (
            <div key={i} className="p-3 rounded-lg bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 font-mono text-sm text-zinc-700 dark:text-zinc-300 break-all">{u}</div>
          ))}
        </div>
      )}
    </div>
  );
}
