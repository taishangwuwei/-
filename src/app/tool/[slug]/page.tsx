import { notFound } from "next/navigation";
import { tools } from "@/lib/tools";
import ToolLayout from "@/components/ToolLayout";
import JsonFormatter from "@/components/tools/JsonFormatter";
import Base64Tool from "@/components/tools/Base64Tool";
import UrlEncode from "@/components/tools/UrlEncode";
import Timestamp from "@/components/tools/Timestamp";
import Md5Tool from "@/components/tools/Md5Tool";
import Sha256Tool from "@/components/tools/Sha256Tool";
import QrCode from "@/components/tools/QrCode";
import PasswordGenerator from "@/components/tools/PasswordGenerator";
import TextDedup from "@/components/tools/TextDedup";
import TextCount from "@/components/tools/TextCount";
import TextSort from "@/components/tools/TextSort";
import RegexTester from "@/components/tools/RegexTester";
import ColorConvert from "@/components/tools/ColorConvert";
import UuidGenerator from "@/components/tools/UuidGenerator";
import LoremGenerator from "@/components/tools/LoremGenerator";
import BcryptTool from "@/components/tools/BcryptTool";
import UnicodeTool from "@/components/tools/UnicodeTool";
import TextReverse from "@/components/tools/TextReverse";
import MarkdownTool from "@/components/tools/MarkdownTool";
import SqlFormatter from "@/components/tools/SqlFormatter";
import IdPhoto from "@/components/tools/IdPhoto";

const toolComponents: Record<string, React.ComponentType> = {
  "json-formatter": JsonFormatter,
  base64: Base64Tool,
  "url-encode": UrlEncode,
  timestamp: Timestamp,
  md5: Md5Tool,
  sha256: Sha256Tool,
  "qr-code": QrCode,
  password: PasswordGenerator,
  "text-dedup": TextDedup,
  "text-count": TextCount,
  "text-sort": TextSort,
  "regex-tester": RegexTester,
  "color-convert": ColorConvert,
  uuid: UuidGenerator,
  lorem: LoremGenerator,
  bcrypt: BcryptTool,
  unicode: UnicodeTool,
  "text-reverse": TextReverse,
  markdown: MarkdownTool,
  "sql-formatter": SqlFormatter,
  "id-photo": IdPhoto,
};

export function generateStaticParams() {
  return tools.map((t) => ({ slug: t.slug }));
}

export default async function ToolPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const tool = tools.find((t) => t.slug === slug);

  if (!tool) notFound();

  const ToolComponent = toolComponents[slug];

  if (!ToolComponent) {
    return (
      <ToolLayout tool={tool}>
        <div className="text-center py-20 text-zinc-500">
          <p className="text-4xl mb-4">🚧</p>
          <p className="text-lg">该工具正在开发中，敬请期待...</p>
        </div>
      </ToolLayout>
    );
  }

  return (
    <ToolLayout tool={tool}>
      <ToolComponent />
    </ToolLayout>
  );
}
