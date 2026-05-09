import { tools, categories } from "@/lib/tools";
import ToolCard from "@/components/ToolCard";

export default function Home() {
  return (
    <div className="flex-1">
      {/* Hero */}
      <section className="bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-zinc-950 dark:via-zinc-950 dark:to-zinc-900 py-16 lg:py-24">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
            打工工具
          </h1>
          <p className="text-lg lg:text-xl text-zinc-500 mt-4 max-w-2xl mx-auto">
            专注打工人效率的在线工具集合，全部开源免费，无需登录即可使用
          </p>
          <div className="flex items-center justify-center gap-4 mt-8">
            <span className="text-sm text-zinc-400 bg-zinc-100 dark:bg-zinc-800 px-3 py-1 rounded-full">
              {tools.length}+ 个实用工具
            </span>
            <span className="text-sm text-zinc-400 bg-zinc-100 dark:bg-zinc-800 px-3 py-1 rounded-full">
              完全免费
            </span>
            <span className="text-sm text-zinc-400 bg-zinc-100 dark:bg-zinc-800 px-3 py-1 rounded-full">
              开源 MIT
            </span>
          </div>
        </div>
      </section>

      {/* 工具列表 */}
      <section className="max-w-6xl mx-auto px-4 py-12">
        {categories.map((cat) => {
          const catTools = tools.filter((t) => t.category === cat.id);
          if (catTools.length === 0) return null;
          return (
            <div key={cat.id} className="mb-12 last:mb-0">
              <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4 flex items-center gap-2">
                <span>{cat.icon}</span>
                {cat.name}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {catTools.map((tool) => (
                  <ToolCard key={tool.slug} tool={tool} />
                ))}
              </div>
            </div>
          );
        })}
      </section>
    </div>
  );
}
