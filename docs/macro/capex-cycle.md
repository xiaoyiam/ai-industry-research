---
title: 全球 AI Capex 周期
status: researching
created: 2026-06-11
updated: 2026-06-13
phase: macro
tags: [capex, cycle, hyperscalers, financing, depreciation, bubble-risk]
---

# 全球 AI Capex 周期

> 这是 [收入 vs Capex 剪刀差](./revenue-capex-gap) 的供给侧延伸。剪刀差里把 Capex 当作一个外生数字处理；这份笔记拆解 Capex 自身——**钱从哪来、流到哪、能持续多久**。

## 1. 问题陈述

到 2026 年中，全球 AI 相关 Capex 已经达到约 $700-770B 的年度规模（光是 5 家美超大规模云）。要判断这条赛道还有没有空间、什么时候转向，需要回答 4 个子问题：

1. **规模与曲线**：当前在历史 Capex 周期中的位置？已经在加速还是已经在见顶？
2. **构成**：钱具体流到哪一个环节（GPU、数据中心、电力、网络）——谁吃到肉？
3. **资金来源**：经营现金流多少、债务多少、表外架构多少——可持续性的边界在哪？
4. **折旧周期与 ROIC**：会计折旧 vs 实际经济寿命的 gap，对收入兑现窗口的含义？

### 研究边界

- 主要范围：美国 5 家超大规模云（MSFT/AMZN/GOOGL/META/ORCL）+ AI 专用云（CoreWeave 等）
- 中国云厂商单独研究（见 [中美脱钩](./us-china-decoupling)）
- 主权基金资本（沙特 PIF、阿联酋 G42）作为补充信息

---

## 2. 数据现状

### 2.1 规模与增速曲线

#### 美国 4 大超大规模云合计 Capex

| 年 | 合计 | 同比 | 主要事件 |
|---|---|---|---|
| 2023 | ~$145B | — | ChatGPT 上线后第一轮加速 |
| 2024 | ~$224B | +54% | 4 家集体上修 |
| 2025 | ~$315B | +41% | NVDA H100/H200 量产爬坡 |
| **2026 指引** | **~$700B**（YoY ~+98-122%）| 折算合计 | Blackwell 大规模出货、Stargate 启动 |
| **2027 共识** | **~$1T+**（Morgan Stanley、Wall Street）| — | — |
| 2028 卖方共识 | **~$930B-1T+** | — | Capex / GDP 接近 dot-com 峰值 |

来源：[Tom's Hardware](https://www.tomshardware.com/tech-industry/big-tech/big-techs-ai-spending-plans-reach-725-billion)、[CNBC 2026-04-30](https://www.cnbc.com/2026/04/30/ai-boom-big-tech-capital-expenditures-now-seen-topping-1-trillion-in-2027-.html)。

#### 增速正在见顶的信号

- **同比增速 Q3 2025 = +75%、Q4 2025 = +49%、预计 2026 底 ~+25%**（[Goldman via Investing.com](https://www.investing.com/news/stock-market-news/aipowered-capex-growth-rate-to-goldman-estimates-4524534)）
- **绝对额仍在加速**，但**二阶导数（增速变化）已经转负**——这是经典 Capex 周期的「加速见顶」阶段
- 2027 年绝对额可能创新高，但增速大概率掉到 30% 以下

### 2.2 Capex 构成（钱流到哪）

#### 大盘拆解

按 2026 ~$700B 估算：

| 用途 | 占比 | 金额 | 主要受益方 |
|---|---|---|---|
| **AI 直接相关**（GPU/HBM/网络/AI 数据中心/电力） | ~75% | ~$525B | 见下细分 |
| 传统云基础设施 | ~25% | ~$175B | 传统服务器、存储、CDN |

来源：[Long-Yield Substack](https://longyield.substack.com/p/the-ai-capex-boom-bubble-or-infrastructure)。

#### AI 相关 $525B 内部细分（估算）

| 环节 | 占比 | 金额 | 主要受益方 |
|---|---|---|---|
| **GPU/加速器**（NVDA 占 ~90%） | ~35% | ~$180B | NVIDIA、AMD、Broadcom（ASIC）、Google TPU 自用 |
| **HBM 存储** | ~10% | ~$55B | SK Hynix、Samsung、Micron |
| **网络/光模块** | ~7% | ~$40B | Broadcom、Marvell、Arista、中际旭创、新易盛 |
| **数据中心建设**（土建+冷却+电力分发） | ~30% | ~$160B | 建筑商、Equinix/DLR、AMD（CPU）、Vertiv（冷却）|
| **电力签约**（PPA、SMR、天然气） | ~8% | ~$40B | Constellation、Vistra、天然气生产商 |
| 软件/服务器/其他 | ~10% | ~$50B | 各 |

来源汇总：[CoStar](https://www.costar.com/article/907046102/hyperscalers-680-billion-ai-capital-expenditure-investment-raises-the-stakes)、[Futurum](https://futurumgroup.com/insights/ai-capex-2026-the-690b-infrastructure-sprint/)。

#### 关键单元经济

- **AI 数据中心 1GW 规模 = $45-55B Capex**（建设+电力+设备）
- **6 百万颗 GPU @ avg $30K = $180B**（2026 年 NVIDIA 出货量级）
- **2026 HBM 市场 ~$55B**（2025: $7.3B，**7x 增长**）

### 2.3 资金来源（从 FCF 到债到 SPV）

> **核心变化**：2024 之前 Capex 主要由经营现金流覆盖；**2024 Q4 开始转向大规模债务融资**；2025 末出现表外 SPV 架构。这是判断可持续性的关键拐点。

#### 现金流压力

- **资本开支占营收比例**：超大规模云从历史 ~25% 涨到 **45-57%**——史无前例
- **Amazon 2026 FCF 转负**——Q1 单季 $43.2B Capex 已超季度运营现金流
- 4 家头部公司 Capex 占现金流比 **>90%**——超过 dot-com 峰值

#### 债务融资爆发

| 数据 | 数值 | 来源 |
|---|---|---|
| 2024 末以来超大规模云累计发债 | **$137.5B+**（历史性激增）| 媒体披露 |
| 2025 全年发债 | $165B | [Morgan Stanley](https://www.cnbc.com/2026/02/23/big-techs-ai-bond-binge-shatters-unspoken-contract-with-investors.html) |
| 2026 全年预期 | **$400B+**（翻倍）| Morgan Stanley |

#### 表外 SPV 案例：Meta Hyperion

- **总规模 ~$29.5-30B**（$27B+ 债 + $2.5B 股）
- **结构**：Blue Owl Capital 持 80%，Meta 持 20%——**债务不上 Meta 表**
- **债项细节**：PIMCO 为锚定投资者，2049 到期，A+ 评级，比美债 +225bp
- **意义**：当传统资本市场吃不下这么大量级时，PE/私人信贷开始接盘

来源：[Private Equity Insights](https://pe-insights.com/blue-owl-and-meta-close-record-30bn-financing-for-ai-data-centre-expansion-in-louisiana/)、[Meta IR](https://investor.atmeta.com/investor-news/press-release-details/2025/Meta-Announces-Joint-Venture-with-Funds-Managed-by-Blue-Owl-Capital-to-Develop-Hyperion-Data-Center/)。

#### Stargate / OpenAI × Oracle

- **总规模 4 年 $5000 亿**（OpenAI 算力合同），含 Oracle FY26 $50B Capex 中相当比例

#### 主权资本

- **沙特 PIF、阿联酋 G42** 持续注资，[具体年度规模待补]
- 主权资本的关键属性：**长周期、政策驱动、对短期 ROIC 不敏感**——意味着对 Capex 周期是延缓而非加速

### 2.4 折旧周期与会计争议

这是 ROIC 讨论的核心。

#### 当前会计折旧

- **2023 起 MSFT/AMZN/GOOG 统一**：服务器折旧年限从 3-4 年延长至 **6 年**
- **集体节省 ~$180 亿/年折旧费用**——直接进利润表

#### 实际经济寿命

- **NVIDIA GPU 代际周期 = ~3 年**（每代效率 2-3x）
- 旧代芯片在 SOTA 训练上**经济性快速恶化**，主要被推到推理或非前沿训练
- 第三方研究估算：**2026-2028 当前会计可能少计 ~$176B 折旧**——直接虚增利润

来源：[SiliconANGLE](https://siliconangle.com/2025/11/22/resetting-gpu-depreciation-ai-factories-bend-dont-break-useful-life-assumptions/)、[Deep Quarry](https://deepquarry.substack.com/p/depreciation-of-gpus-between-useful)。

#### 对剪刀差讨论的含义

回到 [剪刀差](./revenue-capex-gap) §6 提出的「**Capex 折旧周期内能否回本**」问题：

- **如果按会计 6 年折旧**：2026 年 $700B Capex 对应年度折旧 ~$117B，理论上 $80-130B 的 A 层 ARR 已经接近覆盖
- **如果按实际经济寿命 3 年**：年度折旧 $233B——A 层 ARR 远远不够
- **现实大概率介于两者之间**：训练芯片 3 年，推理用 6-8 年，加权 4-5 年

> **重要结论**：「剪刀差能否填合」这个问题**对折旧假设极度敏感**。这是后续季度跟踪要持续监测的口径。

---

## 3. 工作假设

### 假设 A1：2026 是 Capex 增速的高点，但绝对额 2027-2028 还要再上一个台阶

理由：增速二阶导已经转负（75% → 49% → 25%），但**绝对额仍在被 Stargate、主权资本、SPV 等结构性力量推升**。

- **反证条件**：若 2026 H2 任一家头部云厂商**主动下调 2027 指引**（不是上调速度放缓，是绝对额下调），假设错误。

### 假设 A2：当前 Capex 周期的可持续性 < 2023-2025

理由：FCF 覆盖率已破 100%，债务依赖度提升，开始出现 SPV 表外架构——**杠杆放大了下行风险**。

- **反证条件**：若 2026 H2 看到云厂商单季 FCF 重回正增长（即 Capex 增速 < 营收增速），假设错误，整个周期可能延长。

### 假设 A3：GPU 折旧节奏将是 2027-2028 的"业绩雷"

理由：如果 NVIDIA 继续保持 2-3 年代际跳跃节奏，旧 GPU 的实际经济寿命会比 6 年会计折旧短得多。一旦市场广泛认知这点，会引发对 Big Tech 真实利润的重新估值。

- **反证条件**：如果出现技术拐点让 GPU 实际寿命大幅延长（如算法效率突破让算力需求增速放缓），假设错误。

---

## 4. 关键变量

最关键的 5 个变量：

| 变量 | 跟踪方式 | 频率 |
|---|---|---|
| **超大规模云季度 Capex 增速曲线** | 财报披露 | 每季度（重点关注「指引下修」）|
| **超大规模云季度 FCF** | 财报披露 | 每季度 |
| **企业债发行 + SPV 融资规模** | Morgan Stanley 等卖方数据 | 每月 |
| **NVDA Blackwell / Rubin 出货节奏** | NVDA 财报 + 供应链调研 | 每季度 |
| **数据中心新增电力签约** | 行业媒体（DCD、Data Center Frontier）| 每季度 |

---

## 5. 反方观点

### 反方 #1：跟 dot-com / 电信泡沫不可比，AI 实需更硬

**论据**：
- 电信 2000 年峰值 Capex ~$120B（约今天 $213B），AI 2026 $700B+ 看似大得多，但相对 GDP 占比尚未到 dot-com 时的 1.5%
- 电信泡沫核心问题是「光纤造好后真实需求增长仅 7.4%/年，远低于宣传的『每 3-4 个月翻倍』」；而 AI 实需有真实数据支撑（Anthropic 5x、NVDA 单季 $75B DC 收入）
- 电信用户体验在 1G 之后增量价值极低；AI 用户体验每代模型都有显著跳跃

来源：[Fabricated Knowledge](https://www.fabricatedknowledge.com/p/lessons-from-history-the-rise-and)、[Rupak Ghose Substack](https://rupakghose.substack.com/p/a-telecoms-bubble-or-a-tech-bubble)。

### 反方 #2：跟 dot-com 高度可比，AI 走在同一条路上

**论据**：
- 电信公司当年从华尔街融到 $1.6 万亿；hyperscaler 2026 一年发债就要 $400B+，节奏相当
- 80% 的电信光纤建成时是「dark fiber」（没有承载流量）；今天的 GPU 集群相当比例可能也是 underutilized
- 电信高收益债占比从 1997 的 15% 涨到 2000 的 50%；AI 相关债务还没到这个比例，但**轨迹相似**
- 电信泡沫破裂后 4 年内带宽成本跌 90%，从业利润从 +$20B/年变 -$20B/年

来源：[Wikipedia: Telecoms crash](https://en.wikipedia.org/wiki/Telecoms_crash)、[boxcars.ai](https://blog.boxcars.ai/p/making-it-up-in-volume-how-the-ai)。

### 反方 #3：Capex 即使停，对 AI 应用层是利好

**论据**：
- Capex 减速会让算力价格快速下降（参考电信 2004 年带宽 -90%）
- 应用层（Anthropic、Cursor 等）反而能用更便宜的 token 服务客户、提毛利
- 投资含义：**上游公司**（NVDA、AMD、TSMC）面对 Capex 下行风险，**下游应用**反而被动受益

---

## 6. 当前结论（V0.1）

> 状态：基于第一轮研究的初步结论。需要 [historical-analogy](./historical-analogy)（详细历史对比）和 [energy-bottleneck](./energy-bottleneck) 完成后再固化。

**2026-06-13 中期观察**：

1. **Capex 周期处于「绝对额加速、增速见顶」阶段**——经典晚期周期信号。绝对额还要上一个台阶到 2027 ~$1T，但增速大概率在 2026 内完成下滑。

2. **资金结构发生了质变**：从 FCF 主导转向**债 + SPV 主导**，杠杆放大了周期下行风险。Meta Hyperion SPV 是一个标志性事件。

3. **折旧争议被市场低估**：会计 6 年 vs 实际 ~3 年的 gap 会在 2027-2028 集中暴露，可能是下一个估值修正的导火索。**直接影响 [剪刀差](./revenue-capex-gap) 能否填合的判断**——如果按实际经济寿命算，剪刀差实际比账面数字更大。

4. **跟 dot-com 类比的关键差异**：AI 实需有真实数据支撑（Anthropic 5x、NVDA $75B/Q），不是「每 3-4 个月翻倍」的虚构故事。但**融资结构、债务节奏、SPV 出现**的轨迹高度相似——值得用「至少一只眼睛」盯着。

5. **投资含义初稿**（待 Phase 4 细化）：
   - **2026 H2**：上游算力（NVDA、TSMC、HBM 三家）仍能享受订单兑现
   - **2027**：增速差和折旧争议双重压力开始显现，**上游可能见顶**
   - **2027-2028**：如果剪刀差未能填合 + 折旧暴雷，估值会有结构性向下空间
   - **下游应用层**：受益于算力成本下降，可能在 2027-2028 反而是赢家

---

## 7. 待解决的问题

- **GPU 实际经济寿命**的最权威估算（需要 NVDA 自身 + 第三方研究的交叉验证）
- **Stargate 4 年 $5000 亿** 实际部署节奏（钱已经流出多少、芯片到货多少）
- **中国 AI Capex** 完整规模（阿里、腾讯、字节、华为 + 国家队）
- **CoreWeave 等 AI 专用云** 的融资来源细节（实际杠杆率）
- **主权基金**（PIF、G42）的实际投放节奏
- **超大规模云之间的 Capex 优先级**：MSFT 倾斜推理还是训练、AMZN 自研芯片占比、GOOG TPU 自用 vs 出租

---

## 8. 链接

- 上游延伸：[产业链 · 上游 · 算力](/industry-chain/upstream/)（待 Phase 2 启动）
- 物理瓶颈：[能源瓶颈](./energy-bottleneck) — **2026-06-14 已完成 V0.1**：揭示 2026-2029 是燃气 backlog 与核电重启之间的最紧张窗口，电力会把 Capex 投放节奏强行平滑
- 兑现端反方：[收入 vs Capex 剪刀差](./revenue-capex-gap) — 本笔记是其供给侧
- 历史参照：[历史科技周期类比](./historical-analogy)（待研究）
- 公司层面：[NVDA 总览](/companies/nvda/) | [Anthropic 集中度风险](/companies/anthropic/concentration-risk)

---

## 9. 修订记录

| 日期 | 修订内容 | 触发因素 |
|---|---|---|
| 2026-06-11 | 创建骨架 | 项目启动 |
| 2026-06-13 | 完成第一轮研究：规模/构成/资金来源/折旧/历史类比，给出 V0.1 中期观察 | Phase 1 推进 |
