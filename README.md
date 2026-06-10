# pi hehe - Desktop App

Pi Agent 的桌面客户端，基于 [pi-web](https://github.com/agegr/pi-web) 构建。

## 下载安装

### 从 GitHub Releases 下载

1. 前往 [Releases](https://github.com/Tang-hz/pi-hehe/releases) 页面
2. 下载最新的 `pi-hehe-*-win-x64.exe` 安装包
3. 运行安装程序，按提示完成安装
4. 从桌面快捷方式或开始菜单启动 "pi hehe"

### 便携版

如果不想安装，可以下载 `pi-hehe-*-portable.exe` 便携版，双击即可运行。

## 前置要求

- Windows 10/11 (64-bit)
- 已安装 [pi coding agent](https://github.com/badlogic/pi-mono) (`npm install -g @earendil-works/pi-coding-agent`)
- 已配置 API 密钥 (参考 pi 的文档)

## 功能特性

- 🖥️ 桌面应用，无需打开浏览器
- 💬 实时对话，SSE 流式输出
- 📁 会话管理，按项目目录分组
- 🔄 会话分叉和分支导航
- 🛠️ 工具面板，控制 agent 可用工具
- 🎨 深色/浅色主题切换
- 📊 Token 使用统计和上下文占用显示

## 快捷键

| 快捷键 | 功能 |
|--------|------|
| `F12` | 打开/关闭开发者工具 |
| `Ctrl+Shift+I` | 打开/关闭开发者工具 |
| `Ctrl+Enter` | 发送消息 |
| `Escape` | 中断当前操作 |

## 从源码构建

### 环境准备

- [Node.js](https://nodejs.org/) 20+
- [npm](https://www.npmjs.com/)

### 构建步骤

```bash
# 克隆仓库
git clone https://github.com/Tang-hz/pi-hehe.git
cd pi-hehe

# 安装依赖
npm install

# 开发模式运行
npm start

# 构建 Windows 安装包
npm run build
```

构建完成后，安装包位于 `dist/` 目录。

### 使用 PowerShell 构建脚本

```powershell
.\build-windows.ps1
```

## 项目结构

```
pi-hehe/
├── main.js              # Electron 主进程
├── preload.js           # 预加载脚本
├── icon.png             # 应用图标 (PNG)
├── icon.ico             # 应用图标 (Windows ICO)
├── package.json         # 项目配置和 electron-builder 配置
├── build-windows.ps1    # Windows 构建脚本
├── .github/workflows/   # GitHub Actions 自动构建
└── README.md            # 本文件
```

## 技术栈

- [Electron](https://www.electronjs.org/) - 桌面应用框架
- [pi-web](https://github.com/agegr/pi-web) - Pi Agent Web UI
- [electron-builder](https://www.electron.build/) - 应用打包工具

## 工作原理

1. 应用启动时，在随机端口启动 pi-web 的 Next.js 服务器
2. 创建 Electron 窗口，加载 `http://127.0.0.1:{port}`
3. 所有 UI 和功能逻辑完全由 pi-web 提供
4. 关闭窗口时自动停止服务器进程

## 许可证

MIT License

## 致谢

- [pi coding agent](https://github.com/badlogic/pi-mono) - 核心 Agent 引擎，由 [Mario Zechner](https://github.com/badlogic) 开发
- [pi-web](https://github.com/agegr/pi-web) - Web UI 界面，由 [Alex Yang](https://github.com/agegr) 开发
- [Claude Code Haha](https://github.com/NanmiCoder/cc-haha) - 项目结构参考
