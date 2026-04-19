<p align="center">
  <img src=".github/assets/icon-dark.webp" alt="Voicebox" width="120" height="120" />
</p>

<h1 align="center">Voicebox 中文版</h1>

<p align="center">
  <strong>开源语音合成工作室</strong><br/>
  克隆声音、生成语音、应用音效、构建语音应用。<br/>
  全部在本地运行，保护您的隐私。
</p>

<p align="center">
  <a href="https://github.com/jamiepine/voicebox/releases">
    <img src="https://img.shields.io/github/downloads/jamiepine/voicebox/total?style=flat&color=blue" alt="Downloads" />
  </a>
  <a href="https://github.com/jamiepine/voicebox/releases/latest">
    <img src="https://img.shields.io/github/v/release/jamiepine/voicebox?style=flat" alt="Release" />
  </a>
  <a href="https://github.com/jamiepine/voicebox/stargazers">
    <img src="https://img.shields.io/github/stars/jamiepine/voicebox?style=flat" alt="Stars" />
  </a>
  <a href="https://github.com/jamiepine/voicebox/blob/main/LICENSE">
    <img src="https://img.shields.io/github/license/jamiepine/voicebox?style=flat" alt="License" />
  </a>
</p>

<p align="center">
  <a href="https://voicebox.sh">官网</a> •
  <a href="https://docs.voicebox.sh">文档</a> •
  <a href="#下载">下载</a> •
  <a href="#功能特性">功能特性</a> •
  <a href="#api">API</a>
</p>

<br/>

<p align="center">
  <a href="https://voicebox.sh">
    <img src="landing/public/assets/app-screenshot-1.webp" alt="Voicebox 应用截图" width="800" />
  </a>
</p>

<br/>

## 什么是 Voicebox？

Voicebox 是一个**本地优先的语音克隆工作室** —— ElevenLabs 的免费开源替代方案。只需几秒钟的音频即可克隆声音，或从 50+ 预设声音中选择，在 7 个 TTS 引擎上生成 23 种语言的语音，应用后处理音效，并使用时间轴编辑器创作多声音项目。

- **完全隐私** —— 模型和语音数据保留在您的设备上
- **7 个 TTS 引擎** —— Qwen3-TTS、Qwen CustomVoice、LuxTTS、Chatterbox Multilingual、Chatterbox Turbo、HumeAI TADA 和 Kokoro
- **克隆和预设声音** —— 从参考样本零样本克隆，或通过 Kokoro（50 种声音）和 Qwen CustomVoice（9 种声音）使用精选预设声音
- **23 种语言** —— 从英语到阿拉伯语、日语、印地语、斯瓦希里语等
- **后处理音效** —— 变调、混响、延迟、合唱、压缩和滤波器
- **表现力语音** —— 通过 Chatterbox Turbo 使用副语言标签如 `[laugh]`、`[sigh]`、`[gasp]`；通过 Qwen CustomVoice 使用自然语言表达控制
- **无限长度** —— 自动分块和交叉淡入淡出，适用于脚本、文章和章节
- **故事编辑器** —— 用于对话、播客和叙事的多轨道时间轴
- **API 优先** —— REST API 用于将语音合成集成到您自己的项目中
- **原生性能** —— 使用 Tauri (Rust) 构建，而非 Electron
- **跨平台运行** —— macOS (MLX/Metal)、Windows (CUDA)、Linux、AMD ROCm、Intel Arc、Docker

---

## 下载

| 平台 | 下载 |
| --- | --- |
| macOS (Apple Silicon) | [下载 DMG](https://voicebox.sh/download/mac-arm) |
| macOS (Intel) | [下载 DMG](https://voicebox.sh/download/mac-intel) |
| Windows | [下载 MSI](https://voicebox.sh/download/windows) |
| Docker | `docker compose up` |

> **[查看所有版本 →](https://github.com/jamiepine/voicebox/releases/latest)**

> **Linux** —— 预构建二进制文件尚不可用。请参阅 [voicebox.sh/linux-install](https://voicebox.sh/linux-install) 获取从源码构建的说明。

> **遇到问题？** 请参阅[故障排除指南](docs/content/docs/overview/troubleshooting.mdx)了解常见的安装、生成、模型下载和 GPU 问题。

---

## 功能特性

### 多引擎语音克隆

七个 TTS 引擎各有优势，可在每次生成时切换：

| 引擎 | 语言 | 优势 |
| --- | --- | --- |
| **Qwen3-TTS** (0.6B / 1.7B) | 10 | 高质量多语言克隆，表达指令（"慢慢说"、"耳语"） |
| **Qwen CustomVoice** | 10 | 9 种精选预设声音，自然语言表达控制 —— 无需参考音频 |
| **LuxTTS** | 英语 | 轻量级（~1GB 显存），48kHz 输出，CPU 上 150 倍实时 |
| **Chatterbox Multilingual** | 23 | 最广泛的语言覆盖 —— 阿拉伯语、丹麦语、芬兰语、希腊语、希伯来语、印地语、马来语、挪威语、波兰语、斯瓦希里语、瑞典语、土耳其语等 |
| **Chatterbox Turbo** | 英语 | 快速 350M 模型，支持副语言情感/声音标签 |
| **TADA** (1B / 3B) | 10 | HumeAI 语音语言模型 —— 700 秒以上连贯音频，文本-声学双重对齐 |
| **Kokoro** | 8 | 50 种精选预设声音，微型 82M 模型，快速 CPU 推理 |

### 情感与副语言标签

只有 **Chatterbox Turbo** 能解释副语言标签如 `[laugh]` 和 `[sigh]`。Qwen3-TTS、LuxTTS、Chatterbox Multilingual 和 HumeAI TADA 会将它们作为文本字面读取。

选择 **Chatterbox Turbo** 后，在文本输入框中输入 `/` 打开标签插入器，在语音中添加表现力标签：

`[laugh]` `[chuckle]` `[gasp]` `[cough]` `[sigh]` `[groan]` `[sniff]` `[shush]` `[clear throat]`

### 后处理音效

由 Spotify 的 `pedalboard` 库驱动的 8 种音频效果。生成后应用，实时预览，构建可复用的预设。

| 效果 | 描述 |
| --- | --- |
| 变调 | 上下最多 12 个半音 |
| 混响 | 可配置房间大小、阻尼、干湿混合 |
| 延迟 | 可调节时间、反馈和混合的回声 |
| 合唱/镶边 | 调制延迟，产生金属或丰富的纹理 |
| 压缩器 | 动态范围压缩 |
| 增益 | 音量调节（-40 到 +40 dB） |
| 高通滤波器 | 移除低频 |
| 低通滤波器 | 移除高频 |

内置 4 个预设（机器人、收音机、回声室、低沉声音）并支持自定义预设。效果可以分配给每个配置文件作为默认值。

### 无限生成长度

文本会在句子边界自动分割，每个块独立生成，然后交叉淡入淡出连接。适用于所有引擎。

- 可配置自动分块限制（100-5,000 字符）
- 交叉淡入淡出滑块（0-200ms）实现平滑过渡
- 最大文本长度：50,000 字符
- 智能分割尊重缩写、中日韩标点和 `[标签]`

### 生成版本

每次生成支持多个版本并具有来源追踪：

- **原始** —— 干净的 TTS 输出，始终保留
- **效果版本** —— 从任何源版本应用不同的效果链
- **版本** —— 使用新种子重新生成以获得变化
- **来源追踪** —— 每个版本记录其谱系
- **收藏** —— 标记生成以便快速访问

### 异步生成队列

生成是非阻塞的。提交后立即开始输入下一个。

- 串行执行队列防止 GPU 争用
- 实时 SSE 状态流
- 失败的生成可以重试
- 崩溃导致的陈旧生成在启动时自动恢复

### 声音配置文件管理

- 从音频文件创建配置文件或在应用内直接录制
- 导入/导出配置文件以分享或备份
- 多样本支持以获得更高质量的克隆
- 每个配置文件的默认效果链
- 使用描述和语言标签组织

### 故事编辑器

用于对话、播客和叙事的多声音时间轴编辑器。

- 拖放式多轨道合成
- 内联音频修剪和分割
- 同步播放头自动播放
- 每个轨道片段的版本固定

### 录音与转录

- 应用内录音，带波形可视化
- 系统音频捕获（macOS 和 Windows）
- 由 Whisper（包括 Whisper Turbo）驱动的自动转录
- 多种格式导出录音

### 模型管理

- 每个模型单独卸载以释放 GPU 内存，无需删除下载
- 通过 `VOICEBOX_MODELS_DIR` 自定义模型目录
- 带进度跟踪的模型文件夹迁移
- 下载取消/清除 UI

### GPU 支持

| 平台 | 后端 | 说明 |
| --- | --- | --- |
| macOS (Apple Silicon) | MLX (Metal) | 通过 Neural Engine 快 4-5 倍 |
| Windows / Linux (NVIDIA) | PyTorch (CUDA) | 从应用内自动下载 CUDA 二进制 |
| Linux (AMD) | PyTorch (ROCm) | 自动配置 HSA_OVERRIDE_GFX_VERSION |
| Windows (任意 GPU) | DirectML | 通用 Windows GPU 支持 |
| Intel Arc | IPEX/XPU | Intel 独立 GPU 加速 |
| 任意 | CPU | 到处都能运行，只是较慢 |

---

## API

Voicebox 暴露完整的 REST API，用于将语音合成集成到您自己的应用中。

```bash
# 生成语音
curl -X POST http://localhost:17493/generate \
  -H "Content-Type: application/json" \
  -d '{"text": "你好世界", "profile_id": "abc123", "language": "zh"}'

# 列出声音配置文件
curl http://localhost:17493/profiles

# 创建配置文件
curl -X POST http://localhost:17493/profiles \
  -H "Content-Type: application/json" \
  -d '{"name": "我的声音", "language": "zh"}'
```

**用例：** 游戏对话、播客制作、无障碍工具、语音助手、内容自动化。

完整 API 文档可在 `http://localhost:17493/docs` 查看。

---

## 技术栈

| 层 | 技术 |
| --- | --- |
| 桌面应用 | Tauri (Rust) |
| 前端 | React、TypeScript、Tailwind CSS |
| 状态 | Zustand、React Query |
| 后端 | FastAPI (Python) |
| TTS 引擎 | Qwen3-TTS、Qwen CustomVoice、LuxTTS、Chatterbox、Chatterbox Turbo、TADA、Kokoro |
| 音效 | Pedalboard (Spotify) |
| 转录 | Whisper / Whisper Turbo (PyTorch 或 MLX) |
| 推理 | MLX (Apple Silicon) / PyTorch (CUDA/ROCm/XPU/CPU) |
| 数据库 | SQLite |
| 音频 | WaveSurfer.js、librosa |

---

## 路线图

| 功能 | 描述 |
| --- | --- |
| **实时流式传输** | 逐字生成并流式传输音频 |
| **声音设计** | 从文本描述创建新声音 |
| **更多模型** | XTTS、Bark 和其他开源语音模型 |
| **插件架构** | 使用自定义模型和效果扩展 |
| **移动伴侣** | 从手机控制 Voicebox |

---

## 开发

详细的设置和贡献指南请参阅 [CONTRIBUTING.md](CONTRIBUTING.md)。

### 快速开始

```bash
git clone https://github.com/jamiepine/voicebox.git
cd voicebox

just setup   # 创建 Python 虚拟环境，安装所有依赖
just dev     # 启动后端 + 桌面应用
```

安装 [just](https://github.com/casey/just)：`brew install just` 或 `cargo install just`。运行 `just --list` 查看所有命令。

**前提条件：** [Bun](https://bun.sh)、[Rust](https://rustup.rs)、[Python 3.11+](https://python.org)、[Tauri 前提条件](https://v2.tauri.app/start/prerequisites/)，以及 macOS 上的 [Xcode](https://developer.apple.com/xcode/)。

### 本地构建

```bash
just build          # 构建 CPU 服务器二进制 + Tauri 应用
just build-local    # (Windows) 构建 CPU + CUDA 服务器二进制 + Tauri 应用
```

---

## 贡献

欢迎贡献！请参阅 [CONTRIBUTING.md](CONTRIBUTING.md) 了解指南。

1. Fork 本仓库
2. 创建功能分支
3. 进行更改
4. 提交 PR

## 安全

发现安全漏洞？请负责任地报告。详情请参阅 [SECURITY.md](SECURITY.md)。

---

## 许可证

MIT 许可证 —— 详情请参阅 [LICENSE](LICENSE)。

---

<p align="center">
  <a href="https://voicebox.sh">voicebox.sh</a>
</p>

---

## 关于中文版

本项目是 [jamiepine/voicebox](https://github.com/jamiepine/voicebox) 的中文汉化版本。

### 汉化内容
- README 文档中文化
- 前端 UI 界面汉化
- 保持与上游同步

### 致谢
感谢 [Jamie Pine](https://github.com/jamiepine) 创建了这个优秀的开源项目！
