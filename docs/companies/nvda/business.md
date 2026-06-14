---
title: NVDA 业务拆解
status: researching
created: 2026-06-13
updated: 2026-06-13
phase: company
tags: [nvda, business, segments, products, customers]
---

# NVDA 业务拆解

## 1. 新的 segment 框架（FY27 Q1 起）

NVIDIA 在 **FY27 Q1**（截至 2026-04）改了披露口径，从原来的 5 个 segment（Data Center / Gaming / ProViz / Auto / OEM）压缩到 2 个：

```
Data Center（数据中心，~92% 营收）
├── Hyperscale
│   超大规模云 + 大型消费互联网公司
│
└── ACIE (AI Clouds, Industrial & Enterprise)
    AI 专用云（CoreWeave、Lambda 等）+ 工业 + 企业 + 主权 AI

Edge Computing（~8% 营收）
   = 旧 Gaming + ProViz + Auto + OEM 合并
```

来源：[Our World in Data](https://ourworldindata.org/grapher/nvidia-quarterly-revenue-segment)、[DCD](https://www.datacenterdynamics.com/en/news/nvidia-posts-record-quarterly-revenue-of-816bn-as-company-splits-reporting-framework-into-data-center-and-edge-computing-segments/)。

**这次拆分的信号意义本身就是观察对象**：NVIDIA 在说「我已经不是消费 GPU 公司了，我是数据中心公司」。Gaming 收入还在长，但已被压到「Edge」的角落。

## 2. Data Center 子段对照

| 子段 | FY27 Q1 营收 | QoQ | YoY 信号 |
|---|---|---|---|
| **Hyperscale** | ~$38B（50%）| **+12%** | 增速放缓——对应 [Capex 周期](/macro/capex-cycle) 见顶信号 |
| **ACIE** | ~$37B（50%）| **+31%** | 显著快于 Hyperscale；AI 云子细分 YoY **3x** |

来源：[heygotrade.com](https://www.heygotrade.com/en/blog/nvidia-hyperscaler-enterprise-mix-long-term-investors/)。

**关键观察**：

- Hyperscale +12% QoQ 看似很高，但**已经是 4 个季度以来最低的环比增速**——这是产业链景气从「全民加速」到「头部见顶 + 长尾扩散」转换的标志性数据点
- ACIE +31% 印证了「[Anthropic 集中度风险](/companies/anthropic/concentration-risk)」里讨论的「主权 AI + 企业 AI + AI 专用云」三股新增需求
- 长期看，**ACIE 占比上升对 NVDA 是好事**：客户更分散、议价权更强

## 3. 客户集中度（关键风险）

NVIDIA 在 10-K/10-Q 中只用字母代号披露 >10% 客户，但**集中度趋势已经很清晰**：

| 季度 | 4 家 >10% 客户合计 | 趋势 |
|---|---|---|
| Q3 FY25（一年前）| 36% | 基准 |
| **Q3 FY26**（最新披露）| **61%** | **明显恶化** |
| 同期：Customer A | 22% | |
| 同期：Customer B | 15% | |
| 同期：Customer C | 13% | |
| 同期：Customer D | 11% | |

来源：[Daloopa](https://daloopa.com/blog/analyst-pov/nvidia-customer-concentration-a-big-4-earnings-preview)、[CNBC](https://www.cnbc.com/2025/08/28/nvidias-top-two-mystery-customers-made-up-39percent-of-its-q2-revenue-.html)。

### 谁是 ABCD？

NVIDIA **不披露**具体名字，但从行业线索看：
- **Customer A 和 B 大概率是 ODM**（Foxconn、Quanta），把 GPU 组装成系统卖给 hyperscaler——所以**真实终端客户集中度更复杂**
- 终端集中在 **MSFT、META、AMZN、GOOG、ORCL** 5 家 + **xAI/CoreWeave** 等几家 Neocloud
- 媒体特别提到 **xAI Colossus**（19 天部署 10 万颗 H200）和 **Stargate**（200 万颗芯片规划）是单一项目级的大单

### 集中度上升的双面解读

| 解读 | 含义 |
|---|---|
| **悲观**：4 家客户决定 61% 营收，任何一家自研突破或砍单都是灾难 | 与 [Anthropic 场景集中度](/companies/anthropic/concentration-risk) 形成镜像——产业链双向集中 |
| **乐观**：客户都是 AAA 级巨头，资产质量极高；ACIE +31% 说明客户基础正在被动扩散 | 集中是因为 hyperscaler 比预期更激进，不是因为 NVDA 跑得慢 |

## 4. 产品与架构路线图

| 时点 | 产品 | 关键规格 | 状态 |
|---|---|---|---|
| 2024 H2 | **Blackwell B200/GB200** | NVL72 rack 720 PFLOPS FP4 | 已大规模出货；GB200 backlog 360 万颗（截至 mid-2026 售罄）|
| 2025 H2 | **Blackwell Ultra GB300** | NVL72 rack 1.1 ExaFLOPS FP4（1.5x B200）| 2025 GTC 发布；2026 主力产品；出货预计**翻倍** |
| **2026 H2** | **Vera Rubin（标准）** | TSMC 3nm，HBM4，288GB/GPU，NVL144 rack 3.6 ExaFLOPS | **即将首发**——下一代估值锚 |
| 2026 末 | **Rubin CPX** | 8 ExaFLOPS NVFP4（**7.5x GB300**）| late 2026 |
| 2027 | **Rubin Ultra (R300)** | 2 chips/socket → 4 chips/socket，100 PFLOPS FP4 | 2027 全年主力 |
| 2028 | **Feynman** | 下一代 HBM | 2028 |

来源：[StorageReview](https://www.storagereview.com/news/nvidia-unveils-roadmap-at-ai-infra-summit-from-blackwell-ultra-to-vera-rubin-cpx-architecture)、[Next Platform](https://www.nextplatform.com/2025/03/19/nvidia-draws-gpu-system-roadmap-out-to-2028/)。

**节奏观察**：从 2 年一代（Volta → Ampere → Hopper）压缩到 **1 年一代**（Blackwell → Blackwell Ultra → Rubin → Rubin Ultra → Feynman）。这是 NVDA 防守 ASIC 的最强武器，但也带来 [财务质量](./financials) 里讨论的折旧争议。

## 5. 地理收入

| 地理 | 占比变化 | 备注 |
|---|---|---|
| **美国 + 盟友** | 从 ~70% 升至 ~95% | Stargate、欧美主权 AI 是主要增量 |
| **中国** | FY22 26% → FY25 13% → **2026 Q3 ~5%** | 严重萎缩 |
| 其他 | 剩余 | |

### 中国故事

| 时点 | 事件 | 影响 |
|---|---|---|
| 2025-04 | 美国对 H20 出口需许可证 | Q1 FY26 计提 **$4.5B** 库存与采购义务；Q1 漏发 $2.5B；全年漏发 ~$8B |
| 2025-12 | H200 获条件审批入华，需 25% 美方分成 | **零营收兑现**至今 |
| 进行中 | **B30**（Blackwell 阉割版）研发 | 时间表未定 |

来源：[Computer Weekly](https://www.computerweekly.com/news/366625005/Nvidia-takes-45bn-hit-due-export-restrictions)、[TradingKey](https://www.tradingkey.com/analysis/stocks/us-stocks/261889036-nvidia-china-revenue-airforceone-h200-zero-sales-huang-trump-visit-tradingkey)。

**关键判断**：**中国市场基本已被认定为「无」**。任何政策松动都是上行 surprise；任何进一步收紧只是边际负面。这是 NVDA 故事里的「非对称看涨期权」。

## 6. 待解决的问题

- 4 家 >10% 客户的具体身份及其各自集中度
- 推理 vs 训练在 NVDA 数据中心营收中的比例（关系到 [moat 分析](./moat) 里 ASIC 替代的攻击面）
- Rubin 量产良率与 TSMC 3nm 产能保障
- Stargate $5000 亿合同对 NVDA 的实际预订占比
- 中国 B30 的规格与定价区间
