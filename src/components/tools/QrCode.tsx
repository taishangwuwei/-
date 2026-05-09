'use client';

import { useState, useEffect, useRef } from 'react';
import QRCode from 'qrcode';

export default function QrCode() {
  const [text, setText] = useState('');
  const [dataUrl, setDataUrl] = useState('');
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const generate = async () => {
    if (!text.trim()) return;
    try {
      const url = await QRCode.toDataURL(text, { width: 300, margin: 2 });
      setDataUrl(url);
    } catch { }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
      <div>
        <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">输入内容</label>
        <textarea className="w-full h-32 p-4 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-sm resize-none focus:ring-2 focus:ring-blue-500 outline-none" value={text} onChange={(e) => setText(e.target.value)} placeholder="输入文本或网址" />
        <button onClick={generate} className="mt-3 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 transition">生成二维码</button>
      </div>
      <div className="flex flex-col items-center">
        <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">二维码</label>
        {dataUrl ? (
          <div className="p-4 bg-white rounded-lg border border-zinc-200 dark:border-zinc-700">
            <img src={dataUrl} alt="QR Code" className="w-64 h-64" />
          </div>
        ) : (
          <div className="w-64 h-64 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 flex items-center justify-center text-zinc-400 text-sm">输入内容后点击生成</div>
        )}
      </div>
      <canvas ref={canvasRef} className="hidden" />
    </div>
  );
}
