import Link from 'next/link';
import { Tool } from '@/lib/tools';

export default function ToolCard({ tool }: { tool: Tool }) {
  return (
    <Link
      href={`/tool/${tool.slug}`}
      className="group block p-5 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:border-blue-300 dark:hover:border-blue-700 hover:shadow-md transition-all"
    >
      <div className="flex items-start gap-3">
        <span className="flex items-center justify-center w-10 h-10 rounded-lg bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400 text-sm font-mono shrink-0 group-hover:bg-blue-100 dark:group-hover:bg-blue-900 transition">
          {tool.icon}
        </span>
        <div className="min-w-0">
          <h3 className="font-medium text-zinc-900 dark:text-zinc-100 truncate">{tool.name}</h3>
          <p className="text-sm text-zinc-500 mt-1 line-clamp-2">{tool.description}</p>
        </div>
      </div>
    </Link>
  );
}
