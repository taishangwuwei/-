'use client';

import { useState } from 'react';
import { marked } from 'marked';

export default function MarkdownTool() {
  const [input, setInput] = useState('# Hello Markdown\n\n这是一个 **Markdown** 预览工具。\n\n- 列表项 1\n- 列表项 2\n\n```js\nconsole.log("Hello World");\n```');
  const html = marked.parse(input, { async: false }) as string;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      <div>
        <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">Markdown 编辑</label>
        <textarea className="w-full h-[600px] p-4 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 font-mono text-sm resize-none focus:ring-2 focus:ring-blue-500 outline-none" value={input} onChange={(e) => setInput(e.target.value)} />
      </div>
      <div>
        <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">预览</label>
        <div
          className="w-full h-[600px] p-4 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 overflow-auto prose prose-sm dark:prose-invert max-w-none"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      </div>
    </div>
  );
}
