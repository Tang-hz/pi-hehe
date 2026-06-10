# pi hehe

<p align="center">
  <img src="icon.png" alt="pi hehe" width="128">
</p>

<div align="center">

[![GitHub Stars](https://img.shields.io/github/stars/Tang-hz/pi-hehe?style=social)](https://github.com/Tang-hz/pi-hehe/stargazers)
[![GitHub Forks](https://img.shields.io/github/forks/Tang-hz/pi-hehe?style=social)](https://github.com/Tang-hz/pi-hehe/network/members)
[![License](https://img.shields.io/github/license/Tang-hz/pi-hehe)](https://github.com/Tang-hz/pi-hehe/blob/main/LICENSE)

</div>

pi hehe 是 [pi coding agent](https://github.com/badlogic/pi-mono) 的桌面客户端，基于 [pi-web](https://github.com/agegr/pi-web) 构建。双击图标即可使用，无需命令行操作。

<p align="center">
  <a href="#下载安装">下载安装</a> · <a href="#功能特性">功能特性</a> · <a href="#从源码构建">从源码构建</a> · <a href="#致谢">致谢</a>
</p>

---

## 下载安装

### 从 GitHub Releases 下载

1. 前往 [Releases](https://github.com/Tang-hz/pi-hehe/releases) 页面
2. 下载最新的 `pi-hehe-*-win-x64.exe` 安装包
3. 运行安装程序，按提示完成安装
4. 从桌面快捷方式或开始菜单启动 "pi hehe"

### 便携版

如果不想安装，可以下载 `pi-hehe-*-portable.exe` 便携版，双击即可运行。

### 前置要求

- Windows 10/11 (64-bit)
- 已安装 [pi coding agent](https://github.com/badlogic/pi-mono) (`npm install -g @earendil-works/pi-coding-agent`)
- 已配置 API 密钥（参考 pi 的文档）

---

## 功能特性

- 🖥️ **桌面应用** — 双击图标即可使用，无需打开浏览器
- 💬 **实时对话** — SSE 流式输出，实时查看 agent 响应
- 📁 **会话管理** — 按项目目录分组，支持会话搜索
- 🔄 **会话分叉** — 从任意消息创建新会话分支
- 🌿 **分支导航** — 可视化切换同一会话内的不同分支
- 🛠️ **工具面板** — 控制 agent 可使用的工具
- 🎨 **主题切换** — 深色/浅色主题，支持 View Transition 动画
- 📊 **Token 统计** — 实时显示 token 使用量和上下文占用

---

## 快捷键

| 快捷键 | 功能 |
|--------|------|
| `F12` | 打开/关闭开发者工具 |
| `Ctrl+Shift+I` | 打开/关闭开发者工具 |
| `Ctrl+Enter` | 发送消息 |
| `Escape` | 中断当前操作 |

---

## 从源码构建

### 环境准备

- [Node.js](https://nodejs.org/) 20+
- [npm](https://www.npmjs.com/)
- 已全局安装 pi-web: `npm install -g @agegr/pi-web`

### 构建步骤

```bash
# 克隆仓库
git clone https://github.com/Tang-hz/pi-hehe.git
cd pi-hehe

# 启动应用
npx electron .
```

---

## 项目结构

```
pi-hehe/
├── main.js              # Electron 主进程（启动 pi-web 服务器 + 创建窗口）
├── preload.js           # 预加载脚本
├── icon.png             # 应用图标 (PNG)
├── icon.ico             # 应用图标 (Windows ICO)
├── start.bat            # 启动脚本（双击即可运行）
├── package.json         # 项目配置
└── README.md            # 本文件
```

---

## 技术栈

| 组件 | 技术 |
|------|------|
| 桌面框架 | [Electron](https://www.electronjs.org/) |
| Web UI | [pi-web](https://github.com/agegr/pi-web) (Next.js 16 + React 19) |
| Agent 引擎 | [pi coding agent](https://github.com/badlogic/pi-mono) |

---

## 工作原理

```
双击图标
    ↓
Electron 启动
    ↓
查找已安装的 pi-web (全局 npm 模块)
    ↓
在随机端口启动 Next.js 服务器
    ↓
创建 Electron 窗口 → 加载 http://127.0.0.1:{port}
    ↓
用户通过浏览器界面与 pi agent 交互
    ↓
关闭窗口 → 自动停止服务器
```

---

## 致谢

本项目基于以下优秀的开源项目构建：

| 项目 | 作者 | 说明 |
|------|------|------|
| [pi-web](https://github.com/agegr/pi-web) | [Alex Yang (@agegr)](https://github.com/agegr) 等 | Web UI 界面，提供完整的会话管理和交互体验 |
| [pi coding agent](https://github.com/badlogic/pi-mono) | [Mario Zechner (@badlogic)](https://github.com/badlogic) | 核心 Agent 引擎，提供代码理解和生成能力 |

### pi-web 贡献者

感谢 [pi-web](https://github.com/agegr/pi-web) 的所有贡献者：

| 贡献者 | 贡献 |
|--------|------|
| [Alex Yang (@agegr)](https://github.com/agegr) | pi-web 作者，125 次提交 |
| [@slibean](https://github.com/slibean) | 2 次提交 |
| [@lc-git](https://github.com/lc-git) | 1 次提交 |

特别感谢 [Alex Yang](https://github.com/agegr) 和所有 pi-web 贡献者，没有他们的工作就不会有 pi hehe 桌面端。

---

## 许可证

[MIT License](LICENSE)
