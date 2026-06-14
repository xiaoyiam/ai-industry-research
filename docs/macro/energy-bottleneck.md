---
title: 能源与电力的硬约束
status: researching
created: 2026-06-11
updated: 2026-06-14
phase: macro
tags: [energy, power, infrastructure, nuclear, gas, bottleneck]
---

# 能源与电力的硬约束

> 这是 [Capex 周期](./capex-cycle) 的物理上限。Capex 可以增发债、增 SPV，但**电力建不起来就是建不起来**。这份笔记回答：电力瓶颈到底有多硬、缓解路径的实际时间表、谁是真正的受益方。

## 1. 问题陈述

到 2026 年中，AI 产业链上**钱不是最稀缺的——电力才是**。

具体要回答 4 个子问题：

1. **规模**：AI 数据中心电力需求增长曲线 vs 电力供给增长——差距多大？
2. **地理**：瓶颈出现在哪几个地区？哪些地区还有余量？
3. **解决路径与时间表**：核电（含 SMR）、天然气、可再生、电网升级各自的现实兑现节奏
4. **受益方**：在 Capex 周期下，哪些公司是「卖铲子的卖铲子」

### 研究边界

- 主要范围：美国（最大、最紧、最有数据）
- 中国数据中心电力（「东数西算」）单独研究
- 欧盟数据中心能效法规作为政策背景
- 中东（沙特、阿联酋）作为"电力套利"目的地的补充

---

## 2. 数据现状

### 2.1 电力需求曲线

#### 全球

| 时点 | 数据中心总耗电（TWh） | 备注 |
|---|---|---|
| 2022 | ~460 | 基准 |
| **2026 估** | **~1,000**（5 年翻倍多） | 进入全球第 5 大「耗电国」 |
| 2030（IEA 基准）| ~950（vs 2025 的 485）| **AI 子细分 3x** |

来源：[S&P Global](https://www.spglobal.com/energy/en/news-research/latest-news/electric-power/041025-global-data-center-power-demand-to-double-by-2030-on-ai-surge-iea)、[IEA Energy and AI](https://www.iea.org/reports/energy-and-ai/energy-demand-from-ai)。

**关键观察**：
- 数据中心 2030 占全球电力 ~3%——绝对量不大，但**地区性集中度极高**
- AI 部分增速 ~30%/年，远超整体数据中心
- 这是过去 20 年首次出现「电力需求重新加速」的产业级现象

#### 美国

| 数据点 | 数值 | 来源 |
|---|---|---|
| 2026 美国数据中心电力增量 | 不可持续的增速 | Multiple |
| Gartner 预测 | **2027 年 40% 的 AI 数据中心面临电力约束** | [Gartner via Introl](https://introl.com/blog/pjm-grid-crisis-6gw-shortfall-data-center-power-2027) |
| PJM 容量拍卖（2025-12）| **缺 6,625 MW**，触发历史最高价 | [Introl](https://introl.com/blog/pjm-grid-crisis-6gw-shortfall-data-center-power-2027) |
| PJM 首次 "容量不足" 季度 | **2027 夏季** | 同上 |
| 美国互连排队（interconnection queue）| **2,600 GW** 拟议发电+储能，等待**5 年+** | [EnkiAI](https://enkiai.com/data-center/ai-data-center-energy-2026-2600-gw-queue-pjm-plan/) |

### 2.2 地理性瓶颈

#### 弗吉尼亚州 Dominion 走廊（全球最大数据中心市场）

- PJM 预计 Dominion 区域 **2026-2030 夏季峰值需求绝对增量最大**——主要原因就是数据中心
- 北弗吉尼亚郊区已经在反弹：地方政府开始拒批新数据中心选址
- 已经成为「成本最高 + 建设最难」的代表

来源：[Belfer Center](https://www.belfercenter.org/research-analysis/data-centers-texas-virginia-comparison)、[EIA](https://www.eia.gov/todayinenergy/detail.php?id=67664)。

#### 德州 ERCOT

- **大型负载排队 = 410 GW**，其中 **数据中心占 87%**
- CenterPoint Energy（休斯顿区域）大型负载申请：2023 末 1 GW → 2024 末 **8 GW（+700%）**
- ERCOT 系统的独立性（不接邻州电网）让它**短期内更敏感**，但**长期建设速度也最快**

#### 中东、加拿大、北欧

- **沙特 NEOM、阿联酋 G42**：电力富集 + 主权资本，吸引部分 AI Capex
- 加拿大（水电）、冰岛（地热）：电力富集 + 凉爽气候，是欧洲 AI Capex 的备选
- 投资含义：**地理套利会成为产业链的一个新维度**

### 2.3 解决路径与时间表

#### A. 核电（重启 + 新建）

| 项目 | 容量 | 时间表 | 客户 | 备注 |
|---|---|---|---|---|
| **Three Mile Island Unit 1 / Crane Clean Energy Center** | **835 MW** | **2027**（提前于 2028）| Microsoft 20-年 PPA（$16B）| 已 64% 员工到位 |
| AWS-Talen Susquehanna | 高达 **1,920 MW** 24/7 | 进行中 | Amazon | 直接选址在核电站旁 |
| Meta 多家合作（TerraPower / Oklo / Vistra / Constellation）| **6.6 GW** 累计 | 2028-2031 | Meta | 最大单家 hyperscaler 核电承诺 |
| Google × Kairos Power | Hermes 2 50 MW → 目标 2035 累计 500 MW | 长周期 | Google | 含 SMR |
| **2026-05 行业累计已宣布** | **>9.8 GW**（13 个项目）| — | — | 每家头部 hyperscaler 至少 1 个核电协议 |

来源：[smrintel.com](https://smrintel.com/nuclear-data-center-deals/)、[Utility Dive](https://www.utilitydive.com/news/constellation-three-mile-island-nuclear-power-plant-microsoft-data-center-ppa/727652/)。

**关键判断**：**核电是最确定但最慢的路径**。重启项目 2-3 年（如 TMI），新建 SMR **至少到 2030 才能商业化**。

#### B. SMR（小型模块化反应堆）

| 公司 | 进展（2026） | 商业部署时点 |
|---|---|---|
| **NuScale (SMR)** | NRC 已认证 77 MWe 设计（2025-05）；与 TVA 协议拟部署 **6 GW** | 首座最早 2030 |
| **Holtec** | 重启 Palisades，NRC 建造许可流程 2026 启动 | 2030-2031 |
| **X-energy** | 已 NRC 认证、含 Amazon 投资 | 时间表未公开 |
| **TerraPower** | Natrium SFR；Meta 合约 | 2030+ |
| **Oklo** | Aurora SFR；Meta 合约 | 2030+ |
| **Kairos Power** | Hermes 系列；Google 合约 | 2027 起 Hermes 2 |
| 联邦支持 | DOE 2026-01 给 TVA + Holtec **$800M** | — |

来源：[Yale Clean Energy Forum](https://cleanenergyforum.yale.edu/2026/04/26/an-analysis-of-small-modular-reactors-smrs-for-commercial-electricity-generation-in-the)、[NuScale 8-K](https://www.sec.gov/Archives/edgar/data/0001822966/000182296626000052/a2026-05x07xnuscaleq1202.htm)。

**关键判断**：**SMR 是 2030+ 故事**。2026-2028 几乎不能指望 SMR 解决任何实际问题。

#### C. 天然气（最现实的中期主力）

| 数据 | 数值 |
|---|---|
| **GE Vernova 燃气轮机 backlog** | **100 GW**（vs 一季前 83 GW）；目标 2026 末 **110 GW** |
| GE Vernova Q1 2026 订单 | $18.3B（**YoY +71%**）；总积压 $163B |
| Q1 2026 数据中心相关电力设备订单 | **$2.4B 单季**（超过 2025 全年）|
| 数据中心占 GEV 100 GW backlog 的比例 | **~20%** |
| 燃气轮机交货等待时间（GEV / Siemens Energy / Mitsubishi Power 三家垄断）| **5-7 年** |
| 三家合计 backlog | **预定到 2028 之后** |

来源：[mgrid.org](https://mgrid.org/2026/04/22/ge-vernovas-gas-turbine-backlog-hits-100-gw-as-data-centers-drive-4-billion-in-q1-orders/)、[Medium / Escher Capital](https://medium.com/@escher-capital/the-5-year-turbine-wait-is-the-real-ai-energy-story-old-turbines-will-increase-demand-30-as-e9720116b86b)。

**关键判断**：**燃气轮机本身已经成为新的瓶颈**。即使决策上选燃气路径，**2026 下单的轮机要 2031-2033 才到货**。

#### D. 可再生 + 储能

- 时间表：相对快（2-3 年）
- 限制：间歇性 + 数据中心需 24/7
- 模式：**PPA + 储能 + 微电网混合**
- 投资含义：储能、可再生开发商持续受益，但单纯可再生不能解决 AI DC 的 baseload 需求

#### E. 电网升级（最容易忽略的瓶颈）

- 变压器短缺：**多年设备 backlog**
- 输电线建设：跨州输电项目通常 7-10 年
- 投资含义：电网设备公司（GE Vernova 输电业务、ABB、Hitachi Energy、Eaton、SHE 上海电气等）持续紧俏

### 2.4 关键受益方

#### 独立电力公司（直接受益）

| 公司 | 资产 | 2026 数据点 | 故事 |
|---|---|---|---|
| **Constellation (CEG)** | 美国最大核电运营商 | TMI 重启 + MS 20-年 PPA | 已被市场充分定价 |
| **Vistra (VST)** | 燃气 + 核电 + 风电组合 | Meta、Amazon 等多家合约 | 估值显著上涨 |
| **Talen Energy (TLN)** | **13.1 GW 总装机**（含 **2.2 GW 核电**）| Q1 2026 营收 **$1.13B**（YoY $390M，**+190%**）| 与 Amazon 直供模式 |
| **NextEra Energy (NEE)** | 美国最大可再生 | — | 多元化电力组合 |

#### 设备制造商（"卖铲子"的卖铲子）

| 公司 | 业务 | 信号 |
|---|---|---|
| **GE Vernova (GEV)** | 燃气轮机 + 输配电 | 100 GW backlog、Q1 +71% 订单 |
| **Siemens Energy** | 燃气轮机 + 风电 + 输配电 | backlog 同样饱和 |
| **Mitsubishi Heavy Industries** | 燃气轮机 | 三家垄断之一 |
| **Eaton** | 电力设备 + UPS | 数据中心电气直接受益 |
| **Vertiv** | 数据中心冷却 + 电源 | AI 工厂的水电气标配 |

#### SMR / 新核电 startup

| 公司 | 状态 |
|---|---|
| NuScale Power（SMR）| 已上市，PE 高 |
| Oklo（Aurora SFR）| 已上市，Sam Altman 系 |
| TerraPower（Natrium）| 非上市，Bill Gates 系 |
| X-energy | 非上市，Amazon 投资 |

#### 数据中心 REIT

| 公司 | 业务 |
|---|---|
| **Equinix (EQIX)** | 全球最大数据中心 REIT |
| **Digital Realty (DLR)** | 第二大 |
| **Iron Mountain (IRM)** | 数据中心 + 文档存储 |

#### 燃料链

| 链条 | 公司 |
|---|---|
| 核燃料：铀 | Cameco、Energy Fuels |
| 浓缩铀 | Centrus Energy |
| 天然气 | EQT、Coterra、各页岩气 |

---

## 3. 工作假设

### 假设 E1：电力瓶颈是 2026-2029 AI Capex 的主要 hard ceiling

理由：钱可以增发债 + SPV；芯片可以加台积电产能；**但电力时间常数 = 2-7 年**，且地理性集中度极高。

- **反证条件**：若 2027 H1 任何一家头部云厂商**首次因「电力可用性提升」而宣布扩大 Capex 指引**（而非削减），假设错误。

### 假设 E2：燃气是 2026-2030 主力路径；核电是 2027-2031 的故事；SMR 是 2030+ 的故事

- **反证条件**：若某 SMR 设计在 2027 末前商业化（非示范运行），假设错误。

### 假设 E3：电力瓶颈推动产业链向"电力富集地"转移

- 中东（NEOM、Abu Dhabi）、加拿大、北欧将持续吸纳增量 AI Capex
- 美国国内会从 Dominion 进一步分散到 Texas、Ohio、Iowa、Wyoming
- **反证条件**：若美国出现「联邦层面的电网快速通道」立法并 2 年内见效，假设错误。

---

## 4. 关键变量

| 变量 | 跟踪方式 | 频率 |
|---|---|---|
| PJM、ERCOT、MISO 容量拍卖结果与价格 | 各 ISO 官网 | 每年 1-2 次 |
| GE Vernova、Siemens Energy 订单/backlog | 季度财报 | 每季度 |
| 新增核电 PPA 公告 | 媒体 + 公司 IR | 持续 |
| 数据中心选址申请 vs 批准比例 | 行业媒体（DCD、DCF）| 持续 |
| 美国主要数据中心走廊电费走势 | EIA 数据 | 每月 |
| 中国「东数西算」节点新增容量 | 国家发改委披露 | 季度 |

---

## 5. 反方观点

### 反方 #1：电力会出乎意料地有弹性

- 模型推理效率改进（如稀疏化、MoE）会让单位 token 算力需求下降，间接缓解电力需求
- 比特币矿场已经迁移腾出大量电力容量
- 现有水电、地热未充分利用

### 反方 #2：电力瓶颈是「叙事制造」

- GE Vernova 等设备商有动机宣传 "瓶颈" 推动估值
- 历史上类似的「电力危机」叙事（2000、2008）最终都没成为真正约束
- 看 EIA 数据：美国整体电力消费 2024-2025 增速 ~3-5%，并未失控

### 反方 #3：科技公司自建发电会颠覆传统格局

- Meta 直接投 Oklo、TerraPower
- AWS 收购 Talen 隔壁地块
- 微软 PPA Three Mile Island
- 这些不是"购电"，是**电力业务的纵向整合**——传统 utility 估值可能不增反减

---

## 6. 当前结论（V0.1）

> 状态：初步框架。需要补充更细的地理拆分和中国维度。

**2026-06-14 中期观察**：

1. **电力是当前 AI Capex 周期真正的 hard ceiling**——比 GPU 供应、HBM 产能、土地、人才都更刚性
2. **关键时间窗口是 2026-2029**：燃气 backlog 已饱和到 2031+，核电重启在 2027-2028，SMR 在 2030+，**这中间的 3-4 年是产业链最紧张的时段**
3. **电力地理性集中** = **新的产业链卡点**。Dominion / ERCOT 等地的选址权 + 电力签约权变得跟 GPU 一样稀缺
4. **三类直接受益方**：
   - **独立电力公司**（CEG / VST / TLN）：直接卖电
   - **设备商**（GEV / Siemens Energy / Mitsubishi、Eaton、Vertiv）：5-7 年 backlog 锁定收入
   - **燃料链**（铀矿、页岩气）：底层燃料受益

5. **对 [Capex 周期](./capex-cycle) 假设的更新**：
   - 之前的假设 A1「2026 是 Capex 增速高点」**继续成立**，但**绝对额顶部可能比预期更高**——因为云厂商已经把电力签约提前到 2030+，意味着 Capex 投放节奏会被电力部署能力强行平滑
   - SPV 架构（如 Meta-Blue Owl Hyperion）的兴起本质就是**对长周期电力资产融资的应对**
6. **对 [剪刀差](./revenue-capex-gap) 的影响**：电力瓶颈会**强行延长 Capex 兑现窗口**，意味着剪刀差的「填合」时间窗也会被拉长——这对 2027-2028 上游公司是缓冲，对下游应用是利好（算力价格不会过快下降）

---

## 7. 待解决的问题

- 中国「东数西算」实际进度和电力分配
- 中东（NEOM、G42）实际部署节奏
- 美国新增传统天然气产能能否提前（页岩气产能 vs 燃气电厂建设节奏）
- 数据中心微电网（自备发电+储能）的经济性临界点
- 燃气价格波动对 AI 算力单位经济性的传导
- AI 数据中心 PUE（Power Usage Effectiveness）改善曲线

---

## 8. 链接

- 供给侧主线：[Capex 周期](./capex-cycle)（本笔记是其物理 cap）
- 兑现端：[剪刀差](./revenue-capex-gap)
- 产业链：[上游 · 算力](/industry-chain/upstream/)（待 Phase 2）
- 公司层面：未来可建 Constellation / Vistra / Talen / GE Vernova 等公司档案

---

## 9. 修订记录

| 日期 | 修订内容 | 触发因素 |
|---|---|---|
| 2026-06-11 | 创建骨架 | 项目启动 |
| 2026-06-14 | 完成第一轮研究：规模/地理瓶颈/4 类解决路径/受益方，给出 V0.1 中期观察 | Phase 1 推进 |
