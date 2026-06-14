---
title: 研究模板
status: drafting
created: 2026-06-11
updated: 2026-06-11
phase: meta
tags: [templates]
---

# 研究模板

## 通用 Frontmatter

每篇研究笔记开头必须有：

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

---

## 模板 A：宏观/中观研究

```markdown
# 标题

## 1. 问题陈述
要回答的核心问题、为什么重要、研究边界。

## 2. 数据现状
| 维度 | 数据 | 来源 | 日期 |

## 3. 工作假设
当前的核心判断（每条一句话讲清楚）。

## 4. 关键变量
能改变结论的最重要的 3-5 个变量，每个写明跟踪方式。

## 5. 反方观点
至少列出 2 个反对当前判断的视角及其论据。

## 6. 当前结论
带时间戳。一句话总结。

## 7. 待解决的问题
研究过程中遇到、还没搞清楚的问题。

## 8. 修订记录
| 日期 | 修订内容 | 触发因素 |
```

---

## 模板 B：公司深度研究

公司研究放在 `docs/companies/<ticker>/` 目录下，包含：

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

### `index.md` 模板

```markdown
---
title: NVIDIA (NVDA)
status: researching
created: YYYY-MM-DD
updated: YYYY-MM-DD
phase: company
tags: [semiconductors, gpu, upstream]
ticker: NVDA
market_cap: $X.X T
chain_position: 上游/GPU 设计
---

# NVIDIA (NVDA)

## 30 秒结论
一段话讲清楚：做什么、产业链位置、当前景气阶段、个人看法。

## 业务一句话
最重要的一句业务概括。

## 关键数据
| 指标 | 最新值 | 同比 | 来源 |

## 当前关注的关键变量
- ...

## 链接
- [业务拆解](./business)
- [财务质量](./financials)
- [护城河](./moat)
- [估值](./valuation)
- [关键变量](./catalysts)
```

---

## 模板 C：季度跟踪

放在 `docs/tracking/YYYY-QN/`，包含：

```
tracking/2026-Q3/
├── index.md           # 季度总览
├── retrospective.md   # 上季度判断的复盘（哪里对了、哪里错了）
├── chain-update.md    # 产业链景气位置图更新
├── indicators.md      # 关键指标的更新
└── changes.md         # 本季度调整了哪些观点
```

### 季度总览 `index.md`

```markdown
---
title: 2026 Q3 季度跟踪
status: concluded
created: YYYY-MM-DD
updated: YYYY-MM-DD
phase: tracking
tags: [quarterly]
---

# 2026 Q3 跟踪

## 本季度三件最重要的事

## 上季度判断复盘
- ✅ 对的：
- ❌ 错的：
- 🤔 待观察:

## 产业链景气位置图更新
(对比上季度的变化)

## 观点调整
| 主题 | 上季度观点 | 本季度观点 | 调整原因 |

## 下季度重点关注
```
