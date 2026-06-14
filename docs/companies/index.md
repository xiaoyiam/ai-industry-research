---
title: 公司研究总览
status: drafting
created: 2026-06-11
updated: 2026-06-11
phase: company
tags: [overview]
---

# 微观 · 公司研究总览

> ⏳ 待 Phase 3 启动。Phase 1-2 进行中也可同步开始建公司档案。

## 优先建档的「轴心公司」

轴心公司指那些**财报披露能反推整个产业链景气**的公司，应该最早建档：

| 公司 | 产业链位置 | 反映什么景气 |
|---|---|---|
| NVIDIA (NVDA) | 上游 / GPU 设计 | 整体 AI 算力需求 |
| TSMC (TSM) | 上游 / 晶圆代工 | 先进制程产能利用 |
| SK Hynix | 上游 / HBM | HBM 供需平衡 |
| Microsoft (MSFT) | 中游 / 云 + 应用 | AI 货币化进度 |
| Meta (META) | 自用算力 + 开源模型 | 自研 Capex 节奏 |
| CoreWeave (CRWV) | 中游 / AI 专用云 | 二线算力需求景气 |

## 建档方式

每家公司在 `docs/companies/<ticker>/` 下建子目录，遵循 [研究模板](/meta/templates#模板-b：公司深度研究) 的结构：

```
companies/NVDA/
├── index.md           # 总览
├── business.md        # 业务拆解
├── financials.md      # 财务质量
├── moat.md            # 护城河
├── valuation.md       # 估值
├── catalysts.md       # 关键变量与拐点
└── notes/             # 季报点评、新闻片段
```

## 公司清单（按产业链位置）

待 Phase 2 完成后整理。下游 startup（OpenAI、Anthropic、xAI、Cursor 等）虽然未上市，但作为估值参考也应纳入。

## 已建档公司

| 公司 | 产业链位置 | 当前研究焦点 |
|---|---|---|
| [NVIDIA (NVDA)](./nvda/) | 上游 / GPU 与 AI 加速器 | 标准 6 文件档案（业务/财务/护城河/估值/拐点）|
| [Anthropic](./anthropic/) | 中游 / 闭源前沿模型 | [集中度风险](./anthropic/concentration-risk)（Phase 1 反证探索）|
