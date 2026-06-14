---
title: AI 收入 vs Capex 剪刀差
status: researching
created: 2026-06-11
updated: 2026-06-11
phase: macro
tags: [capex, monetization, bubble-risk, key-thesis]
---

# AI 收入 vs Capex 剪刀差

> 这是 2026 年关于 AI 产业最关键的宏观争论，也是本研究的入口主题。

## 1. 问题陈述

到 2026 年中，全球围绕 AI 的资本投入（云厂商 Capex + 模型公司融资 + 算力公司扩张）已经形成一个庞大的资本流，但产业链下游的 AI 收入兑现节奏一直是市场争论的焦点。

**核心问题**：

> 全球 AI 相关 Capex 累计投入了多少？AI 端直接产生的收入有多少？两者之间的 Gap 在收敛、稳定还是发散？这个 Gap 在历史科技周期中是什么水平？什么条件下 Gap 才能被填上？

为什么这个问题最重要：

- **决定产业链景气切换时点**：如果剪刀差长期发散，上游算力 Capex 会先承压；如果剪刀差收敛，下游应用层先反弹
- **决定估值合理性**：当前科技板块估值隐含的未来现金流来自这个 Gap 的填合
- **牵出其他所有宏观议题**：能源、估值、地缘、产业链景气都是这个问题的延伸

### 研究边界

- 范围：全球，但以美国生态为主线（中国/欧洲单独研究）
- 时间：2023-2026 实际数据 + 2027-2028 主流预期
- "AI 收入"的口径：见下文 §2.2，需要分层定义

---

## 2. 数据现状

> **数据采集时点**：2026-06-11。基于各公司截至 2026 年 Q1 财报（4-5 月披露）。
> **口径说明**：
> - **Capex** 数据为日历年（calendar year），便于横向比较；个别公司财年与日历年不同（MSFT 6 月底、ORCL 5 月底），分别注明。
> - **收入**以 ARR（annualized run rate）为主，因前沿模型公司增速极快、传统 TTM 失真。
> - 所有数字均带来源链接；同一指标多来源时，优先选公司 IR 或 SEC 备案。

### 2.1 Capex 端

#### 超大规模云厂商日历年 Capex（美元）

| 厂商 | 2023 | 2024 | 2025 | 2026 指引 | 来源 |
|---|---|---|---|---|---|
| Microsoft | ~$32B | ~$56B | ~$88B (FY25) | **~$190B** (calendar 2026) | [CNBC 2026-04-29](https://www.cnbc.com/2026/04/29/microsoft-msft-q3-earnings-report-2026.html)<br>FY26 Q3 单季 $37.5B |
| Amazon | ~$53B | ~$77B | **$131.8B** | **~$200B** | [Yahoo Finance](https://finance.yahoo.com/markets/stocks/articles/amazon-com-inc-amzn-q1-071842104.html)<br>Q1 2026 单季 $43.2B |
| Alphabet (Google) | ~$32B | ~$52B | ~$75B | **$180-190B**（上调自 $175-185B）| [Investing.com 2026 Q1](https://www.investing.com/news/company-news/alphabet-q1-2026-slides-cloud-surges-63-ai-investments-accelerate-93CH-4654872)<br>Q1 2026 单季 $35.7B（+107% YoY）|
| Meta | ~$28B | ~$39B | ~$72B | **$125-145B**（上调自 $115-135B）| [Fortune 2026-04-29](https://fortune.com/2026/04/29/meta-zuckerberg-145-billion-ai-spending-roi/)<br>Q1 2026 单季 $19.8B |
| Oracle | — | — | ~$25B (FY25) | **~$50B** (FY26，含 Stargate) | [Futurum FY26 Q2](https://futurumgroup.com/insights/oracle-q2-fy-2026-cloud-grows-capex-rises-for-ai-buildout/) |
| **Top 5 合计 2026 指引** | | | | **~$745-775B** | |

**对照数据点**：

- **2023 → 2025 翻倍**：四大美国超大规模云（MSFT/AMZN/GOOG/META）合计 Capex 从 2023 约 $145B 涨到 2025 约 $300B+，2026 指引 ~$700B+（YoY ~98%）（[Tom's Hardware](https://www.tomshardware.com/tech-industry/big-tech/big-techs-ai-spending-plans-reach-725-billion)）。
- **Capex 中 AI 占比**：各家未单独披露，市场估算 70-80% 直接服务于 AI 工作负载（数据中心、GPU 采购、电力签约）。

#### 主要补充资本流

- **AI 专用云 / Neocloud**：CoreWeave 已上市（市值数百亿美元），Lambda、Crusoe 持续融资。CoreWeave 单家 Capex 已逼近超大规模云中段水平 [待具体核实]。
- **OpenAI × Oracle Stargate**：OpenAI 与 Oracle 签订 5 年 $3000 亿美元算力合同，对应 4.5GW Stargate 数据中心建设。
- **主权基金**：沙特 PIF、阿联酋 G42 持续注资 [具体数字待补]。

### 2.2 收入端 A 层 — AI 应用层直接收入（ARR，美元）

| 来源 | 2023 末 | 2024 末 | 2025 末 | 2026 H1 最新 | 来源 |
|---|---|---|---|---|---|
| **OpenAI** | ~$2B | ~$6B | $20B+ | **$25B**（2026-02）；月营收 $2B/月 | [Yahoo Finance / The Information](https://finance.yahoo.com/news/openai-tops-25-billion-annualized-033836274.html) |
| **Anthropic** | < $0.1B | ~$1B | $9B | **$47B**（2026-05）；2-5 月 6 周翻倍 | [VentureBeat 2026](https://venturebeat.com/technology/anthropic-says-it-hit-a-30-billion-revenue-run-rate-after-crazy-80x-growth)<br>[MindStudio](https://www.mindstudio.ai/blog/anthropic-arr-growth-9b-to-44b-2026) |
| **xAI** | — | < $0.1B | ~$0.5B | **~$0.5-1B**（含 X 订阅、API、政府合同）| [Sacra](https://sacra.com/c/xai/) |
| **Google Gemini**（订阅）| — | — | — | 未单独披露 | — |
| **Microsoft Copilot 系列** | — | — | — | 未单独披露 | — |
| **Cursor (Anysphere)** | ~$0.01B | ~$0.05B | $1B | **$2B**（2026-02），目标年底 $6B | [TechCrunch 2026-04-17](https://techcrunch.com/2026/04/17/sources-cursor-in-talks-to-raise-2b-at-50b-valuation-as-enterprise-growth-surges/) |
| **A 层主要可量化合计**（2026 H1 最新口径，年化）| | | | **~$75-80B** | |

**关键观察**：

- **Anthropic 是异常项**：5 个月内 ARR 从 $9B 飙到 $47B（增长 ~5 倍），主要由 **Claude Code**（编程 Agent，上市 6 个月达 $1B ARR）驱动 — 这是「Agent 兑现剪刀差」假设的最强证据。
- **OpenAI 也在加速**：月营收已到 $2B，意味着年化 $24B+，到 2026 年底很可能突破 $40B。
- **A 层合计 ~$80B** 是个 lower bound（漏算 Google Gemini、MS Copilot、各类垂直 SaaS）。乐观估算 2026 H1 A 层全口径年化可能在 $100-130B。

### 2.3 收入端 B 层 — 云厂商披露的 AI 业务

| 厂商 | 披露口径 | 最新数据 | 来源 |
|---|---|---|---|
| **Microsoft** | "AI 整体业务" 年化收入 | **$37B**（FY26 Q3 披露，+123% YoY）| [Microsoft IR](https://www.microsoft.com/en-us/investor/events/fy-2026/earnings-fy-2026-q1) |
| **Microsoft** | Azure 增速中 AI 贡献 | FY26 Q2 Azure +39%，AI 贡献 13-16 pp | 同上 |
| **Google Cloud** | 整体 Cloud 收入 | Q1 2026 GCP +63% YoY | [Investing.com](https://www.investing.com/news/company-news/alphabet-q1-2026-slides-cloud-surges-63-ai-investments-accelerate-93CH-4654872) |
| **AWS** | 整体 AWS 收入；AI 未拆分 | Q1 2026 AWS +28% YoY 至 $37.59B；$150B 年化 | [Yahoo Finance](https://finance.yahoo.com/markets/stocks/articles/amazon-com-inc-amzn-q1-071842104.html) |
| **Oracle** | OCI 营收 | FY26 指引 $18B（+77%）；2030 年规划 $144B | [Futurum](https://futurumgroup.com/insights/oracle-q2-fy-2026-cloud-grows-capex-rises-for-ai-buildout/) |

> ⚠️ **B 层重叠警告**：A 层中 OpenAI、Anthropic 的相当一部分收入是经过 Azure / AWS 转手的；MS 披露的 $37B AI 年化里部分本身就是 OpenAI 的算力账单。直接相加会双重计算。

### 2.4 收入端 C 层 — 上游 AI 算力公司收入

> ⚠️ **C 层重要警告**：C 层是 A+B 层的"反映"——上游算力公司的收入约等于下游所有 AI 业务的 Capex 投入。**算 Gap 时不能把 C 层算进"AI 收入"**，否则就是循环计算。这里列出仅作量级对照。

| 公司 | 最新季度 | 数据中心收入 | 季度增速 | 来源 |
|---|---|---|---|---|
| **NVIDIA** | Q1 FY27（2026-02 至 2026-04）| **$75.2B 单季**（+92% YoY）<br>= Compute $60B + Networking $15B | 总营收 $81.6B；Q2 指引 $91B（±2%）| [CNBC](https://www.cnbc.com/2026/05/20/nvidia-nvda-earnings-report-q1-2027.html) |
| **AMD** | Q1 2026 | **$5.8B 单季**（+57% YoY）| 总营收 $10.3B | [DCD](https://www.datacenterdynamics.com/en/news/amd-posts-q1-2026-data-center-revenue-of-58bn-forecasts-120bn-server-cpu-income-by-2030/) |
| **Broadcom** | Q2 FY26（2026-02 至 2026-05）| **AI 半导体 $10.8B 单季**（+143% YoY）| Q3 指引 AI $16B（+200%）| [CNBC](https://www.cnbc.com/2026/06/03/broadcom-avgo-earnings-report-q2-2026.html) |
| **C 层 Q1 / Q2 2026 三家合计年化** | | **~$370B**（NVDA 数据中心 $300B + AMD DC $23B + AVGO AI $43B）| | |

### 2.5 初步对照（量级感知，非严格相减）

把以上数据拉到同一张表（**所有数字已年化**）：

| 维度 | 2026 H1 年化（美元）| 备注 |
|---|---|---|
| **Capex 侧**：Top 5 美超大规模云 2026 指引 | **~$745-775B** | 含 MSFT/AMZN/GOOG/META/ORCL |
| **C 层**：上游算力公司收入年化 | ~$370B | NVDA + AMD + AVGO，**约等于 Capex 落到芯片上的部分** |
| **A 层**：可量化 AI 应用层 ARR | **~$75-80B** | OpenAI + Anthropic + xAI + Cursor，仍漏算 Google / MS Copilot 等 |
| **B 层**：MSFT 披露 AI 年化收入（包含一部分 A 层）| ~$37B | 与 A 层有重叠 |

**粗略量级**：

- 站在 **A 层** 看 Gap：约 **$700B Capex – $80-130B 应用层 ARR ≈ $570-620B 名义剪刀差**
- 但 **Anthropic 5 个月 ARR x5、OpenAI 仍在 3x/年增速**，A 层增速 > Capex 增速（Capex 同比 ~+98%；A 层假设 OpenAI+Anthropic 5x 量级则 +400% +）。**绝对差距还在扩大，但增速差正在缩小**。
- 关键观察：**Capex 是当期一次性投入，ARR 是收入流**，本身就不可直接相减。更合适的对照口径是「Capex 占同期 ARR 的多少倍 / 几年回本」（待 Phase 1 后续讨论）。

### 2.6 历史类比数据

- 互联网泡沫（1995-2001）：电信设备 Capex 与互联网收入的剪刀差节奏
- 移动互联网（2008-2014）：智能手机出货量与移动 App 收入的兑现节奏
- 云计算（2010-2018）：云厂商 Capex 与企业云支出的兑现节奏

详见 [historical-analogy](./historical-analogy)（待完成）。

---

## 3. 工作假设（待验证）

> 这些是基于公开信息的初步推测，不是结论。每个假设都标明反证条件。

### 假设 H1：剪刀差还在扩大

到 2026 年中，Capex 增速 > AI 收入增速，剪刀差仍在发散。
- **反证条件**：若 2026 Q3-Q4 看到 A 层 AI 收入同比增速首次超过云厂商 Capex 同比增速，假设错误。
- **2026-06-11 初步观察**：**名义差距确实在扩大**（Capex 从 $300B+ 涨到 $700B+），但**增速差可能反向了**：Capex YoY +98%，而 A 层 OpenAI+Anthropic 合计 YoY 增速远超 +200%。假设 H1 在「名义额」上成立，在「增速」上已经反证。需要重新明确「剪刀差」的度量口径——是绝对差距还是增速差？

### 假设 H2：但市场已经定价了"会填上"

主要算力公司股价隐含的远期预期，已经把剪刀差填合定价进去。
- **反证条件**：用 DCF 反推目前估值隐含的 2028-2030 年 AI 收入水平。如果隐含数低于互联网/云计算同期的兑现节奏，假设错误。

### 假设 H3：填合主要靠 Agent / 物理 AI 兑现

ChatBot 订阅收入有天花板，剪刀差最终能否填合取决于 Agents 在企业端的规模化货币化。
- **反证条件**：如果 2027 年底 Agent 类应用 ARR 仍不到 1000 亿美元量级，"填合"路径要重新评估。
- **2026-06-11 初步观察**：**Anthropic Claude Code** 6 个月做到 $1B ARR、Cursor 3 年做到 $2B ARR——编程 Agent 已经成为最快兑现的应用层场景，是这个假设的最强正面证据。
- **2026-06-13 进一步细化**（详见 [Anthropic 集中度风险分析](/companies/anthropic/concentration-risk)）：
  - ✅ **编程场景货币化已跑通**——Claude Code + Cursor 合计 ~$7-8B ARR
  - ⚠️ **但 Anthropic 5 个月 5x 增速里 Claude Code 只贡献 $2-3B**，主力是企业 API 增量；而 API 流量 44% 来自编程任务
  - ⚠️ **场景集中风险被识别**：编程一个垂直独木难支，需要看 2026 H2 非编程场景（销售自动化、交易自动化等正在 +2x 的新工作流）能否长出下一个 Claude Code
  - ⚠️ **渠道墙事件**（2026-01 Anthropic 切断 Cursor 在 Claude Max 订阅上的自动调用）增加了 Cursor 切换默认模型的动机，需密切跟踪

---

## 4. 关键变量

最重要的 5 个变量（决定剪刀差走向）：

| 变量 | 跟踪方式 | 频率 |
|---|---|---|
| 超大规模云厂商 Capex 实际 vs 指引 | 季报披露 | 每季 |
| OpenAI / Anthropic ARR 增速 | 媒体披露、私募轮估值 | 每季 |
| 推理算力成本（每百万 token 价格） | API 价格观察 | 每月 |
| 企业 AI 采购（IT 预算分配中 AI 占比） | Gartner / IDC / 调研 | 每季 |
| Agent 类应用的实际营收兑现 | 个别公司披露 + 估算 | 每季 |

---

## 5. 反方观点

**反方 #1：剪刀差是个伪问题**

- 论据：互联网/云的早期都有巨大剪刀差，最终都被填平。AI 兑现速度可能反而比历史更快。
- 类比：1996 年互联网"剪刀差"看起来骇人，但 2000 年代后期收入端追上来了。

**反方 #2：剪刀差永远填不上，但不是泡沫**

- 论据：Capex 本身就是产业生态的"成本"，应该跟"全社会因 AI 带来的生产力提升"对应，而不是跟"AI 直接收入"对应。
- 含义：研究方向应该是测量 AI 对全社会 GDP / 生产力的影响，而非直接收入。

**反方 #3：Capex 会先崩，但收入端会延续**

- 论据：云厂商可能因为 ROIC 不达预期主动放缓 Capex，但已部署的算力会继续被消化，应用层收入仍会增长。
- 投资含义：上游短期承压，下游受益。

---

## 6. 当前结论

> 状态：初步框架已建立，结论待 Phase 1 其他议题（capex-cycle、historical-analogy）完成后才能定稿。

**2026-06-11 中期观察**（V0.1，不算结论）：

1. **绝对剪刀差仍在扩大**：2026 年 Capex 指引（Top5 美超大规模云 ~$745B）远超可量化 AI 应用层 ARR（~$80B）。差距比 2025 年绝对值更大。
2. **但增速差已经反转**：A 层（OpenAI+Anthropic 为主）年化增速明显超过 Capex 增速。如果这个增速差再持续 6-12 个月，"剪刀差永远填不上"的判断将被强力反证。
3. **Anthropic 是个 outlier**，单家公司从 $9B → $47B 用 5 个月。这不是均值水平，要警惕用它推断整体。
4. **真正需要回答的问题被升级了**：从「剪刀差多大」→ **「剪刀差是否能在 Capex 折旧周期（约 5-6 年）内填合」**。云厂商 GPU/数据中心折旧周期 = Capex 转化为收入的时间窗口。**2026-06-13 在 [capex-cycle §2.4](./capex-cycle#2-4-折旧周期与会计争议) 进一步发现**：会计折旧（6 年）和实际经济寿命（GPU 代际 ~3 年）的 gap 是 ~$176B/年——若按实际寿命，剪刀差比账面数字更大。
5. **市场已经按"填合"定价**：NVDA 等核心算力公司估值水平隐含的远期 ROIC 已经是「填合」叙事。一旦增速差再次反转，估值会有显著向下空间。

---

## 7. 待解决的问题

- 如何处理"AI 收入"和"传统软件收入"边界的模糊性？（Copilot 是 AI 收入还是 Office 收入？）
- 主权基金等非财务披露资本的 Capex 节奏如何估算？
- 中国 AI 产业链（阿里、百度、字节、DeepSeek、华为）的 Capex 与收入数据如何获取？
- 私募融资数据（OpenAI、Anthropic、xAI 估值轮）能否用作收入侧的参考？

---

## 8. 修订记录

| 日期 | 修订内容 | 触发因素 |
|---|---|---|
| 2026-06-11 | 创建骨架 | 项目启动 |
| 2026-06-11 | 填入 §2 数据现状（5 家超大规模云 Capex + A/B/C 三层收入），加入 §2.5 初步对照，更新 H1/H3 初步观察，给出 V0.1 中期观察 | 完成第一轮数据采集 |
| 2026-06-13 | 在 H3 下补充 Anthropic 集中度风险的细化（场景集中、渠道墙事件），链接到 [新建的 Anthropic 集中度分析](/companies/anthropic/concentration-risk) | Phase 1 第一篇公司深度 |
