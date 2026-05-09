'use client';

import { useState } from 'react';

export default function PasswordGenerator() {
  const [length, setLength] = useState(16);
  const [options, setOptions] = useState({ upper: true, lower: true, number: true, symbol: true });
  const [password, setPassword] = useState('');

  const generate = () => {
    const u = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const l = 'abcdefghijklmnopqrstuvwxyz';
    const n = '0123456789';
    const s = '!@#$%^&*()_+-=[]{}|;:,.<>?';
    let chars = '';
    if (options.upper) chars += u;
    if (options.lower) chars += l;
    if (options.number) chars += n;
    if (options.symbol) chars += s;
    if (!chars) return;
    let pwd = '';
    const arr = new Uint32Array(length);
    crypto.getRandomValues(arr);
    for (let i = 0; i < length; i++) pwd += chars[arr[i] % chars.length];
    setPassword(pwd);
  };

  return (
    <div className="max-w-2xl space-y-6">
      <div className="flex items-center gap-4">
        <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300 w-20">密码长度</label>
        <input type="range" min={4} max={64} value={length} onChange={(e) => setLength(+e.target.value)} className="flex-1" />
        <span className="text-sm font-mono text-zinc-600 dark:text-zinc-400 w-8">{length}</span>
      </div>
      <div className="flex flex-wrap gap-4">
        {[
          { key: 'upper', label: '大写字母' },
          { key: 'lower', label: '小写字母' },
          { key: 'number', label: '数字' },
          { key: 'symbol', label: '特殊符号' },
        ].map(({ key, label }) => (
          <label key={key} className="flex items-center gap-2 text-sm text-zinc-700 dark:text-zinc-300 cursor-pointer">
            <input type="checkbox" checked={options[key as keyof typeof options]} onChange={() => setOptions((o) => ({ ...o, [key]: !o[key as keyof typeof options] }))} className="rounded" />
            {label}
          </label>
        ))}
      </div>
      <button onClick={generate} className="px-6 py-3 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition">生成密码</button>
      {password && (
        <div className="p-4 rounded-lg bg-green-50 dark:bg-green-950 border border-green-200 dark:border-green-800">
          <div className="font-mono text-lg break-all text-green-800 dark:text-green-200">{password}</div>
        </div>
      )}
    </div>
  );
}
