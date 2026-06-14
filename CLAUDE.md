# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with this project.

## 项目定位

AI 产业投资研究站点。**不是一次性报告，而是长期演进的知识体系 + 季度跟踪机制**，服务于"主题轮动 + 阶段配置"风格的投资决策。

底层框架：宏观 → 中观 → 微观三层结构（详见 `docs/plan.md`）。

## 运行命令

```bash
npm install
npm run dev       # 启动 VitePress 开发服务器（http://localhost:5173/）
npm run build     # 生产构建
npm run preview   # 本地预览生产构建
```

## 内容写作约定

每篇研究笔记必须有 frontmatter：

```yaml
---
title: 标题
status: drafting | researching | concluded | revisiting
created: YYYY-MM-DD
updated: YYYY-MM-DD
phase: macro | industry-chain | company | portfolio | tracking
tags: [tag1, tag2]
---
```

`status` 含义：
- `drafting`：刚搭骨架，还没填内容
- `researching`：正在采数据/读资料
- `concluded`：形成了观点
- `revisiting`：观点正在被新事实挑战，待修正

## 重要原则

1. **观点版本化**：得出过的判断必须保留时间戳。重大修正不要直接覆盖，新开 `*.v2.md`，老版本保留以便回溯认知演进。
2. **数据可追溯**：每个数字必须能查到出处（公司财报第几页 / 数据库 URL / 报告标题 + 日期）。
3. **反对观点要主动找**：每篇研究底部要有「反方观点」一节。
4. **不要凭训练数据写结论**：本项目研究的是 2026 年的实时市场，训练数据滞后于现实。涉及具体数字、季度数据、股价、公司动态时，要么留 `[待核实]` 标记，要么用 WebFetch 拿真实数据。

## 内容增删指引

- **新增宏观主题**：在 `docs/macro/` 下新建 `.md`，同步更新 `docs/.vitepress/config.mts` 的 sidebar
- **新增产业链环节**：在 `docs/industry-chain/<upstream|midstream|downstream>/` 下新建文件
- **新增公司研究**：在 `docs/companies/<ticker>/` 下建子目录，遵循 `docs/meta/templates.md` 的模板
- **季度更新**：在 `docs/tracking/YYYY-QN/` 下新建一组文件，复盘上季度判断

## 当前阶段

**Phase 1（宏观打底）**，切入点：`docs/macro/revenue-capex-gap.md`（AI 收入 vs Capex 剪刀差）。

详见 `docs/plan.md`。
