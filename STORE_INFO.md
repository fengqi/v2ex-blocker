# Chrome Web Store 提交信息

## 基本信息

| 项目 | 内容 |
|---|---|
| 名称 | V2EX Blocker |
| 版本 | 1.2.1 |
| 类别 | 工具（Productivity / Tools） |
| 语言 | 中文（简体） |
| 上传包 | dist/v2ex-blocker-v1.2.1.zip |

## 简短描述（Short description，132 字符以内）

```
屏蔽 V2EX 上包含指定关键字或正则的帖子。
```

## 详细描述（Detailed description）

```
V2EX Blocker 帮你过滤 V2EX（www.v2ex.com）主题列表中不感兴趣的内容。

功能：
- 按关键字屏蔽：标题包含关键字（不区分大小写）的帖子自动隐藏
- 按正则屏蔽：支持 /pattern/flags 语法的 JavaScript 正则表达式
- 多条规则：一行一条，数量不限，# 开头的行作为注释
- 误屏蔽核对（可选）：开启后在被屏蔽帖子的原位置显示占位条（标题 + 命中规则），点击可临时恢复显示；默认关闭，保持列表干净
- 规则同步：通过 chrome.storage.sync 在登录同一账号的设备间同步

使用：点击工具栏图标即可编辑规则，保存后刷新 V2EX 页面生效。

本扩展不收集、不上传任何个人数据。
```

## 单一用途说明（Single purpose）

```
本扩展的唯一用途是在 V2EX 网站上按用户配置的关键字或正则规则隐藏不感兴趣的帖子列表项。
```

## 权限说明（Permission justification）

### storage

```
用于在本地保存用户配置的屏蔽规则（关键字/正则），并借助 Chrome 同步在用户登录的设备间保持规则一致。不用于收集任何用户数据。
```

### Host permissions / content_scripts 匹配（https://*.v2ex.com/*）

```
内容脚本仅注入 v2ex.com 及其子域名（如 www、us、global 等镜像站），用于读取主题列表条目的标题文本并按用户规则隐藏匹配的条目。不修改、不上传页面数据。
```

## 隐私政策

扩展不收集任何用户数据（Remote code: No；Data usage: 不收集、不传输、不出售）。
若商店审核要求提供隐私政策 URL，可使用仓库 README 的「隐私」章节页面：
`https://github.com/fengqi/v2ex-blocker#隐私`

## 提交清单

- [x] 图标 16/48/128（icons/）
- [x] manifest_version 3
- [x] 无远程代码、无外部 CDN 依赖
- [x] ZIP 包仅包含扩展运行所需文件（manifest.json、content.js、popup.html、popup.js、icons/）
- [ ] 商店素材：128x128 store icon、440x280 宣传图（需自行截屏制作）
- [ ] 截图 1~5 张（建议：V2EX 列表屏蔽效果、popup 规则编辑界面）
