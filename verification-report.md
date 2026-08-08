# Anterview Hub 公开作品集验证报告

验证日期：2026-08-09（Asia/Shanghai）

## 1. 代码与演示数据审查

- AI 面试与社区能力分别完成代码审计，结论记录在 `capability-audit.md`。
- 页面、访问身份和截图状态记录在 `route-inventory.md` 与 `screenshot-manifest.md`。
- 两个独立复核任务均为 PASS：作品集持久化演示 0 finding；社区与审核演示 0 blocker。
- Mock 数据使用独立 `anterview_portfolio_demo_` 命名空间；reset 会清除用户在演示中产生的变更并恢复固定 seed。
- 公开材料未读取生产用户、帖子、私信、申请、简历、密钥或管理员令牌。

## 2. 自动化验证

| Command | Result |
|---|---|
| `npm test` | PASS，74 files / 396 tests |
| `npm run build` | PASS，1790 modules；production endpoint safety check PASS |
| `cd backend && npm test` | PASS，40 files / 284 tests |
| `cd backend && npm run type-check && npm run build` | PASS |
| `git diff --check` | PASS |

验证过程中修复了一个原有随机测试：当生成密码本身以 `X` 结尾时，测试将末位替换为 `X`，导致“不同密码”实际相同。现在测试会在 `X` / `Y` 中选择一个必然不同的替换字符。

## 3. 浏览器产品链路

使用 Codex in-app Browser、`VITE_API_MODE=mock` 与合成账号完成：

1. 公开社区 Feed、板块、帖子、成员主页、规则、申请和 AI 内测边界。
2. 登录后发布、收藏、私信、邀请、账户、社区申请审核、AI 权限审核和举报审核。
3. 举报确认弹窗：分类、说明、非恶意确认和人工审核提示。
4. AI 面试：登录 -> 岗位/JD/简历 -> 陌生岗位来源确认 -> 证据矩阵 -> 训练计划 -> 两题作答与评估 -> 中途重规划 -> 训练总结 -> 历史与收藏。
5. Agent 成长控制台：总览、岗位候选、知识来源和模型成本。

共保存 40 张产品页面截图。桌面目标视口为 1600×1000；移动端检查 `/community`、帖子详情和发布页，三页均满足 `scrollWidth === clientWidth === 390`。

## 4. 作品集 HTML

- 30 秒摘要、6 个主章节与完整页面附录；目录压缩为 7 项。
- 主文保留 11 张关键产品截图和 2 张架构图，附录保留全部 40 张页面截图。
- 桌面 1600px：无横向溢出；本地资源无缺失。
- 移动 390px：无横向溢出；本地图片无加载失败。
- 原图 Lightbox：打开、关闭和焦点返回通过。
- 视觉采用速读型案例文档系统：首屏展示定位、角色与四项证据；每章先给核心结论，再给决策和页面证据。
- 白底、黑灰文字、细线、编号和有限暗红批注；没有营销式渐变、光效或卡片堆叠。

## 5. PDF

- 文件：`output/pdf/anterview-hub-portfolio.pdf`
- 可独立发送副本：`portfolio/anterview-hub-portfolio.pdf`（非软链接，移动整个 `portfolio/` 目录仍可打开）。
- A4 portrait，13 pages，tagged PDF，约 3.8 MB。
- 使用 Headless Chrome 从同一 HTML 打印，避免 HTML / PDF 内容漂移。
- 使用 Poppler 渲染全部页面并检查 contact sheet；另抽查封面、核心流程、训练报告、成长治理、社区审核、技术架构和页面索引。
- 打印验收发现 Headless Chrome 的中文字体回退和 CSS Grid 会导致文字缺失；打印样式改为宋体优先与 Flex 布局后重新输出并逐页复验。

## 6. 公开表述边界

- DAU 20+ 是作者提供的冷启动运营口径，截至 2026-08-09，不是仓库埋点独立测得。
- 当前 primary、judge、role discovery 都是 `qwen3.7-flash-2026-07-15`；Embedding 为 `text-embedding-v4` 1024 维。
- 动态追问执行开关未开启；当前已实现按题动态生成、预取和中途重规划。
- Memory 是 local-first / server best-effort，不宣称跨设备强一致。
- 社区处罚、申诉、自动邀请链冻结与生产附件 Scanner 仍需继续完善或验证。
- 本次验证证明本地合成 Demo、自动化测试与构建结果，不把它解释为线上 SLA 或模型绝对准确率。
