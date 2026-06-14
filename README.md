# AI 产业投资研究

一套长期演进的 AI 产业认知体系 + 季度跟踪机制，服务于「主题轮动 + 阶段配置」的投资风格。

> 这不是一份一次性报告，而是一个会持续更新的研究站点。

## 研究框架

按"宏观 → 中观 → 微观"三层结构展开：

- **宏观**：AI 在全球经济中的位置、资本周期、能源约束、地缘格局、估值水位
- **中观**：产业链上中下游的关键环节、玩家、市场份额、景气阶段
- **微观**：代表公司的业务、财务、护城河、估值与关键变量

详细规划见 [`docs/plan.md`](docs/plan.md)。

## 本地运行

```bash
npm install
npm run dev       # http://localhost:5173/
npm run build     # 产出 docs/.vitepress/dist
npm run preview   # 本地预览生产构建
```

## 部署

`npm run build` 之后将 `docs/.vitepress/dist` 部署到任意静态站点托管：

- Vercel / Netlify / Cloudflare Pages：连接仓库自动构建
- GitHub Pages：上传 `dist/` 内容
- 自建：用任意静态服务器服务 `dist/`

## 目录结构

```
docs/
├── index.md              # 首页
├── plan.md               # 总体研究规划
├── meta/                 # 方法论、模板、术语
├── macro/                # 宏观研究
├── industry-chain/       # 中观产业链
│   ├── upstream/         # 算力与基础设施
│   ├── midstream/        # 云与基础模型
│   └── downstream/       # 应用层
├── companies/            # 微观公司深度
├── portfolio/            # 主题轮动与组合
└── tracking/             # 季度更新
```

## 写作约定

- 每篇笔记开头放 frontmatter：`title / status / created / updated / phase / tags`
- 一手数据要标注来源和日期；二手转述要标注引用对象
- 观点版本化：重大修正时新开 `*.v2.md`，老版本保留
- 反对观点单独分节列出，强迫自己找反方
