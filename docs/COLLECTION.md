# 数据采集管线

采集脚本只读取大学官网，不抓第三方聚合站、不使用登录态、不绕过任何访问限制。全部脚本可重复运行，中断后从检查点继续。

## 分层

| 阶段 | 脚本 | 作用 | 输出 |
| --- | --- | --- | --- |
| 1 发现 | `scripts/collect/discover.cjs` | 从官网首页、目录种子、子域与 sitemap 找出课程详情页链接 | `data/collection/candidates.jsonl` |
| 2 核实 | `scripts/collect/fetch-detail.cjs` | 逐页访问，确认项目身份并抽取字段 | `data/collection/details.jsonl` |
| 3 合成 | `scripts/collect/build-catalog.cjs` | 去重、生成符合 schemaVersion=2 的记录 | `data/collection/catalog-additions.json` |
| 4 入库 | `scripts/collect/import-additions.cjs` | 合并进 `data/catalog.json`，保留既有 ID，重算统计 | `data/catalog.json`、`data/coverage-summary.json` |
| 5 规整 | `scripts/collect/normalise-sources.cjs` | 把 http 来源升级为 https，只升真能通的 | — |
| L 名单 | `scripts/collect/list-policy.cjs`、`build-institution-list.cjs` | 读取各校中国入学要求页并如实分类 | `data/institution-list.json` |
| 报告 | `scripts/collect/report.cjs` | 统计全部动态计算，写入文档 | `docs/DATA-EXPANSION.md` |

## 礼貌与限速

- 同一主机默认 1.2 秒一次请求（`SP_CRAWL_DELAY_MS` 可调），跨主机并发 20–24。
- 每次请求前读取并遵守 `robots.txt`；不允许时直接记录为 `robots-disallow`，不重试。
- 401/403/429 视为硬拦截：只记录一次，不做 UA 轮换、代理或验证码处理。
- 响应写入磁盘缓存 `data/collection/cache/`，重跑不重复请求。

## 检查点

- `data/collection/state.json` 记录每所机构的扫描结果；产出少于 3 条的机构会在下次运行时重试。
- `details.jsonl` 逐条同步追加，进程被强杀也不丢已核实结果。
- 重跑任意阶段都只处理未完成的条目。

## 核实口径

一条记录进入目录需要两步都成立：

1. **项目身份**：官方页面可读取，页面自身标题是硕士项目，且与目录页给出的项目名匹配。
   允许两种依据，记录在 `identityBasis`：
   - `page-heading`：页面标题本身带学位；
   - `listing-title+page-heading`：页面标题只有专业名（如 `Global Health`），学位在目录页标题（`Global Health MSc`），且页面标题高度吻合、正文仍出现硕士学位字样。
2. **字段**：只接受页面明确表述的值。学费必须有币种金额 **且** 能判断是按年还是全程；学制必须在明确标签附近；同时提供全日制与非全日制的页面不记学制。取不到就留空。

因此记录带 `verificationLevel: "identity"`：项目身份已核实，申请条件未逐项复核。这不同于原有 109 条中已完整复核的记录。

## 去重

- 键为「机构 + 规范化项目名 + 校区 + 授课模式」，**入学年份不参与**去重，不同年份不当作不同项目。
- 已存在的项目保留原 ID，收藏、比较、笔记不会失效。
- 新 ID 形如 `<机构>-<项目名 slug>`，总长不超过 80 字符。

## 已知限制

- 前端渲染的目录（多数香港、澳洲、北美站点）静态抓取拿不到逐条链接；sitemap 兜底能取到 URL，但噪音大，逐页核实后被判非项目页。
- 部分大学对自动访问返回 403，记录在报告里，不绕过。
- 认可名单多数学校不公开发布，只能登记官方页面，不能据此自动判断认可与否。
