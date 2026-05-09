import { ComponentType } from 'react';

// 工具分类
export const categories = [
  { id: 'encoding', name: '编码转换', icon: '🔄' },
  { id: 'text', name: '文本处理', icon: '📝' },
  { id: 'format', name: '格式化', icon: '✨' },
  { id: 'generator', name: '生成工具', icon: '⚡' },
  { id: 'convert', name: '单位换算', icon: '📐' },
  { id: 'color', name: '颜色工具', icon: '🎨' },
  { id: 'office', name: '办公必备', icon: '💼' },
] as const;

// 工具定义
export interface Tool {
  slug: string;
  name: string;
  description: string;
  category: (typeof categories)[number]['id'];
  icon: string;
  component: ComponentType | null; // 动态加载，先用 null
}

export const tools: Tool[] = [
  {
    slug: 'json-formatter',
    name: 'JSON 格式化',
    description: '格式化、压缩、验证 JSON 数据',
    category: 'format',
    icon: '{}',
    component: null,
  },
  {
    slug: 'base64',
    name: 'Base64 编解码',
    description: 'Base64 编码与解码工具',
    category: 'encoding',
    icon: '64',
    component: null,
  },
  {
    slug: 'url-encode',
    name: 'URL 编解码',
    description: 'URL 编码与解码转换',
    category: 'encoding',
    icon: '//',
    component: null,
  },
  {
    slug: 'timestamp',
    name: '时间戳转换',
    description: 'Unix 时间戳与日期互转',
    category: 'convert',
    icon: '⏰',
    component: null,
  },
  {
    slug: 'md5',
    name: 'MD5 生成',
    description: '在线 MD5 哈希值计算',
    category: 'encoding',
    icon: '#',
    component: null,
  },
  {
    slug: 'sha256',
    name: 'SHA256 生成',
    description: 'SHA256 哈希值在线计算',
    category: 'encoding',
    icon: '#',
    component: null,
  },
  {
    slug: 'qr-code',
    name: '二维码生成',
    description: '在线生成二维码图片',
    category: 'generator',
    icon: '▣',
    component: null,
  },
  {
    slug: 'password',
    name: '随机密码生成',
    description: '生成高强度随机密码',
    category: 'generator',
    icon: '🔑',
    component: null,
  },
  {
    slug: 'text-dedup',
    name: '文本去重',
    description: '去除文本中的重复行',
    category: 'text',
    icon: '≡',
    component: null,
  },
  {
    slug: 'text-count',
    name: '字数统计',
    description: '统计文本字数、行数、字符数',
    category: 'text',
    icon: '123',
    component: null,
  },
  {
    slug: 'text-sort',
    name: '文本排序',
    description: '按行对文本进行排序',
    category: 'text',
    icon: '↓↑',
    component: null,
  },
  {
    slug: 'regex-tester',
    name: '正则表达式测试',
    description: '在线正则表达式测试工具',
    category: 'text',
    icon: '.*',
    component: null,
  },
  {
    slug: 'color-convert',
    name: '颜色转换',
    description: 'HEX/RGB/HSL 颜色格式互转',
    category: 'color',
    icon: '🖌',
    component: null,
  },
  {
    slug: 'uuid',
    name: 'UUID 生成器',
    description: '在线生成唯一标识 UUID',
    category: 'generator',
    icon: 'UID',
    component: null,
  },
  {
    slug: 'lorem',
    name: 'Lorem Ipsum 生成',
    description: '生成占位填充文本',
    category: 'generator',
    icon: 'Li',
    component: null,
  },
  {
    slug: 'bcrypt',
    name: 'Bcrypt 加密',
    description: 'Bcrypt 密码哈希生成与验证',
    category: 'encoding',
    icon: '*',
    component: null,
  },
  {
    slug: 'unicode',
    name: 'Unicode 转换',
    description: '字符与 Unicode 编码互转',
    category: 'encoding',
    icon: 'U+',
    component: null,
  },
  {
    slug: 'text-reverse',
    name: '文本反转',
    description: '反转文本/逐行反转',
    category: 'text',
    icon: '↔',
    component: null,
  },
  {
    slug: 'markdown',
    name: 'Markdown 预览',
    description: '在线 Markdown 编辑与实时预览',
    category: 'format',
    icon: 'MD',
    component: null,
  },
  {
    slug: 'sql-formatter',
    name: 'SQL 格式化',
    description: 'SQL 语句格式化美化',
    category: 'format',
    icon: 'SQ',
    component: null,
  },
  {
    slug: 'id-photo',
    name: '证件照制作',
    description: '在线裁剪证件照，支持一寸/二寸等常用尺寸，更换背景色',
    category: 'office',
    icon: '📷',
    component: null,
  },
];
