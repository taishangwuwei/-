'use client';

import { useState } from 'react';

function hexToRgb(hex: string) {
  const r = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return r ? { r: parseInt(r[1], 16), g: parseInt(r[2], 16), b: parseInt(r[3], 16) } : null;
}

function rgbToHex(r: number, g: number, b: number) {
  return '#' + [r, g, b].map((x) => x.toString(16).padStart(2, '0')).join('');
}

function rgbToHsl(r: number, g: number, b: number) {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  let h = 0, s = 0, l = (max + min) / 2;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break;
      case g: h = ((b - r) / d + 2) / 6; break;
      case b: h = ((r - g) / d + 4) / 6; break;
    }
  }
  return { h: Math.round(h * 360), s: Math.round(s * 100), l: Math.round(l * 100) };
}

export default function ColorConvert() {
  const [hex, setHex] = useState('#3B82F6');
  const [rgb, setRgb] = useState({ r: 59, g: 130, b: 246 });
  const [hsl, setHsl] = useState({ h: 217, s: 91, l: 60 });

  const updateFromHex = (h: string) => {
    setHex(h);
    const c = hexToRgb(h);
    if (c) { setRgb(c); setHsl(rgbToHsl(c.r, c.g, c.b)); }
  };

  const updateFromRgb = (field: 'r' | 'g' | 'b', val: number) => {
    const v = Math.min(255, Math.max(0, val || 0));
    const newRgb = { ...rgb, [field]: v };
    setRgb(newRgb);
    setHex(rgbToHex(newRgb.r, newRgb.g, newRgb.b));
    setHsl(rgbToHsl(newRgb.r, newRgb.g, newRgb.b));
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">HEX</label>
          <input className="w-full p-3 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 font-mono text-sm focus:ring-2 focus:ring-blue-500 outline-none" value={hex} onChange={(e) => updateFromHex(e.target.value)} />
        </div>
        <div>
          <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">RGB</label>
          <div className="flex gap-2">
            {(['r', 'g', 'b'] as const).map((ch) => (
              <div key={ch} className="flex-1">
                <div className="text-xs text-zinc-500 mb-1">{ch.toUpperCase()}</div>
                <input type="number" min={0} max={255} className="w-full p-2 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 font-mono text-sm focus:ring-2 focus:ring-blue-500 outline-none" value={rgb[ch]} onChange={(e) => updateFromRgb(ch, +e.target.value)} />
              </div>
            ))}
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">HSL</label>
          <div className="flex gap-2">
            <div className="flex-1"><div className="text-xs text-zinc-500 mb-1">H</div><input className="w-full p-2 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 font-mono text-sm" value={hsl.h} readOnly /></div>
            <div className="flex-1"><div className="text-xs text-zinc-500 mb-1">S%</div><input className="w-full p-2 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 font-mono text-sm" value={hsl.s} readOnly /></div>
            <div className="flex-1"><div className="text-xs text-zinc-500 mb-1">L%</div><input className="w-full p-2 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 font-mono text-sm" value={hsl.l} readOnly /></div>
          </div>
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">颜色预览</label>
        <div className="w-full h-48 rounded-lg border border-zinc-200 dark:border-zinc-700" style={{ backgroundColor: hex }} />
      </div>
    </div>
  );
}
