# AI Code Preflight｜AI Code 部署助手

用于 Windows 的轻量 **浏览器部署预检台**，让第一次安装 Codex CLI、Claude Code 的人确认环境和接下来的操作。下载源码 ZIP 后解压，双击 `index.html`；不需要服务器、编译、管理员权限、Node、Python 或 PowerShell 脚本。

## Quick start / 使用方式

1. 打开 `index.html`。选择 Codex CLI、Claude Code 或两者。
2. 按你的 Windows 电脑实际情况手动标记环境。工具默认“未确认”，不是“未安装”。可以在普通终端先自行核对软件来源和版本，再填写：
   - PowerShell、WinGet、Git、Node.js、npm、Codex CLI、Claude Code。
   - 系统架构；不知道就保持未确认。
3. 根据清单检查已有工具、处理缺失的依赖或查看官方安装说明。
4. 可以按需导出精简状态 JSON、导出完整步骤 TXT；日后导入以前从本页导出的 JSON 可复用状态。也可导入 `tests/example-inventory.json` 看合成示例，注意这不是你的电脑。
5. 刷新或关闭页面会清空输入。需留档时请自行把精简报告保存到本地。

这不是一键安装器：页面不自动探测设备、不执行命令、不下载或安装软件、不读取密钥、不测试登录。没有已验证的 Windows 实机兼容性承诺。点击页面中的官方说明链接，才会访问相应网站。本项目独立于工具供应商，不代表其认可或背书。

## 设计原则

- **状态诚实：** 已发现仅是用户标记或导入的状态，不等同于程序可运行、已登录或通过签名验证；未发现也不代表全机没有。不确定时，先核验再考虑安装。
- **目标相符：** 只给所选 CLI 的步骤；Claude Code 路线提醒检查 Git/Git Bash。Node/npm 只在选择需要 npm 的路线时才是前置条件，不强制安装。
- **隐私优先：** 不需要 API Key；默认无安装权限、无网络 API、无遥测、CDN、外部字体和浏览器存储。私有配置、备份、原始日志、路径、用户名与自由文本都不属于导入格式。
- **最小清单：** ARM64 / x86 单独提醒先核对供应商支持。不提供不加验证的远程 PowerShell 执行命令。

仅包含本地 HTML、CSS、JavaScript 源码、维护者文档和核心测试。不附带安装包或厂商资产；不读取用户文件夹，只有用户主动选择的 JSON 文件会在浏览器内读取。不会将 JSON 上传。

## JSON 格式

```json
{
  "schema": "acd-preflight/1",
  "os": "windows",
  "arch": "x64",
  "tools": {
    "powershell": "yes", "winget": "yes", "git": "yes",
    "node": "unknown", "npm": "unknown",
    "codex": "yes", "claude": "no"
  }
}
```

架构可为 x64、arm64、x86、unknown；每个工具状态只能是 yes、no、unknown。报告必须含全部七个工具、不能附加其他字段，上限 8 KB。合成示例在 `tests/example-inventory.json`。核心兼容函数 `ACD.projectLegacy()` 支持由调用方提供常见的带 `isWindows`、`arch`、各工具 `installed` 布尔值的环境对象；输出只保留这些规范化状态，不保留路径、版本或日志。没有原生系统接口或自动检测服务。

## 测试、维护与路线图

Node 18+ 的维护者运行 `node --test tests/core.test.cjs`，不需要安装任何 npm 依赖。一般用户不需要 Node。

本版本的核心测试和实际离线页面导入/导出、清空及刷新回归已在 Linux Chromium 测通；Windows 的 Edge / Chrome 版本仍需确认。欢迎带上**合成报告**反馈安装路线中的遗漏。维护下一步是核实终端/依赖矩阵、增加实际 Windows 浏览器验收、改善无障碍与国际化。

See [CONTRIBUTING.md](CONTRIBUTING.md) and [SECURITY.md](SECURITY.md). MIT licence; see [LICENSE](LICENSE).
