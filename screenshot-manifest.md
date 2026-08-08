# Anterview Hub 公开作品集截图清单

- 截图日期：2026-08-09（Asia/Shanghai）
- 代码基线：`3803e8b` 之后的作品集演示工作树
- 运行模式：`VITE_API_MODE=mock`
- 数据：全部为合成 fixture，不含生产用户、帖子、私信、简历、申请、密钥或管理员令牌
- 桌面采集目标视口：1600×1000；浏览器截图服务会按显示密度输出 1505×1000、1571×1044 或 1600×1063 等像素尺寸
- 移动端视口与输出：390×844；三页均验证 `scrollWidth === clientWidth === 390`

## 社区与账号

| ID | Route / state | Access persona | File | Pixel dimensions | Fixture |
|---|---|---|---|---:|---|
| C01 | `/` | visitor | `c01-community-feed.png` | 1505×1000 | synthetic community feed |
| C02 | `/community` | visitor | 与 C01 共用 | 1505×1000 | same alias route |
| C03 | `/community/boards/practice` | visitor | `c03-community-board.png` | 1505×1000 | synthetic practice board |
| C04 | `/community/posts/post-demo-agent-workflow` | visitor/member | `c04-community-post.png` | 1600×1063 | synthetic post + comments |
| C05 | C04 report dialog | active member | `c19-report-dialog.png` | 1600×1063 | synthetic report confirmation |
| C06 | `/community/users/demo-mentor` | visitor | `c06-community-profile.png` | 1505×1000 | synthetic member profile |
| C07 | `/community/rules` | visitor | `c07-community-rules.png` | 1600×1063 | static rules |
| C08 | `/community/apply` | visitor | `c08-community-apply.png` | 1505×1000 | synthetic invitation/application |
| C09 | `/interview-beta` | visitor/member | `c09-interview-beta.png` | 1505×1000 | synthetic beta access state |
| M01 | `/community/new` | active member | `c10-compose.png` | 1511×1004 | synthetic compose draft |
| M02 | `/community/saved` | active member | `c11-saved.png` | 1505×1000 | synthetic saved posts |
| M03 | `/community/messages` | active member | `c12-messages.png` | 1505×1000 | synthetic conversations |
| M04 | `/community/messages/conversation-demo-mentor` | active member | `c13-conversation.png` | 1505×1000 | synthetic direct messages |
| M05 | `/community/invitations` | active member | `c14-invitations.png` | 1505×1000 | synthetic invite relations |
| M06 | `/account` | signed-in user | `c15-account.png` | 1505×1000 | synthetic account |
| G01 | `/admin/reviews` community tab | synthetic admin | `c16-admin-reviews.png` | 1505×1000 | synthetic membership request |
| G02 | `/admin/reviews` interview tab | synthetic admin | `c17-admin-interview-access.png` | 1505×1000 | synthetic access request |
| G03 | `/admin/reviews` report tab | synthetic admin | `c18-admin-reports.png` | 1505×1000 | synthetic content report |
| A01 | `/auth` login tab | visitor | `a01-auth-login.png` | 1505×1000 | empty login form |
| A02 | `/auth` register tab | visitor | `a02-auth-register.png` | 1505×1000 | empty register form |

## AI 面试与成长治理

| ID | Route / state | Access persona | File | Pixel dimensions | Fixture |
|---|---|---|---|---:|---|
| A03 | `/about-agent` | visitor | `a03-about-agent.png` | 1600×1063 | static capability copy |
| A04 | `/setup` initial | approved demo user | `a04-setup-initial.png` | 1505×1000 | empty training input |
| A04B | `/setup` filled | approved demo user | `a05-setup-filled.png` | 1505×1000 | synthetic JD + resume |
| A05 | `/setup` role confirmation | approved demo user | `a05-role-confirmation.png` | 1505×1000 | synthetic embodied-AI role evidence |
| A06 | `/setup` analysis | approved demo user | `a06-analysis-evidence.png` | 1600×1063 | synthetic requirement evidence |
| A07 | `/plan` | approved demo user | `a07-training-plan.png` | 1600×1063 | synthetic plan + memory |
| A08 | `/interview` unanswered | approved demo user | `a08-interview-question.png` | 1571×1044 | synthetic question |
| A09 | `/interview` evaluated | approved demo user | `a09-interview-evaluation.png` | 1571×1044 | synthetic answer evaluation |
| A09B | `/interview` second question | approved demo user | `a10-interview-second-question.png` | 1571×1044 | synthetic adaptive question |
| A09C | `/interview` replanned | approved demo user | `a11-second-evaluation.png` | 1571×1044 | synthetic replan + evaluation |
| A10 | `/summary` | approved demo user | `a12-training-summary.png` | 1600×1063 | synthetic summary + memory |
| A11 | `/history` | approved demo user | `a13-history.png` | 1600×1063 | deterministic demo sessions |
| A12 | `/history?tab=favorites` | approved demo user | `a14-favorites.png` | 1505×1000 | deterministic favorites |
| A13 | `/history/demo-session-agent-solution-completed` | approved demo user | `a15-profile.png` | 1600×1063 | deterministic session archive |
| G04 | `/admin/growth` overview | synthetic admin | `a16-growth-console.png` | 1505×1000 | synthetic Worker/Canary |
| G05 | `/admin/growth` candidates | synthetic admin | `a17-growth-candidates.png` | 1505×1000 | synthetic role candidates |
| G06 | `/admin/growth` sources | synthetic admin | `a18-growth-sources.png` | 1505×1000 | synthetic knowledge sources |
| G07 | `/admin/growth` model cost | synthetic admin | `a19-growth-cost.png` | 1505×1000 | synthetic telemetry |

## 移动端

| ID | Route | File | Pixel dimensions | Overflow check |
|---|---|---|---:|---|
| MB01 | `/community` | `m01-community-feed.png` | 390×844 | pass, 390/390 |
| MB02 | `/community/posts/post-demo-agent-workflow` | `m02-community-post.png` | 390×844 | pass, 390/390 |
| MB03 | `/community/new` | `m03-community-compose.png` | 390×844 | pass, 390/390 |

## 未作为独立页面截图的状态

- AI 结构化错误不是独立 route，而是 `/setup` 或 `/interview` 的状态组件。自动化测试覆盖 `stage`、`requestId`、重试行为和禁止 Mock fallback；公开案例在质量治理章节说明这一状态，不伪造线上错误截图。
- `/community` 与 `/` 是同一 Feed 的 alias，因此共用一张视觉文件。
