<!-- toolkit-charter: v1.0 -->
# 项目协作规范索引

> 本文件为规范载体唯一入口与唯一权威；规范全貌见下方索引，条文见各分册。
> 读面纪律：`history.md` / `retired.md` 属归档面，仅在审计 / 恢复时读，不在常规读面。

## 一、端清单

> 端名与任务 frontmatter `scope` 取值共用同一套词表；保留字 `index` / `common` 不得作端名。

| 端名 | 说明 |
| --- | --- |
| app | Electron 桌面客户端（主进程 + 渲染进程） |

## 二、索引

| ID | 规则 | 当前语义 | 归属 | 单一事实源 |
| --- | --- | --- | --- | --- |
| C-1 | 任务区不出现外部仓库实名 | 写 `.tasks/` 文本时：指称外部仓库一律用通用措辞（接入方仓库 / 被参考仓库），不写实名 | common | [common.md](./common.md) |
| C-2 | 路径书写与归档归一 | 写仓库引用时：用仓库根相对路径；任务进行中可留本机资源路径，归档时归一为 `<本机>/…`、`~/` 或 `%USERPROFILE%` | common | [common.md](./common.md) |
| C-3 | 业务前缀统一为 fx | 写业务前缀时：令牌 `--fx-*`/`$fx-*`、类名 `.fx-*`、分区名 `fx-<用途>`；运行时选择器字符串与类名同源同步 | common | [common.md](./common.md) |
| C-4 | 用例集中在 src/__tests__ | 放测试文件时：统一放 `src/__tests__/`、按被测模块命名，`vitest include` 只覆盖该目录，业务 tsconfig 排除之 | common | [common.md](./common.md) |
| C-5 | 多系统基线 | 写平台相关代码时：平台差异只进适配层，业务逻辑不出现 `process.platform` 分支；三平台构建各有 CI job | common | [common.md](./common.md)、CI 矩阵 |
| C-6 | 发版链路 | 发版时：变更说明 → 版本 → 更新日志 → 标签 → 发布；发布不可逆逐次授权，版本与 CHANGELOG 由 `check-release-sync` 守护 | common | [common.md](./common.md)、`scripts/check-release-sync.mjs` |
| C-7 | 迁移备份 | 改动旧数据目录迁移时：先备份、失败回退、可按清单恢复；迁移用例在 `src/__tests__/config.test.ts` | common | [common.md](./common.md) |
| C-8 | 构建触发面 | 改 `verify` 时：只改文档 / 测试 / 变更集则跳过构建；产物缺失或有未跟踪文件时强制构建 | common | [common.md](./common.md)、`scripts/verify.mjs` |
| C-9 | 发版入口与派生 | 发版时：入口、派生同步与门禁以 AGENTS.md「本仓发版入口与派生」节为单一真源，技能与工具按此读取，不另写命令 | common | [AGENTS.md](../../AGENTS.md) |
| C-10 | 首屏不闪烁 | 写渲染进程首屏时：能预先算出的结构与状态在首次绘制前就位，客户端只兜底动态内容；细则见概念「首屏不闪烁」 | common | [common.md](./common.md) |
| C-11 | 发布面边界 | 写变更集与发布说明时：用户可见变化进用户分组，本仓开发侧变化进主日志维护者分组，不混入用户条目；两层均保留具体变化与可验证数据，只限制无价值内部信息；细则见概念「发布面边界」 | common | [common.md](./common.md) |

## 三、用法说明

- **载体形态**：本项目采用「条文式」（条文在本载体分册；分册按需创建，本载体不复制）。
- **本项目约定**：单端项目（`scope` 取值 `app`）；规范确立后按其归属落 `common.md` 或端分册。
- **读写与维护**：读面与读写判定、写入归属、语义修订与退休流程一律见全局技能 `fxri-plan-task` 的 charter-spec，本载体不另述。
