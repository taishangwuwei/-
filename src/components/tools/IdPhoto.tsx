'use client';

import { useState, useRef, useCallback, useEffect } from 'react';

declare global {
  interface Window { SelfieSegmentation: any; }
}

const SIZE_PRESETS = [
  { name: '一寸 (25x35mm)', w: 295, h: 413, ratio: 25/35 },
  { name: '二寸 (35x49mm)', w: 413, h: 579, ratio: 35/49 },
  { name: '小一寸 (22x32mm)', w: 260, h: 378, ratio: 22/32 },
  { name: '大一寸 (33x48mm)', w: 390, h: 567, ratio: 33/48 },
  { name: '小二寸 (35x45mm)', w: 413, h: 531, ratio: 35/45 },
  { name: '大二寸 (35x53mm)', w: 413, h: 626, ratio: 35/53 },
];

const BG_COLORS = [
  { name: '白色', color: '#FFFFFF' },
  { name: '红色', color: '#D9001B' },
  { name: '蓝色', color: '#438EDB' },
  { name: '浅蓝', color: '#67C1F0' },
  { name: '灰色', color: '#CCCCCC' },
];

const PAPER_W = 1795;
const PAPER_H = 1205;

const LAYOUT_PRESETS = [
  { id: '8x1inch', name: '8张 一寸', desc: '2×4 排版', cols: 2, rows: 4, pw: 295, ph: 413 },
  { id: '4x2inch', name: '4张 二寸', desc: '2×2 排版', cols: 2, rows: 2, pw: 413, ph: 579 },
  { id: '6x1inch_s', name: '6张 小一寸', desc: '3×2 排版', cols: 3, rows: 2, pw: 260, ph: 378 },
  { id: '2x1inch_l', name: '2张 大一寸', desc: '2×1 排版', cols: 2, rows: 1, pw: 390, ph: 567 },
  { id: '9x1inch', name: '9张 一寸(紧凑)', desc: '3×3 排版', cols: 3, rows: 3, pw: 295, ph: 413 },
  { id: '4x2inch2', name: '4张 小二寸', desc: '2×2 排版', cols: 2, rows: 2, pw: 413, ph: 531 },
];

export default function IdPhoto() {
  const [image, setImage] = useState<HTMLImageElement | null>(null);
  const [selectedSize, setSelectedSize] = useState(SIZE_PRESETS[0]);
  const [bgColor, setBgColor] = useState('#FFFFFF');
  const [customBgColor, setCustomBgColor] = useState('#FFFFFF');
  const [dragging, setDragging] = useState(false);
  const [resizing, setResizing] = useState('');
  const [cropX, setCropX] = useState(0);
  const [cropY, setCropY] = useState(0);
  const [cropW, setCropW] = useState(0);
  const [cropH, setCropH] = useState(0);
  const [resultUrl, setResultUrl] = useState('');
  const [showCustomColor, setShowCustomColor] = useState(false);
  const [scale, setScale] = useState(1);
  const [imgPos, setImgPos] = useState({ x: 0, y: 0 });
  const [layoutPreset, setLayoutPreset] = useState('8x1inch');
  const [layoutUrl, setLayoutUrl] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading-model' | 'segmenting' | 'ready' | 'fallback'>('idle');
  const [modelProgress, setModelProgress] = useState(0);

  const resultRef = useRef<HTMLCanvasElement>(null);
  const displayRef = useRef<HTMLCanvasElement>(null);
  const layoutCanvasRef = useRef<HTMLCanvasElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const startRef = useRef({ x: 0, y: 0, cx: 0, cy: 0, cw: 0, ch: 0 });
  const lastImgParams = useRef({ dx: 0, dy: 0, sw: 0, sh: 0 });
  const foregroundCanvas = useRef<HTMLCanvasElement | null>(null);
  const segRef = useRef<any>(null);

  const displayW = 480;
  const displayH = 480;

  // 初始化 MediaPipe
  const initSegmentation = useCallback(async () => {
    if (segRef.current) return segRef.current;
    setStatus('loading-model');
    setModelProgress(0);

    try {
      // 动态加载脚本
      await new Promise<void>((resolve, reject) => {
        if (window.SelfieSegmentation) { resolve(); return; }
        const script = document.createElement('script');
        script.src = '/mediapipe/selfie_segmentation.js';
        script.onload = () => {
          setModelProgress(30);
          resolve();
        };
        script.onerror = reject;
        document.head.appendChild(script);
      });

      await new Promise(r => setTimeout(r, 100)); // 让脚本完全初始化

      const seg = new window.SelfieSegmentation({
        locateFile: (file: string) => `/mediapipe/${file}`
      });

      seg.setOptions({
        modelSelection: 1, // 1=landscape model
        selfieMode: false,
      });

      // Wait for model to load (there's no direct event, so we send a tiny image)
      setModelProgress(60);

      segRef.current = seg;
      return seg;
    } catch (e) {
      console.error('MediaPipe init failed:', e);
      setStatus('fallback');
      return null;
    }
  }, []);

  // 执行人像抠图
  const runSegmentation = useCallback(async (img: HTMLImageElement) => {
    setStatus('segmenting');
    try {
      const seg = await initSegmentation();
      if (!seg) { setStatus('fallback'); return; }

      setModelProgress(80);

      // 创建离屏 canvas 来接收掩膜
      const offCanvas = document.createElement('canvas');
      offCanvas.width = img.width;
      offCanvas.height = img.height;
      const offCtx = offCanvas.getContext('2d')!;

      await new Promise<void>((resolve) => {
        seg.onResults((results: any) => {
          const W = offCanvas.width, H = offCanvas.height;

          // Step 1: 形态学膨胀 — 将掩膜向外扩展，避免头发末梢被裁掉
          const dilateCanvas = document.createElement('canvas');
          dilateCanvas.width = W; dilateCanvas.height = H;
          const dCtx = dilateCanvas.getContext('2d')!;
          const expandPx = Math.max(1, Math.round(Math.min(W, H) / 500));
          dCtx.drawImage(results.segmentationMask, 0, 0);
          dCtx.globalCompositeOperation = 'lighter';
          for (let dy = -expandPx; dy <= expandPx; dy++) {
            for (let dx = -expandPx; dx <= expandPx; dx++) {
              dCtx.drawImage(results.segmentationMask, dx, dy);
            }
          }
          dCtx.globalCompositeOperation = 'source-over';

          // Step 2: 高斯模糊 — 在膨胀后的掩膜边缘产生平滑 Alpha 渐变
          const blurRadius = Math.max(2, Math.min(10, Math.round(Math.min(W, H) / 150)));
          const blurredCanvas = document.createElement('canvas');
          blurredCanvas.width = W; blurredCanvas.height = H;
          const blurredCtx = blurredCanvas.getContext('2d')!;
          blurredCtx.filter = `blur(${blurRadius}px)`;
          blurredCtx.drawImage(dilateCanvas, 0, 0);
          blurredCtx.filter = 'none';

          // Step 3: 用平滑掩膜合成人物
          offCtx.save();
          offCtx.clearRect(0, 0, W, H);
          offCtx.drawImage(blurredCanvas, 0, 0);
          offCtx.globalCompositeOperation = 'source-in';
          offCtx.drawImage(results.image, 0, 0);
          offCtx.restore();
          resolve();
        });

        seg.send({ image: img });
      });

      foregroundCanvas.current = offCanvas;
      setStatus('ready');
      setModelProgress(100);
    } catch (e) {
      console.error('Segmentation failed:', e);
      setStatus('fallback');
    }
  }, [initSegmentation]);

  const loadImage = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new window.Image();
      img.onload = () => {
        imgRef.current = img;
        setImage(img);
        const ratio = selectedSize.ratio;
        let cw, ch;
        if (displayW / displayH > ratio) { ch = displayH * 0.8; cw = ch * ratio; }
        else { cw = displayW * 0.8; ch = cw / ratio; }
        setCropX((displayW - cw) / 2); setCropY((displayH - ch) / 2);
        setCropW(cw); setCropH(ch);
        setScale(1); setImgPos({ x: 0, y: 0 });
        setResultUrl(''); setLayoutUrl('');

        // 自动 AI 抠图
        runSegmentation(img);
      };
      img.src = e.target?.result as string;
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const f = e.dataTransfer.files[0];
    if (f?.type.startsWith('image/')) loadImage(f);
  };

  // 绘制编辑区
  const drawDisplay = useCallback(() => {
    const canvas = displayRef.current;
    const img = imgRef.current;
    if (!canvas || !img) return;
    const ctx = canvas.getContext('2d')!;
    canvas.width = displayW; canvas.height = displayH;
    ctx.fillStyle = '#1a1a2e'; ctx.fillRect(0, 0, displayW, displayH);

    const fitScale = Math.min(displayW / img.width, displayH / img.height) * scale;
    const sw = img.width * fitScale, sh = img.height * fitScale;
    const dx = (displayW - sw) / 2 + imgPos.x;
    const dy = (displayH - sh) / 2 + imgPos.y;
    lastImgParams.current = { dx, dy, sw, sh };

    ctx.drawImage(img, dx, dy, sw, sh);
    ctx.fillStyle = 'rgba(0,0,0,0.55)'; ctx.fillRect(0, 0, displayW, displayH);
    ctx.clearRect(cropX, cropY, cropW, cropH);
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 2;
    ctx.setLineDash([6, 3]); ctx.strokeRect(cropX, cropY, cropW, cropH); ctx.setLineDash([]);

    // 九宫格
    ctx.strokeStyle = 'rgba(255,255,255,0.3)'; ctx.lineWidth = 1;
    for (let i = 1; i < 3; i++) {
      ctx.beginPath(); ctx.moveTo(cropX + (cropW/3)*i, cropY); ctx.lineTo(cropX + (cropW/3)*i, cropY + cropH); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cropX, cropY + (cropH/3)*i); ctx.lineTo(cropX + cropW, cropY + (cropH/3)*i); ctx.stroke();
    }

    ['tl','tr','bl','br','tm','bm','ml','mr'].forEach(h => {
      const { x, y } = getHandlePos(h);
      ctx.fillStyle = '#3B82F6'; ctx.fillRect(x-5, y-5, 10, 10);
      ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.5; ctx.strokeRect(x-5, y-5, 10, 10);
    });

    // 状态提示
    if (status === 'segmenting') {
      ctx.fillStyle = 'rgba(0,0,0,0.7)'; ctx.fillRect(0, 0, displayW, 36);
      ctx.fillStyle = '#fff'; ctx.font = '14px sans-serif';
      ctx.fillText(`🤖 AI 智能抠图中... ${modelProgress}%`, 12, 24);
    } else if (status === 'loading-model') {
      ctx.fillStyle = 'rgba(0,0,0,0.7)'; ctx.fillRect(0, 0, displayW, 36);
      ctx.fillStyle = '#fff'; ctx.font = '14px sans-serif';
      ctx.fillText(`⏳ 加载 AI 模型中...`, 12, 24);
    } else if (status === 'fallback') {
      ctx.fillStyle = 'rgba(0,0,0,0.7)'; ctx.fillRect(0, 0, displayW, 80);
      ctx.fillStyle = '#f59e0b'; ctx.font = '13px sans-serif';
      ctx.fillText('⚠️ 请通过桌面 Chrome/Edge 访问以启用 AI 抠图', 12, 24);
      ctx.fillText('或使用下方「取样背景色」手动替换', 12, 48);
    } else if (status === 'ready') {
      ctx.fillStyle = 'rgba(0,0,0,0.6)'; ctx.fillRect(displayW - 130, 4, 126, 24);
      ctx.fillStyle = '#4ade80'; ctx.font = '12px sans-serif';
      ctx.fillText('✓ AI 抠图完成', displayW - 126, 20);
    }
  }, [image, cropX, cropY, cropW, cropH, scale, imgPos, status, modelProgress]);

  // 生成结果（AI 抠图后合成）
  const generateResult = useCallback(() => {
    const resultCanvas = resultRef.current;
    const img = imgRef.current;
    if (!resultCanvas || !img) return;
    const ctx = resultCanvas.getContext('2d')!;
    const ow = selectedSize.w, oh = selectedSize.h;
    resultCanvas.width = ow; resultCanvas.height = oh;

    const { dx, dy, sw, sh } = lastImgParams.current;
    const scaleX = img.width / sw, scaleY = img.height / sh;
    const sx = (cropX - dx) * scaleX;
    const sy = (cropY - dy) * scaleY;
    const sWidth = cropW * scaleX;
    const sHeight = cropH * scaleY;

    if (foregroundCanvas.current) {
      // AI 抠图模式：画底色 + 画人物
      ctx.fillStyle = bgColor;
      ctx.fillRect(0, 0, ow, oh);
      ctx.drawImage(foregroundCanvas.current, sx, sy, sWidth, sHeight, 0, 0, ow, oh);
    } else {
      // 无 AI：直接裁切
      ctx.fillStyle = bgColor;
      ctx.fillRect(0, 0, ow, oh);
      ctx.drawImage(img, sx, sy, sWidth, sHeight, 0, 0, ow, oh);
    }

    setResultUrl(resultCanvas.toDataURL('image/jpeg', 0.92));
  }, [cropX, cropY, cropW, cropH, bgColor, selectedSize]);

  useEffect(() => { if (image) { drawDisplay(); generateResult(); } }, [drawDisplay, generateResult, image]);

  const getHandlePos = (h: string) => {
    switch (h) {
      case 'tl': return { x: cropX, y: cropY };
      case 'tr': return { x: cropX + cropW, y: cropY };
      case 'bl': return { x: cropX, y: cropY + cropH };
      case 'br': return { x: cropX + cropW, y: cropY + cropH };
      case 'tm': return { x: cropX + cropW/2, y: cropY };
      case 'bm': return { x: cropX + cropW/2, y: cropY + cropH };
      case 'ml': return { x: cropX, y: cropY + cropH/2 };
      case 'mr': return { x: cropX + cropW, y: cropY + cropH/2 };
      default: return { x:0, y:0 };
    }
  };

  const getHandleUnder = (mx: number, my: number) => {
    for (const h of ['tl','tr','bl','br','tm','bm','ml','mr']) {
      const { x, y } = getHandlePos(h);
      if (mx >= x-8 && mx <= x+8 && my >= y-8 && my <= y+8) return h;
    }
    return '';
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const rect = displayRef.current!.getBoundingClientRect();
    const mx = e.clientX - rect.left, my = e.clientY - rect.top;
    const handle = getHandleUnder(mx, my);
    if (handle) { setResizing(handle); startRef.current = { x: mx, y: my, cx: cropX, cy: cropY, cw: cropW, ch: cropH }; }
    else if (mx >= cropX && mx <= cropX + cropW && my >= cropY && my <= cropY + cropH) {
      setDragging(true); startRef.current = { x: mx, y: my, cx: cropX, cy: cropY, cw: cropW, ch: cropH };
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const rect = displayRef.current!.getBoundingClientRect();
    const mx = e.clientX - rect.left, my = e.clientY - rect.top;
    const canvas = displayRef.current!;
    const h = getHandleUnder(mx, my);
    canvas.style.cursor = h
      ? (['tl','br'].includes(h)?'nwse-resize':['tr','bl'].includes(h)?'nesw-resize':['tm','bm'].includes(h)?'ns-resize':'ew-resize')
      : (mx >= cropX && mx <= cropX+cropW && my >= cropY && my <= cropY+cropH ? (dragging?'grabbing':'grab') : 'default');
    if (dragging) { setCropX(Math.max(0, Math.min(displayW-cropW, startRef.current.cx+(mx-startRef.current.x)))); setCropY(Math.max(0, Math.min(displayH-cropH, startRef.current.cy+(my-startRef.current.y)))); }
    if (resizing) {
      const r = selectedSize.ratio, sx = mx-startRef.current.x, sy = my-startRef.current.y;
      let nw=startRef.current.cw, nh=startRef.current.ch, nx=startRef.current.cx, ny=startRef.current.cy;
      const map: Record<string,()=>void> = {
        br:()=>{nw=Math.max(50,nw+sx);nh=nw/r;}, bl:()=>{nw=Math.max(50,nw-sx);nh=nw/r;nx=startRef.current.cx+sx;},
        tr:()=>{nh=Math.max(50,nh-sy);nw=nh*r;ny=startRef.current.cy+sy;}, tl:()=>{nw=Math.max(50,nw-sx);nh=nw/r;nx=startRef.current.cx+sx;ny=startRef.current.cy+(startRef.current.ch-nh);},
        tm:()=>{nh=Math.max(50,nh-sy);nw=nh*r;ny=startRef.current.cy+sy;}, bm:()=>{nh=Math.max(50,nh+sy);nw=nh*r;},
        ml:()=>{nw=Math.max(50,nw-sx);nh=nw/r;nx=startRef.current.cx+sx;}, mr:()=>{nw=Math.max(50,nw+sx);nh=nw/r;},
      };
      map[resizing]?.(); nw=Math.min(nw,displayW); nh=Math.min(nh,displayH);
      nx=Math.max(0,Math.min(displayW-nw,nx)); ny=Math.max(0,Math.min(displayH-nh,ny));
      setCropX(nx); setCropY(ny); setCropW(nw); setCropH(nh);
    }
  };

  const handleMouseUp = () => { setDragging(false); setResizing(''); };
  const handleWheel = (e: React.WheelEvent<HTMLCanvasElement>) => { e.preventDefault(); setScale(s => Math.max(0.3, Math.min(5, s + (e.deltaY > 0 ? -0.1 : 0.1)))); };

  const download = () => {
    if (!resultUrl) return;
    const a = document.createElement('a'); a.href = resultUrl; a.download = `证件照_${selectedSize.name.replace(/[()×x]/g,'_')}.jpg`; a.click();
  };

  const generateLayout = () => {
    const layout = layoutCanvasRef.current;
    const result = resultRef.current;
    if (!layout || !result) return;
    const lctx = layout.getContext('2d')!;
    const preset = LAYOUT_PRESETS.find(p => p.id === layoutPreset) || LAYOUT_PRESETS[0];
    layout.width = PAPER_W; layout.height = PAPER_H;
    lctx.fillStyle = '#FFFFFF'; lctx.fillRect(0, 0, PAPER_W, PAPER_H);
    const { cols, rows, pw, ph } = preset;
    const marginX = Math.max(10, (PAPER_W - cols * pw) / (cols + 1));
    const marginY = Math.max(10, (PAPER_H - rows * ph) / (rows + 1));
    for (let r = 0; r < rows; r++)
      for (let c = 0; c < cols; c++)
        lctx.drawImage(result, 0, 0, result.width, result.height, marginX + c*(pw+marginX), marginY + r*(ph+marginY), pw, ph);
    lctx.strokeStyle = '#ddd'; lctx.lineWidth = 0.5;
    for (let r = 0; r < rows; r++)
      for (let c = 0; c < cols; c++) {
        const x = marginX + c*(pw+marginX), y = marginY + r*(ph+marginY);
        lctx.setLineDash([4,4]); lctx.strokeRect(x, y, pw, ph); lctx.setLineDash([]);
      }
    setLayoutUrl(layout.toDataURL('image/jpeg', 0.92));
  };

  const downloadLayout = () => {
    if (!layoutUrl) return;
    const a = document.createElement('a'); a.href = layoutUrl;
    const p = LAYOUT_PRESETS.find(pp => pp.id === layoutPreset) || LAYOUT_PRESETS[0];
    a.download = `证件照排版_${p.name.replace(/[()×x\s]/g,'_')}_6寸.jpg`; a.click();
  };

  const changeSize = (size: typeof SIZE_PRESETS[0]) => {
    setSelectedSize(size);
    const ch = Math.min(displayH*0.85, cropW/size.ratio), cw = ch*size.ratio;
    setCropW(cw); setCropH(ch);
    setCropX(Math.max(0, Math.min(displayW-cw, cropX))); setCropY(Math.max(0, Math.min(displayH-ch, cropY)));
  };

  return (
    <div className="space-y-6">
      {!image ? (
        <div className="border-2 border-dashed border-zinc-300 dark:border-zinc-600 rounded-xl p-16 text-center cursor-pointer hover:border-blue-400 dark:hover:border-blue-500 transition bg-white dark:bg-zinc-900"
          onDrop={handleDrop} onDragOver={e => e.preventDefault()} onClick={() => fileRef.current?.click()}>
          <div className="text-5xl mb-4">📷</div>
          <p className="text-lg font-medium text-zinc-700 dark:text-zinc-300">点击或拖拽上传照片</p>
          <p className="text-sm text-zinc-400 mt-2">支持 JPG、PNG · AI 自动抠图换背景 · 所有处理在浏览器本地完成</p>
          <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={e => e.target.files?.[0] && loadImage(e.target.files[0])} />
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-3">
            <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
              裁剪编辑 <span className="text-zinc-400 font-normal">（拖拽移动 / 滚轮缩放 / 拖角调大小）</span>
            </label>
            <canvas ref={displayRef} width={displayW} height={displayH}
              className="w-full max-w-[480px] rounded-lg border border-zinc-200 dark:border-zinc-700 cursor-grab"
              onMouseDown={handleMouseDown} onMouseMove={handleMouseMove} onMouseUp={handleMouseUp} onMouseLeave={handleMouseUp} onWheel={handleWheel} />
            <div className="flex gap-2 flex-wrap items-center">
              <button onClick={() => { setImage(null); fileRef.current?.click(); }} className="px-4 py-2 text-xs border border-zinc-200 dark:border-zinc-700 rounded-lg hover:bg-zinc-50 dark:hover:bg-zinc-800 transition">换照片</button>
              <button onClick={() => setScale(s => Math.min(5, s+0.1))} className="px-3 py-2 text-xs border border-zinc-200 dark:border-zinc-700 rounded-lg hover:bg-zinc-50 dark:hover:bg-zinc-800 transition">放大 +</button>
              <button onClick={() => setScale(s => Math.max(0.3, s-0.1))} className="px-3 py-2 text-xs border border-zinc-200 dark:border-zinc-700 rounded-lg hover:bg-zinc-50 dark:hover:bg-zinc-800 transition">缩小 −</button>
              <span className="text-xs text-zinc-400">{Math.round(scale*100)}%</span>
              {status === 'fallback' && (
                <button onClick={() => runSegmentation(image)} className="px-3 py-2 text-xs bg-yellow-50 dark:bg-yellow-900 text-yellow-700 dark:text-yellow-300 border border-yellow-300 dark:border-yellow-700 rounded-lg hover:bg-yellow-100 dark:hover:bg-yellow-800 transition">重试 AI 抠图</button>
              )}
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">证件照尺寸</label>
              <div className="space-y-1.5 max-h-48 overflow-auto">
                {SIZE_PRESETS.map(s => (
                  <button key={s.name} onClick={() => changeSize(s)}
                    className={`w-full text-left px-3 py-2 rounded-lg text-sm transition ${selectedSize.name===s.name?'bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300 font-medium border border-blue-200 dark:border-blue-800':'hover:bg-zinc-50 dark:hover:bg-zinc-800 text-zinc-600 dark:text-zinc-400 border border-transparent'}`}>
                    {s.name}
                  </button>
                ))}
              </div>
            </div>

            {/* 背景色（AI 抠图后一键选色） */}
            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                背景颜色 {foregroundCanvas.current && <span className="text-green-500 text-xs ml-1">AI 已抠图 ✓</span>}
              </label>
              <div className="flex flex-wrap gap-2">
                {BG_COLORS.map(c => (
                  <button key={c.color} onClick={() => { setBgColor(c.color); setShowCustomColor(false); }}
                    className={`w-10 h-10 rounded-full border-2 transition ${bgColor===c.color&&!showCustomColor?'border-blue-500 ring-2 ring-blue-200':'border-zinc-300 dark:border-zinc-600'}`}
                    style={{backgroundColor:c.color}} title={c.name} />
                ))}
                <button onClick={() => setShowCustomColor(!showCustomColor)}
                  className={`w-10 h-10 rounded-full border-2 transition flex items-center justify-center text-xs ${showCustomColor?'border-blue-500':'border-zinc-300 dark:border-zinc-600'} bg-gradient-to-br from-red-400 via-green-400 to-blue-400`}>+</button>
              </div>
              {showCustomColor && (
                <div className="mt-2 flex gap-2 items-center">
                  <input type="color" value={customBgColor} onChange={e => { setCustomBgColor(e.target.value); setBgColor(e.target.value); }} className="w-10 h-10 rounded cursor-pointer border-0" />
                  <input type="text" value={customBgColor} onChange={e => { setCustomBgColor(e.target.value); setBgColor(e.target.value); }} className="flex-1 p-1.5 rounded border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 font-mono text-xs" />
                </div>
              )}
            </div>

            {/* 预览 */}
            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">效果预览</label>
              <div className="rounded-lg border border-zinc-200 dark:border-zinc-700 overflow-hidden bg-white flex items-center justify-center p-4 min-h-[120px]">
                <canvas ref={resultRef} className="max-w-full h-auto shadow-sm" />
              </div>
            </div>

            <button onClick={download} className="w-full py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition text-sm">
              下载单张证件照
            </button>

            {/* 排版冲印 */}
            <div className="rounded-lg border border-zinc-200 dark:border-zinc-700 p-4 space-y-3">
              <h3 className="text-sm font-medium text-zinc-700 dark:text-zinc-300">📐 排版冲印</h3>
              <p className="text-xs text-zinc-400">多张排版到 6 寸相纸上，直接拿去冲印</p>
              <div className="space-y-1.5">
                {LAYOUT_PRESETS.map(p => (
                  <button key={p.id} onClick={() => { setLayoutPreset(p.id); setLayoutUrl(''); }}
                    className={`w-full text-left px-3 py-2 rounded-lg text-xs transition ${layoutPreset===p.id?'bg-purple-50 dark:bg-purple-950 text-purple-700 dark:text-purple-300 font-medium border border-purple-200 dark:border-purple-800':'hover:bg-zinc-50 dark:hover:bg-zinc-800 text-zinc-600 dark:text-zinc-400 border border-transparent'}`}>
                    <span className="font-medium">{p.name}</span><span className="text-zinc-400 ml-2">{p.desc}</span>
                  </button>
                ))}
              </div>
              <button onClick={generateLayout} className="w-full py-2 bg-purple-600 text-white rounded-lg text-sm hover:bg-purple-700 transition">生成排版预览</button>
              {layoutUrl && <>
                <div className="rounded border border-zinc-200 dark:border-zinc-700 overflow-hidden bg-white p-2">
                  <canvas ref={layoutCanvasRef} className="w-full h-auto" />
                </div>
                <button onClick={downloadLayout} className="w-full py-2 bg-green-600 text-white rounded-lg text-sm hover:bg-green-700 transition">下载排版照片</button>
              </>}
            </div>

            <p className="text-xs text-zinc-400 leading-relaxed">
              上传照片后 AI 自动抠出人物，选背景色即实时合成。排版冲印可将多张照片排到 6 寸相纸上。所有处理在浏览器本地完成，不上传服务器。
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
