# Anterview Hub 公开作品集能力审计

审计日期：2026-08-09（Asia/Shanghai）  
用途：约束公开作品集中的功能、技术与成熟度表述。  
口径：`implemented` 表示真实代码路径存在；`tested` 表示自动化测试直接覆盖；`production-config-dependent` 表示仍依赖部署、凭据或外部服务；`design-only` 表示不能作为当前已交付能力宣传。

## 1. 产品定义

Anterview Hub 由两条互补产品链路构成：

1. **AI 面试 Agent**：帮助求职者把目标岗位与自身经历转化为可验证的训练计划，并通过动态出题、回答评估和长期记忆形成多轮训练闭环。
2. **PM 求职社区**：承接公开经验浏览、成员内容供给、互动、邀请与人工治理，形成“社群获客 -> Agent 训练 -> 经验沉淀 -> 同行反馈”的产品闭环。

用户提供的运营口径为社区冷启动阶段 DAU 20+，截至 2026-08-09；该数字不是仓库埋点独立测得的数据。

## 2. AI 面试 Agent 能力账本

| 能力 | 成熟度 | 当前事实与公开表述边界 | 代码证据 |
|---|---|---|---|
| 登录与 AI 内测门禁 | implemented + tested | 前端路由与后端接口双层检查；社区账号不自动获得面试权限 | `src/components/InterviewProtectedRoute.tsx`、`backend/src/security/accessPolicy.ts` |
| 9 类岗位种子体系 | implemented + tested | 稳定大类不是完整岗位目录；动态岗位原型用于扩展 | `backend/src/roles/catalog.ts`、`backend/src/roles/types.ts` |
| 岗位识别 | implemented + tested | 规则与 alias 优先，必要时使用 1024 维向量；不是每次都调用生成模型 | `backend/src/roles/roleResolver.ts`、`backend/src/roles/roleRepository.ts` |
| 陌生岗位发现 | implemented + tested + production-config-dependent | 通过 Responses web search 获取来源并生成临时画像；必须由用户确认；当前只证明 URL provenance，不宣称逐页正文 extractor 验证 | `backend/src/roles/roleDiscovery.ts`、`src/components/pages/InputAnalysisPage.tsx` |
| JD / 简历证据矩阵 | implemented + tested + production-config-dependent | 3-8 条加权要求；简历引用必须是原文子串；匹配分由证据等级确定性重算 | `src/services/api/validators.ts`、`src/services/api/responseMappers.ts` |
| 训练策略与计划 | implemented + partly tested + production-config-dependent | 在广覆盖、技术深挖、ownership、商业化、压力、弱点修复之间选择；首轮建立基线 | `src/agent/strategy/`、`src/agent/orchestrator/sessionOrchestrator.ts` |
| 动态出题与预取 | implemented + tested + production-config-dependent | 每题结合岗位蓝图、候选信号、历史弱点；同题请求去重，预取失败显式暴露 | `src/agent/orchestrator/interviewLoop.ts`、`src/agent/reflection/questionCritic.ts` |
| 第 2-3 题中途重规划 | implemented | 根据连续低分、重复问题或意外强项调整焦点、难度和剩余题序 | `src/agent/orchestrator/adaptiveReplan.ts` |
| 动态多轮追问 | design-only | 数据结构与 Prompt 已预留，但当前执行开关关闭；作品集不得称已上线 | `src/agent/orchestrator/followUpDecision.ts` |
| Grounded 回答评估 | implemented + tested + production-config-dependent | 区分 `candidate_grounded` 与 `hypothetical`；校验数字、ownership 与 unsupported claims | `src/services/api/validators.ts`、`src/services/api/llm/remote/interviewEvaluateRemote.ts` |
| 训练总结 | implemented + partly tested + production-config-dependent | 要求五维拆解与逐题 takeaway 数量一致；Critic 未通过则失败 | `src/agent/reflection/summaryCritic.ts`、`src/components/pages/SummaryPage.tsx` |
| 长期记忆 | implemented + partly tested | Profile / Event / Evidence 三层；当前 local-first、服务端 best-effort，不能宣称强一致 | `src/agent/memory/`、`backend/prisma/schema.prisma` |
| 历史与收藏题库 | implemented + partly tested | 会话、QA、收藏存在；服务端历史查询对部分 Agent 决策字段的 round-trip 仍不完整 | `src/components/pages/SessionHistoryPage.tsx`、`backend/src/repositories.ts` |
| 模型网关 | implemented + tested + production-config-dependent | 浏览器不持有模型密钥；服务端按 stage 覆盖客户端模型、Token、temperature 与 thinking | `backend/src/llm/modelGateway.ts`、`backend/src/llm/modelPolicy.ts` |
| 模型遥测 | implemented + tested | 记录 stage、模型、Token、延迟与失败码，不保存 Prompt/Response 正文 | `backend/src/llm/modelTelemetry.ts`、`backend/prisma/schema.prisma` |
| 动态岗位成长 | implemented + tested + production-config-dependent | 自动到候选、评测与 10% Canary；正式激活和回滚由管理员执行 | `backend/src/roles/promotionGate.ts`、`backend/src/admin/growthAdmin.ts` |
| 知识与 Prompt Worker | implemented + tested + production-config-dependent | 每日/周度任务、启动补跑、数据库锁与运行记录存在；本次未证明生产 Worker 在线 | `backend/src/knowledge/worker.ts`、`backend/src/knowledge/growthRunner.ts` |

## 3. 八阶段 Agent 契约

八阶段是产品状态机，不等于八次模型调用。阶段 3 与阶段 4 共用 `analyze_job`；核心模型网关共有五个 LLM stage，岗位搜索是独立链路。

| 阶段 | 主要输入 | Model / Tool | 输出与门禁 | 失败策略 |
|---|---|---|---|---|
| 1. `resolve_role` | 岗位名、公司、JD | 规则、alias、Embedding | 匹配状态、覆盖率、缺失能力 | 向量失败可进入发现；不生成通用答案 |
| 2. `search_role` / `confirm_role` | 去隐私的岗位、公司、JD | Qwen Flash Responses web search | 临时岗位画像、来源、不确定项；用户确认 | 无来源、搜索失败、Schema 错误显式返回 |
| 3. `analyze_job` | JD、简历、岗位画像 | Qwen Flash + Schema | 加权 requirement evidence | 引用不在简历原文时删除并降级 |
| 4. 能力诊断 | 阶段 3 同一响应 | 确定性 mapper | 优势、风险、能力差距、重算匹配分 | 不采信模型自报匹配分 |
| 5. `plan_session` | 分析、focus、长期画像 | Qwen Flash + strategy policy + Critic | 目标、题序、能力绑定、编排理由 | Remote Critic 失败即报错，不返 Mock |
| 6. `interview_ask` | 计划、历史表现、弱点 | Qwen Flash + binding validator | 单题、验证目标、难度、why-now | 预取失败保留真实错误；不返回规则题 |
| 7. `interview_evaluate` | 问题、回答、JD、简历 | Qwen Flash judge + grounding validator | 分数、问题、建议、事实边界、memory patch | 一次严格 Schema repair 后失败 |
| 8. `session_summary` | 全部 QA 与评估 | Qwen Flash judge + Summary Critic | 五维报告、下轮重点、Profile patch | 数据不完整不生成报告 |

## 4. 当前模型与成本控制

当前默认 primary、judge 和 role discovery 均为 `qwen3.7-flash-2026-07-15`，Embedding 为 `text-embedding-v4`、1024 维。代码保留 primary / judge 逻辑分层，但当前并未使用 Plus / Max 双模型。

| Stage | Max tokens | Timeout | Temperature | Thinking |
|---|---:|---:|---:|---|
| `analyze_job` | 3500 | 60s | 0.20 | off |
| `plan_session` | 2500 | 60s | 0.20 | off |
| `interview_ask` | 1600 | 45s | 0.25 | off |
| `interview_evaluate` | 3000 | 90s | 0.10 | off |
| `session_summary` | 4000 | 90s | 0.15 | off |

成本与稳定性约束包括：服务端 stage 强制路由、上游总并发 4、网络/429/5xx 的 500ms/1500ms 退避、Schema 修复与 transient retry 分层、请求级模型遥测。分层重试意味着极端 Schema 场景可能产生多次上游尝试，不能笼统表述为“整条链路最多重试两次”。

## 5. 模型准确性与风险治理

1. **输入证据化**：JD 要求必须绑定简历原文，`none` 不计分。
2. **输出结构化**：五个核心阶段都有 Schema 与字段级 validator。
3. **能力绑定**：问题绑定实际 competency 与 question blueprint，不能凭空发明 ID。
4. **事实边界**：示范答案区分候选人事实与假设方案；数字和 ownership 必须有依据。
5. **Critic**：计划、问题与总结各有质量检查；Remote 模式失败不自动切 Mock。
6. **显式失败**：错误携带 stage、code、retryable、requestId，页面保留上下文并允许重试。
7. **网页不可信**：清理脚本、HTML 与 Prompt Injection 语句；搜索不发送简历与个人联系方式。
8. **版本可追溯**：问题、会话、评测可关联岗位、Taxonomy、知识快照与 Prompt policy 版本。

边界：这些机制降低幻觉风险，不等于模型回答“绝对准确”；真实准确率仍需要持续黄金集、线上行为和人工抽检共同验证。

## 6. 社区能力账本

| 能力 | 成熟度 | 当前事实与公开表述边界 | 代码证据 |
|---|---|---|---|
| 公开浏览与板块 | implemented + tested | 游客可读；当前生产 schema/migration 为 6 个可见主题板块；本地作品集 fixture 为 3 个演示板块 | `backend/src/community/routes.ts`、`backend/prisma/migrations/20260729194000_consolidate_community_boards/` |
| 发帖与富文本 | implemented + tested | 活跃会员可实名/匿名发布，支持 Tiptap 富文本、外链、标签、内联图和附件 | `src/components/pages/community/CommunityComposePage.tsx`、`backend/src/community/richContent.ts` |
| 评论与互动 | implemented + tested | 两级评论、帖子/评论有用、帖子/评论收藏、帖子/成员关注 | `backend/src/community/repository.ts`、`backend/src/community/routes.ts` |
| 收藏与个人内容 | implemented + partly tested | 收藏帖子列表存在；评论收藏无独立列表；收藏页卡片上的互动操作尚不完整 | `src/components/pages/community/CommunitySavedPage.tsx` |
| 通知 | implemented | 评论、回复、有用、收藏通知；best-effort，缺少 outbox 重试 | `backend/src/community/notificationService.ts` |
| 私信 | implemented + tested | 成员站内私信、参与者权限与轮询；不宣称端到端加密或完整反骚扰治理 | `backend/src/community/repository.ts`、`src/components/pages/community/CommunityThreadPage.tsx` |
| 邀请与加入 | implemented + tested | 普通邀请码、冷却期、邀请人审核、创始人直通邀请码 | `backend/src/community/membership.ts`、`backend/src/community/founderRegistration.ts` |
| 举报与人工审核 | implemented + tested | 保存目标快照；管理员驳回或隐藏/阻断；单次举报不自动封禁 | `backend/src/community/reportReview.ts`、`src/components/pages/AdminReviewsPage.tsx` |
| 匿名可追溯 | partly implemented + tested | 公开 serializer 不返回真实用户 ID，数据层保留作者关系；自动处罚与邀请链连坐未完成 | `backend/src/community/policy.ts`、`backend/src/community/repository.ts` |
| 附件安全 | implemented + tested + production-config-dependent | 私有签名上传、所有权/配额、MIME 检测、图像重编码、ClamAV 接口和短时下载；生产 Scanner/Storage 本次未验证 | `backend/src/community/uploads.ts`、`backend/src/community/attachmentProcessing.ts` |
| 制裁与申诉 | design-only | Prisma 实体存在，暂无完整 route/service/UI | `backend/prisma/schema.prisma` |
| 内容编辑/删除 | absent | 当前无用户级帖子/评论编辑删除 API | `backend/src/community/routes.ts` |

## 7. 社区风险边界

- 帖子独立外链目前只做 URL 形状校验，未像富文本链接一样严格限制 HTTP(S)；公开作品集不把“外链安全”列为已完成能力。
- 邀请人审核路径对 suspended/revoked/frozen 状态的复核仍需加强。
- `trust` scanner 是显式部署例外，会以“未扫描”标签放行；生产附件安全只能在 ClamAV 与 Storage 配置完成并实际验证后成立。
- 自动处罚、申诉与邀请链冻结尚未形成完整业务闭环；社区规则中的相关描述属于目标治理机制。
- 私信为普通站内消息，不宣称加密通信；举报、拉黑和会话关闭仍是后续能力。

## 8. 工程架构与量化证据

| 层 | 当前事实 |
|---|---|
| 前端 | React 18.3.1、Vite 6.4.3、React Router 7.18.2、Tailwind 4.1.12、Tiptap 3.29.2、pdfjs-dist 5.6.205 |
| 后端 | Fastify 5.10、Prisma 5.22、Zod 3.25、Sharp 0.35、file-type 21.3 |
| 数据 | PostgreSQL / Supabase；44 Prisma models；pgvector 1024 维索引 |
| 接口 | 当前静态定义 83 个 HTTP method + path，不等于 83 个均已生产 E2E |
| 部署形态 | React SPA + same-origin API；Fastify :4000；PM2 定义 API 与 Knowledge Worker；Nginx/P1 反代来自部署文档与既往发布记录 |
| 构建安全 | 生产资产检查 `localhost:4000` 与 mock 字面量；发布脚本先放 assets、最后替换 `index.html`，降低旧页面 chunk 失效风险 |
| 测试 | 最终作品集交付时以 `verification-report.md` 的本次完整命令结果为准，不把单元测试数量解释为线上 SLA 或模型准确率 |

## 9. 不得夸大的公开声明

- 不称当前使用 Qwen Plus/Max、DeepSeek 双模型或多模态简历模型。
- 不称动态多轮追问已经上线。
- 不称陌生岗位网页正文均被 extractor 逐句验证。
- 不称 AI 会自动发布新岗位、覆盖生产 Prompt 或无人监管正式激活。
- 不称 Memory 与会话服务端强一致。
- 不称社区已有完整处罚、申诉、连坐和附件生产安全闭环。
- 不称测试通过等于生产可用、模型准确率或线上 SLA。
- 不读取或展示生产用户、帖子、私信、申请、简历、密钥或管理员令牌。

