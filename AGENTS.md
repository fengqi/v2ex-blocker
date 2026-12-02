# AGENTS.md — 开发与发布工作流

本文件面向在此仓库工作的编码代理，描述项目结构、调试方式和发布约束。README 面向用户，STORE_INFO.md 面向商店提交，两处已有的内容不再重复。

## 项目性质

Chrome MV3 扩展，纯静态文件，无构建步骤、无 npm 依赖、无框架。改动即生效，不需要编译。

## 文件职责

| 文件 | 职责 |
|---|---|
| `manifest.json` | MV3 配置；内容脚本匹配 `https://*.v2ex.com/*`（覆盖全部镜像站） |
| `content.js` | 规则解析 + 列表过滤，运行在 V2EX 页面 |
| `popup.html` / `popup.js` | 规则编辑面板，读写 `chrome.storage.sync` |
| `icons/` | 16/48/128 图标 |
| `dist/` | 打包产物，git 忽略，不提交 |

存储 key 约定：`rules`（规则文本）、`showPlaceholder`（占位条开关）。**不要改名或换 key**，会导致老用户规则丢失。

## 调试流程

1. `chrome://extensions/` → 开发者模式 → 加载已解压的扩展程序 → 选仓库根目录
2. 改 `content.js` 后：扩展卡片点「重新加载」→ 刷新 V2EX 页面
3. 改 `popup.*` 后：重新加载扩展并重开 popup
4. 控制台按 `[V2EX Blocker]` 过滤日志；无效正则会在解析时 `console.warn` 跳过
5. 验证 `parseRules` 时覆盖四种输入：关键字、`/正则/flags`、`#` 注释行、无效正则

## 发布流程（每次功能变更必须完整走一遍）

1. `manifest.json` 的 `version` 升级（补丁 +0.0.1，功能 +0.1.0）
2. 重新打包，包内**只含** `manifest.json content.js popup.html popup.js icons/`，README、STORE_INFO、dist 一律不进包：
   ```
   rm -f dist/v2ex-blocker-v旧版本.zip
   zip -r dist/v2ex-blocker-v新版本.zip manifest.json content.js popup.html popup.js icons/
   ```
3. 同步更新 `STORE_INFO.md` 顶部的版本号和上传包路径；详细描述只在用户可感知的行为变化时改
4. README 只在用户可感知的功能/用法变化时改
5. 打包后用 `unzip -p dist/xxx.zip <改动文件> | grep <新代码特征>` 确认包内容是新的

## Git 约定

- 主分支 `master`，直接提交
- commit 中文，一两句话，按功能拆分，不加 AI 署名
- 提交范围 = 本功能涉及的文件 + 同步的文档

## 代码风格

- 原生 JS（ES2020+），中文注释，注释写技术约束不写过程
- 不引入依赖、构建工具、TypeScript
- `content.js` 依赖 V2EX 全站统一模板（`.cell.item` / `a.topic-link`），镜像站通用，不要按域名写分支逻辑
