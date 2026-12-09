---
layout: post
title: "Speech-to-Phrase 让语音回家 - Voice 第 9 章"
description: "这款新工具为低端硬件带来快速的本地语音处理，并附带一些实用的新语音和 AI 功能"
date: 2025-02-13 00:00:01
date_formatted: "February 13, 2025"
author: Mike Hansen
comments: true
categories: Assist
og_image: /images/blog/2025-02-voice-chapter-9/art.jpg
---
<lite-youtube videoid="k6VvzDSI8RU" videotitle="Voice Chapter 9 - Speech-to-Phrase"></lite-youtube>

**欢迎来到语音篇第 9 期 🎉，这是我们[长期系列](https://www.home-assistant.io/blog/categories/assist/)的一部分，持续追踪开放语音的发展。**

12 月底 [Home Assistant Voice Preview Edition](/home-assistant/voice-pe/) 的发布仍让我们兴奋不已。它在公告发布 23 分钟内就售罄了——哇！我们一直在努力确保[所有经销商](/home-assistant/voice-pe#buy)都有现货。

今天，我们带来了许多很棒的内容，来改善你使用 Voice PE 或任何其他 Assist 卫星设备的体验。其中包括完全本地、离线的语音控制，几乎可以在任何 Home Assistant 系统上运行。

- [大众的语音](#voice-for-the-masses)
- [构建开放语音生态系统](#building-an-open-voice-ecosystem)
- [大语言模型改进](#large-language-model-improvements)
- [扩展语音功能](#expanding-voice-capabilities)
- [Home Assistant 打电话回家：模拟电话回来了！](#home-assistant-phones-home-analog-phones-are-back)
- [Wyoming 改进](#wyoming-improvements)
- [🫵 帮助我们为语音带来更多选择！](#-help-us-bring-choice-to-voice)
<!--more-->

Dragon NaturallySpeaking 是 1997 年推出的一款流行的语音识别程序。运行该软件至少需要 133 MHz 的 Pentium 处理器、32 MB 内存以及 Windows 95 或更高版本。将近三十年后的今天，语音转文本（Speech-to-Text）已经好得多，但需要的资源也高出了几个数量级。

语音处理领域正在开发令人惊叹的技术，但对于一台价格低于 100 美元的设备来说，要真正利用这些技术目前还不现实。当然这是可能的，但在此前推荐的语音转文本工具 [Whisper](https://github.com/openai/whisper) 上，用 Raspberry Pi 4 将语音转换为文本至少需要 5 秒钟，而且效果参差不齐。这就是为什么我们最终建议至少使用 Intel N100 来完全本地运行语音助手。这确实让人心疼。我们的自愿参与分析显示，超过 [50% 的 Home Assistant OS 用户](https://analytics.home-assistant.io/)在价格实惠、性能较低的机器上运行他们的家庭系统，例如 [Home Assistant Green](/home-assistant/green) 或 Raspberry Pi。

更重要的是，Whisper 的发展很大程度上掌握在 OpenAI 手中，因为我们没有为该工具添加语言所需的资源。我们可以为 Home Assistant 添加所有可能的语言，但如果语音管线的任何单一环节缺乏对某种语言的支持，语音功能对该语言就无法使用。因此，许多使用广泛的语言此前无法进行本地语音控制。

这让许多用户无法使用语音控制他们的智能家居，除非购买额外的硬件或服务。今天，我们通过发布语音管线的一个关键新组件来改变这一现状。

## 大众的语音

<img src='/home-assistant/images/blog/2025-02-voice-chapter-9/stp-logo.jpg' style='border: 0;box-shadow: none;' alt="Speech-to-Phrase logo">

[Speech-to-Phrase](https://github.com/OHF-voice/speech-to-phrase) 基于以当今标准来看相当古老、甚至可以说是远古的语音技术。它不具备将几乎任何语音转录为文本的能力，而是仅限于一组预先训练的短语。Speech-to-Phrase 会根据你 Home Assistant 服务器中的设备、区域和句子触发器自动生成短语并微调模型——100% 本地且离线运行。

**结果是：**在 Home Assistant Green 或 Raspberry Pi 4 上，语音转录在不到一秒内完成。Raspberry Pi 5 的处理速度快七倍，每条命令仅需 150 毫秒！

速度极快的同时也带来了*一些*限制。Speech-to-Phrase 仅支持 Assist 语音命令的一个子集，一些更开放的功能（如购物清单、为计时器命名和广播）开箱即用时无法使用。任何可以接受任意词语（通配符）的命令都无法工作。出于同样的原因，Speech-to-Phrase 仅用于家庭控制，而非大语言模型。

最重要的家庭控制命令都受支持，包括开关灯、调节亮度和颜色、查询天气、设置计时器以及控制媒体播放器。还可以添加[自定义句子](/home-assistant/docs/automation/trigger/#sentence-trigger)来触发当前命令未覆盖的功能，我们期待社区能想出一些巧妙的新用法。

<img src='/home-assistant/images/blog/2025-02-voice-chapter-9/green-pe.png' style='border: 0;box-shadow: none;' alt="Green and Voice PE join forces">
<p align="center"><em>开始使用语音所需的一切</em></p>

Speech-to-Phrase 发布时支持英语、法语、德语、荷兰语、西班牙语和意大利语——覆盖了近 70% 的 Home Assistant 用户。不错。与目前可用的本地语音转文本工具不同，为 Speech-to-Phrase 添加语言要容易得多。这意味着未来版本将提供更多语言，[我们非常欢迎你的帮助](/home-assistant/voice_control/contribute-voice)来添加它们！

我们正在更新语音向导以包含 Speech-to-Phrase。在此之前，你需要手动安装该附加组件：

[<img src='https://my.home-assistant.io/badges/supervisor_addon.svg' style='border: 0;box-shadow: none;' alt="!Open your Home Assistant instance and show the dashboard of an add-on.">](https://my.home-assistant.io/redirect/supervisor_addon/?addon=core_speech-to-phrase)

## 构建开放语音生态系统

当我们发布 Home Assistant Voice Preview Edition 时，我们不仅仅是发布了一款产品；我们启动了一个生态系统。我们通过开源所有部件来实现这一点，并确保内置于 Home Assistant 的语音体验不与单一产品绑定。任何为开放家庭（Open Home）生态系统构建的语音助手都可以利用所有这些成果。甚至包括你 DIY 的那些！

随着我们下周发布的 ESPHome 2025.2，任何基于 ESPHome 的语音助手都将支持[广播](/home-assistant/blog/2025/02/05/release-20252/#new-broadcast-intent)（详见下文），并且它们还可以使用我们新的语音向导，确保新用户拥有入门所需的一切。

这包括我们在语音之年期间用于开发的 [$13 Atom Echo](/home-assistant/voice_control/thirteen-usd-voice-remote/) 和 ESP32-S3-Box-3 设备的更新！

<p class='img'><lite-youtube videoid="HMqXHN0KBQM" videotitle="New broadcast feature in action with Atom and Box 3"></lite-youtube>Atom 和 Box 3 上新广播功能的实际演示</p>

## 大语言模型改进

我们的目标是让 Home Assistant 成为[智能家居中 AI 实验的乐园](/home-assistant/blog/2024/06/07/ai-agents-for-the-smart-home/)。我们支持广泛的模型，包括本地和云端模型，并不断改进人们与它们交互的各种方式。我们一直在运行[基准测试](https://github.com/allenporter/home-assistant-datasets/tree/main/reports)来追踪最佳模型，并确保我们的改动带来更好的体验。

如果你设置了 [Assist](/home-assistant/voice_control/)（Home Assistant 内置的语音助手）并将其配置为使用大语言模型，你可能已经注意到最近有一些新功能上线。一个重大变化是新的"[优先在本地处理命令](/home-assistant/blog/2024/12/04/release-202412/#let-your-voice-assistant-fall-back-to-an-llm-based-agent)"设置，它总是先尝试用内置对话代理运行命令，然后再发送给大语言模型。我们注意到许多易于执行的命令被发送给了大语言模型，这会拖慢速度并浪费 token。如果 Home Assistant 能理解该命令（例如，打开灯），它就会执行必要的动作，只有在它无法理解命令时（例如，现在的空气质量如何）才会传递给你选择的大语言模型。

添加上述功能让我们意识到，大语言模型需要理解在本地处理的命令。现在，[对话历史会与大语言模型共享](/home-assistant/blog/2025/02/05/release-20252/#shared-history-between-the-default-conversation-agent-and-its-llm-based-fallback)。借助这些上下文，你可以向大语言模型提出与最近命令相关的后续问题，无论这些命令是否由它协助处理。

<img src='/home-assistant/images/blog/2025-02-voice-chapter-9/shared-history.png' style='border: 0;box-shadow: none;' alt="Speech-to-Phrase logo">
<p align="center"><em>左：不共享对话。右：共享对话让 GPT 能够理解上下文。</em></p>

### 通过流式传输缩短首字响应时间<!-- omit in toc -->

在试验更大的模型或较慢的硬件时，大语言模型可能会感觉迟缓。它们只有在生成完整回复后才会响应，对于冗长的回复来说，等待时间可能令人沮丧（如果你让它讲一个史诗般的童话故事，你得等上一阵子）。

在 Home Assistant 2025.3 中，我们引入了对大语言模型将回复流式传输到聊天的支持，让用户可以在回复生成的同时开始阅读。一个额外的好处是命令现在也更快了：命令一到达就会立即执行，无需等待消息的其余部分完成。

流式传输最初将支持 Ollama 和 OpenAI。

### Model Context Protocol 让 Home Assistant 接入每一个 AI<!-- omit in toc -->

2024 年 11 月，Anthropic 宣布了 [Model Context Protocol](https://modelcontextprotocol.io/introduction)（MCP）。这是一个允许大语言模型控制外部服务的新协议。在本版本中，由 [Allen Porter](https://github.com/allenporter) 贡献，Home Assistant 可以使用 MCP 了。

通过新的 Model Context Protocol [集成](/home-assistant/integrations/mcp)，Home Assistant 可以接入外部 MCP 服务器，并将其工具提供给它所对话的大语言模型（用于你的语音助手或自动化中）。现有[相当多的 MCP 服务器集合](https://github.com/punkpeye/awesome-mcp-servers)，包括一些疯狂的，比如抓取网站（[教程](https://gist.github.com/allenporter/b0e9946feb2ab60901c4f467ac1ba6f9)）、文件服务器访问，甚至 BlueSky。

借助新的 Model Context Protocol [服务器集成](/home-assistant/integrations/mcp_server)，Home Assistant 的大语言模型工具可以被包含在其他 AI 应用中，例如 Claude 桌面应用（[教程](https://modelcontextprotocol.io/quickstart/user)）。如果智能体 AI（agentic AI）兴起，你的智能家居将随时可以接入。

感谢 Allen！

## 扩展语音功能

我们持续增强 Home Assistant 内置对话代理的能力。在最新版本中，我们解锁了两个新功能：

#### "广播一下该吃晚饭了"<!-- omit in toc -->

新的[广播](/home-assistant/blog/2025/02/05/release-20252/#new-broadcast-intent)功能让你可以快速向家中的其他 Assist 卫星设备发送消息。这样就可以宣布该吃晚饭了，或者宣布你的孩子们之间的"战斗" 😅。

#### "把温度设为 19 度"<!-- omit in toc -->

以前 Assist 只能告诉你温度，现在它可以帮助你更改暖通空调（HVAC）系统的温度。非常适合在温暖的毯子下舒舒服服地调节温度。

## Home Assistant 打电话回家：模拟电话回来了！

两年前，我们推出了[世界上最私密的语音助手](/home-assistant/voice_control/worlds-most-private-voice-assistant/)：一部模拟电话！用户可以拿起它来与智能家居对话，而且只有用户能听到回应。我们今天添加的一个有趣功能是，Home Assistant 现在**可以拨打你的模拟电话！**

当你想通知某个房间而不是整个家时，模拟电话非常好用。例如，当洗衣完成时，你可以通知客厅里的人，而不通知办公室里的人。而且由于用户需要拿起听筒才能接听电话，你会知道通知是否已被接收。

<p class='img'><lite-youtube videoid="TaoNY1gINWc" videotitle="Have your Home Assistant give you a call"></lite-youtube>让你的 Home Assistant 给你打电话</p>

如果你使用大语言模型作为语音助手，你还可以从电话通话中发起对话。你可以提供开场句子，并通过新的"额外系统提示"选项，为大语言模型提供额外的上下文来解读用户的回应。例如，

- 额外系统上下文：车库门 cover.garage_door 已打开 30 分钟。我们询问用户是否应该关闭
- 助手：应该关闭车库门吗？
- 用户：当然

感谢 [JaminH](https://github.com/jaminh) 的贡献。

## Wyoming 改进

Wyoming 是我们的标准，用于连接构建语音助手所需的各个不同部分。Home Assistant 2025.3 将为 Wyoming 卫星设备添加公告支持，使它们也能使用新的广播功能。

我们还在添加一个新的 microWakeWord 附加组件（与 Voice PE 上运行的唤醒词引擎相同！），可以作为 openWakeWord 的替代方案。随着我们从[Wake Word Collective](https://ohf-voice.github.io/wake-word-collective/) 收集更多真实样本，microWakeWord 中包含的模型将被重新训练和改进。

## 🫵 帮助我们为语音带来更多选择！

我们说过，还要再说一遍——开放语音的时代已经开始，加入我们的人越多，一切就越好。Home Assistant 提供了许多开始语音控制的方式，无论是[自己动手构建](/home-assistant/voice_control/#expand-and-experiment) Assist 硬件，还是购买 [Home Assistant Voice Preview Edition](/home-assistant/voice-pe/)。每次更新，你都会看到新功能，并提前预览语音的未来。

衷心感谢所有帮助塑造家庭开放语音的语言负责人和贡献者！参与的方式有很多，从翻译或分享语音样本到构建新功能——了解更多关于[你可以如何贡献](/home-assistant/voice_control/contribute-voice)。支持开发的另一个好方式是订阅 [Home Assistant Link](/home-assistant/cloud/)（前身为 Home Assistant Cloud），它有助于资助驱动语音的开放家庭项目。
