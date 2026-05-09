'use client';

import { useState } from 'react';
import bcrypt from 'bcryptjs';

export default function BcryptTool() {
  const [input, setInput] = useState('');
  const [rounds, setRounds] = useState(10);
  const [hash, setHash] = useState('');
  const [loading, setLoading] = useState(false);

  const [verifyInput, setVerifyInput] = useState('');
  const [verifyHash, setVerifyHash] = useState('');
  const [verifyResult, setVerifyResult] = useState('');

  const generate = async () => {
    if (!input) return;
    setLoading(true);
    const result = await bcrypt.hash(input, rounds);
    setHash(result);
    setLoading(false);
  };

  const verify = async () => {
    if (!verifyInput || !verifyHash) { setVerifyResult('请填写完整'); return; }
    const ok = await bcrypt.compare(verifyInput, verifyHash);
    setVerifyResult(ok ? '✅ 匹配成功' : '❌ 不匹配');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="space-y-4">
        <h3 className="text-sm font-medium text-zinc-700 dark:text-zinc-300">生成哈希</h3>
        <input className="w-full p-3 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-sm focus:ring-2 focus:ring-blue-500 outline-none" value={input} onChange={(e) => setInput(e.target.value)} placeholder="输入密码" />
        <div className="flex items-center gap-2">
          <label className="text-sm text-zinc-500">轮数:</label>
          <input type="number" min={4} max={14} value={rounds} onChange={(e) => setRounds(+e.target.value)} className="w-16 p-1 rounded border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-sm" />
        </div>
        <button onClick={generate} disabled={loading} className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 transition disabled:opacity-50">{loading ? '生成中...' : '生成 Bcrypt 哈希'}</button>
        {hash && <div className="p-3 rounded-lg bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 font-mono text-xs break-all text-zinc-600 dark:text-zinc-400">{hash}</div>}
      </div>
      <div className="space-y-4">
        <h3 className="text-sm font-medium text-zinc-700 dark:text-zinc-300">验证哈希</h3>
        <input className="w-full p-3 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-sm focus:ring-2 focus:ring-blue-500 outline-none" value={verifyInput} onChange={(e) => setVerifyInput(e.target.value)} placeholder="输入原始密码" />
        <textarea className="w-full h-24 p-3 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-sm resize-none focus:ring-2 focus:ring-blue-500 outline-none" value={verifyHash} onChange={(e) => setVerifyHash(e.target.value)} placeholder="粘贴 Bcrypt 哈希" />
        <button onClick={verify} className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 transition">验证</button>
        {verifyResult && <div className={`text-sm ${verifyResult.startsWith('✅') ? 'text-green-600' : 'text-red-500'}`}>{verifyResult}</div>}
      </div>
    </div>
  );
}
