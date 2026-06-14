---
title: NVDA 财务质量
status: researching
created: 2026-06-13
updated: 2026-06-13
phase: company
tags: [nvda, financials, depreciation, margins, fcf]
---

# NVDA 财务质量

## 1. 增长曲线

| 财年 | 总营收 | YoY | 数据中心营收 | YoY | 备注 |
|---|---|---|---|---|---|
| FY24（FY 截 2024-01）| ~$60B | — | — | — | Hopper 爬坡 |
| FY25（FY 截 2025-01）| ~$130B | +117% | ~$115B（10-K 披露）| — | ChatGPT-3 后的全面爆发 |
| FY26（FY 截 2026-01）| ~$200B+ 估 | — | $51.2B 单季（Q3）| — | Blackwell 替代 Hopper |
| **FY27 Q1**（截 2026-04）| **$81.6B 单季** | +85% | **$75.2B**（92% of 总）| +92% | Blackwell Ultra 全力出货 |
| **FY27 Q2 指引** | **$91B 单季（±2%）** | — | — | — | |

**年化感**：FY27 Q1 单季 $81.6B 折合年化 ~$326B；按 Q2 $91B 指引继续算，FY27 全年很可能落在 **~$360-380B** 区间。

来源：[CNBC](https://www.cnbc.com/2026/05/20/nvidia-nvda-earnings-report-q1-2027.html)、[TIKR](https://www.tikr.com/blog/nvidia-q1-2027-earnings-81-6b-revenue-and-three-straight-quarters-of-acceleration)。

## 2. 利润率：仍在历史高位

- **非 GAAP EPS Q1 FY27 = $1.87**（高于市场 $1.77 预期）
- **净利 Q1 FY27 = $58.3B**（+211% YoY）——净利率约 **71%**，制造业历史罕见
- **FCF Q1 FY27 = $49B**（上季 $35B）

来源：[Tech Monitor](https://www.techmonitor.ai/news/nvidia-q1-fy27-net-income-surges-211-to-58-3bn)。

### 毛利率压力点

Blackwell 爬坡期早期已观察到**毛利率轻微压缩**——每代架构换代时都有：
- 初期良率不稳定
- Rack-scale 系统（NVL72/NVL36x2）的成本结构与单卡不同
- HBM 涨价（HBM 市场 2025 $7.3B → 2026 $55B，**+651%**）压成本

但单季 $58.3B 净利说明**压缩程度可控**，市场看法是「Blackwell Ultra 毛利率会修复」。

## 3. 现金流与资本回报

- 单季 FCF $49B 几乎全部来自经营，**与 hyperscaler 的"高 Capex 烧钱模式"形成鲜明对比**
- Q1 FY27 授权 **$80B 新一轮回购**（在前一轮基础上加码）
- 季度股息从 $0.01 → **$0.25**（25 倍提升）

**含义**：NVDA 处于「钱花不完」的阶段，回购是对自家股票的强烈信号——但也意味着**它把未来增长隐含的「再投资机会」标价不高**。

## 4. 折旧争议（最重要的财务议题）

这一节连接到 [Capex 周期 §2.4](/macro/capex-cycle#2-4-折旧周期与会计争议)。

### NVDA 自身的折旧

不是问题——NVDA 是**卖**GPU，不是**买**GPU。它的资本支出主要在研发设备、办公园区、TSMC 预付款，相对营收占比很低。

### NVDA 客户的折旧——这才是真正的风险

NVDA 客户（hyperscaler）按 6 年折旧 NVDA 的 GPU。但**实际经济寿命可能只有 3 年**：

- **NVDA 每年发布新一代**（Blackwell → Blackwell Ultra → Rubin → Rubin Ultra → Feynman），每代效率 2-3x
- 旧代 GPU 在 SOTA 训练上**经济性快速恶化**
- 第三方估算：**2026-2028 hyperscaler 可能合计少计 $176B 折旧**

来源：[SiliconANGLE](https://siliconangle.com/2025/11/22/resetting-gpu-depreciation-ai-factories-bend-dont-break-useful-life-assumptions/)、[Deep Quarry](https://deepquarry.substack.com/p/depreciation-of-gpus-between-useful)。

### 这件事对 NVDA 的双重影响

| 维度 | 影响 |
|---|---|
| **直接**：完全正面 | 客户被迫每 3 年换代 = NVDA 持续大订单 |
| **间接**：潜在重大负面 | 一旦市场认知到「hyperscaler 真实利润远低于报表」，整个 AI 估值生态会重定价 — 包括 NVDA |

**判断**：折旧争议**短期是利好**（驱动 NVDA 订单延续），**中期是炸弹**（会引发对整条产业链的估值重定价）。

## 5. 库存与供应链

- Blackwell B200/GB200 **backlog 3.6 百万颗**，售罄到 mid-2026
- HBM4 供应（Rubin 用）是 **2026 H2-2027 H1 最大瓶颈**——SK Hynix 产能扩张速度决定 Rubin 实际爬坡节奏
- TSMC 3nm CoWoS 封装产能持续紧张

**含义**：NVDA 的**短期营收上限是供应链**，不是需求。这是与 [Capex 周期](/macro/capex-cycle) 中 hyperscaler「钱有但电不够、芯片不够」的对偶面。

## 6. 与 [剪刀差](/macro/revenue-capex-gap) 的连接

NVDA 数据中心营收 = hyperscaler Capex 的**主要去向**之一。

| 数据 | 数字 | 含义 |
|---|---|---|
| NVDA Q1 FY27 数据中心年化营收 | ~$300B | 单这一家公司就「兑现」了 hyperscaler 2026 Capex 指引的 ~40% |
| 同期 AMD DC 年化 | ~$23B | 增量 |
| 同期 Broadcom AI 年化 | ~$43B | 增量 |
| **三家合计 AI 芯片营收 + Capex 中其他用途**（DC 建设、电力、网络等）| | ≈ 全球 AI Capex 总额 |

**这是为什么 NVDA 是 [剪刀差](/macro/revenue-capex-gap) C 层最关键的指标**——它的营收增速 = Capex 转化为芯片的实际节奏。

## 7. 待解决的问题

- Blackwell Ultra 毛利率修复曲线
- Rubin 量产良率、HBM4 供应保障
- 客户层面：每个超大规模云的 Capex 中实际给 NVDA 的份额是否在变化
- 推理 vs 训练的内部毛利率结构
