# Anterview Hub 页面与截图状态清单

基线日期：2026-08-09。所有截图必须使用本地 `VITE_API_MODE=mock` 与合成数据；桌面宽度至少 1600px，移动端固定 390px。`/` 与 `/community` 是同一社区 Feed 的两个入口，但都在 manifest 中保留。

## 访问口径

- **公开**：未登录可阅读。
- **登录**：`ProtectedRoute` 检查本地账号状态。
- **社区成员**：后端写接口进一步要求 active membership。
- **AI 内测**：登录且 `/api/community/me` 返回 `interviewAccess.status=approved`。
- **管理员**：前端登录门禁 + 后端 `ADMIN_EMAILS` 权限；本地作品集使用合成管理员状态。

## 正式路由

| ID | Route / state | 访问 | 页面与任务 | 截图要求 |
|---|---|---|---|---|
| C01 | `/` | 公开 | 社区默认 Feed | 最新排序、板块导航、合成帖子 |
| C02 | `/community` | 公开 | 社区显式入口，与 C01 alias | 可与 C01 共用视觉文件，manifest 单独映射 |
| C03 | `/community/boards/practice` | 公开 | 单板块 Feed | 板块说明、帖子列表 |
| C04 | `/community/posts/post-demo-agent-workflow` | 公开/成员互动 | 帖子详情 | 正文、标签、两级评论、互动栏 |
| C05 | 同 C04，举报弹窗 | 成员 | 举报前确认 | 原因、说明、确认项 |
| C06 | `/community/users/demo-mentor` | 公开 | 成员主页 | 公开资料、关注数据、帖子列表 |
| C07 | `/community/rules` | 公开 | 社区规则 | full-page |
| C08 | `/community/apply` | 公开/登录 | 邀请码与加入申请 | 邀请码输入、背景申请 |
| C09 | `/interview-beta` | 公开/登录 | AI 面试内测说明 | 资格边界与申请入口 |
| M01 | `/community/new` | 登录+active | 富文本发帖 | 标题、板块、编辑器、标签、匿名、附件区 |
| M02 | `/community/saved` | 登录 | 帖子收藏 | populated 列表 |
| M03 | `/community/messages` | 登录 | 私信会话列表 | 会话、未读数 |
| M04 | `/community/messages/conversation-demo-mentor` | 登录 | 私信对话 | 双向合成消息与输入区 |
| M05 | `/community/invitations` | 登录+active | 邀请与审核 | 邀请码、待审核申请 |
| M06 | `/account` | 登录 | 账号中心 | 合成账号与入口 |
| G01 | `/admin/reviews` 社区申请 | 管理员 | 社区申请审核 | 申请背景、备注与动作 |
| G02 | `/admin/reviews` AI 内测 | 管理员 | 面试资格审核 | 原因、备注与动作 |
| G03 | `/admin/reviews` 举报 | 管理员 | 举报处置 | 目标快照、规则、动作 |
| A01 | `/auth` 登录 | 公开 | 账号登录 | 登录 tab |
| A02 | `/auth` 注册 | 公开 | 账号注册 | 注册 tab |
| A03 | `/about-agent` | 公开 | Agent 产品说明 | 产品闭环与能力说明 |
| A04 | `/setup` 初始 | AI 内测 | 输入岗位/JD/简历 | 初始输入页 |
| A05 | `/setup` 岗位确认 | AI 内测 | 陌生岗位来源确认 | 临时画像、来源、不确定项、确认门禁 |
| A06 | `/setup` 证据矩阵 | AI 内测 | JD/简历诊断 | 匹配度、证据等级、缺口、追问；full-page |
| A07 | `/plan` | AI 内测 | 训练计划 | 目标、Memory、能力绑定、题序和编排理由 |
| A08 | `/interview` 待回答 | AI 内测 | 动态问题 | Agent briefing、问题、回答输入 |
| A09 | `/interview` 已评估 | AI 内测 | 逐题评分 | grounded/hypothetical、改进与下一步 |
| A10 | `/summary` | AI 内测 | 训练总结 | 五维能力、逐题 takeaway、下轮建议；full-page |
| A11 | `/history` | AI 内测 | 训练历史 | 搜索、筛选、会话列表 |
| A12 | `/history?tab=favorites` | AI 内测 | 收藏题库 | populated 收藏题 |
| A13 | `/history/demo-session-agent-solution-completed` | AI 内测 | 单轮详情 | 快照、总结、逐题 QA；full-page |
| G04 | `/admin/growth` 总览 | 管理员 | 成长治理 | 运行、版本与 Canary |
| G05 | `/admin/growth` 岗位候选 | 管理员 | 候选治理 | readiness 与人工动作 |
| G06 | `/admin/growth` 来源 | 管理员 | 知识来源 | 来源、可信等级、刷新状态 |
| G07 | `/admin/growth` 模型 | 管理员 | 模型遥测 | stage、调用、Token、延迟、失败率 |
| R01 | AI 结构化错误 | AI 内测 | 显式失败与恢复 | stage、requestId、重试，不显示 Mock |

## 移动端补充

| ID | Route | Viewport | 检查 |
|---|---|---:|---|
| MB01 | `/community` | 390×844 | Feed、导航、无横向溢出 |
| MB02 | `/community/posts/post-demo-agent-workflow` | 390×844 | 正文、评论与操作不重叠 |
| MB03 | `/community/new` | 390×844 | 编辑器工具栏、粘贴图片与发布控制不溢出 |

## API 依赖摘要

- 社区读取/互动：`src/services/community/api.ts`；本地合成适配：`mockCommunityApi.ts`。
- 账号、历史、记忆与收藏：`src/services/persistence/api.ts`；本地合成适配：`demoAuth.ts`、`demoPersistence.ts`。
- 岗位：`src/services/roles/api.ts`；本地合成适配：`mockRoleApi.ts`。
- 五阶段模型调用：`src/services/api/`；本地模型响应：`mockHandlers.ts` 与 `mockAgent.ts`。
- 管理审核：`src/services/admin/reviewsApi.ts`；本地合成适配：`mockReviewsApi.ts`。
- 成长控制台：`src/services/admin/api.ts`；本地合成数据：`mockGrowthDashboard.ts`。

## 截图 manifest 必填字段

每条记录包含：`id`、`route`、`state`、`access persona`、`synthetic fixture`、`viewport`、`pixel dimensions`、`capture date`、`source commit`。每张页面图标题或 caption 标记“演示数据”。

