'use client';

import Link from 'next/link';
import { Tool } from '@/lib/tools';

export default function ToolLayout({
  tool,
  children,
}: {
  tool: Tool;
  children: React.ReactNode;
}) {
  return (
    <div className="flex-1 flex flex-col">
      {/* 工具标题栏 */}
      <div className="border-b border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300 transition"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </Link>
            <span className="w-10 h-10 rounded-lg bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400 flex items-center justify-center font-mono text-sm">
              {tool.icon}
            </span>
            <div>
              <h1 className="text-xl font-bold text-zinc-900 dark:text-zinc-100">{tool.name}</h1>
              <p className="text-sm text-zinc-500">{tool.description}</p>
            </div>
          </div>
        </div>
      </div>

      {/* 工具内容 */}
      <div className="flex-1 bg-zinc-50 dark:bg-black">
        <div className="max-w-6xl mx-auto px-4 py-6">{children}</div>
      </div>
    </div>
  );
}
