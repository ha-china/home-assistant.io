---
layout: post
title: "我们的语音助手迎来新迭代 - Voice 第 10 章"
description: "这款新工具为低端硬件带来快速的本地语音处理，并附带一些实用的新语音和 AI 功能"
date: 2025-06-25 00:00:01
date_formatted: "June 25, 2025"
author: Mike Hansen
comments: true
categories: Assist
og_image: /images/blog/2025-06-voice-chapter-10/art.png
---
<img src='/home-assistant/images/blog/2025-06-voice-chapter-10/art.png' style='border: 0;box-shadow: none;' alt="Chapter 10 of our ongoing voice series">

欢迎来到语音第 10 章 🎉，[本系列](/home-assistant/blog/categories/assist/)分享 Open Voice 的所有关键进展。本章涵盖了 Open Voice 各个方面的改进。这些改进使其支持更多语言、可在更多硬件上使用、更易于贡献，同时速度更快、更可靠。

## 帮助引导 Open Voice

在开始之前，我们想说，语音第 10 章不只是一次广播；**它是一份邀请** ✉️。我们的**公开语音项目看板**位于 GitHub 上，展示了我们正在修复的内容、正在构建的内容以及接下来要做的工作。每张卡片都可以评论，欢迎随时查看并参与讨论。

👉 **项目看板**：[https://github.com/orgs/OHF-Voice/projects/2](https://github.com/orgs/OHF-Voice/projects/2)<!--more-->

## ESPHome 获得语音能力

当我们开始为开源语音助手硬件 [Home Assistant Voice Preview Edition](/home-assistant/voice-pe/) 设计和构建固件时，我们心中有几个特定的功能目标：

1. 在设备上运行唤醒词。
2. 使用完全开源的媒体播放器平台，能够解码来自高质量来源的音乐。
3. 唤醒词可以动态启用和禁用；例如，"stop" 仅在长时间播报正在播放或计时器响铃时才激活。
4. 在降低音量（即"压低"）的音乐之上混合语音助手播报。

这些功能需要在驱动该设备的软件 ESPHome 中运行。起初，ESPHome 只能做到 1 和 2，甚至无法同时做到！

为了实现所有这些功能，我们最初将它们构建为外部组件，以便快速迭代（当然过程中也弄坏了不少东西）。我们一直打算将这些组件纳入 ESPHome，这个纳入过程称为*上游化*。这将使任何人都能轻松构建一个包含 Voice Preview Edition 所有功能的语音助手，这也是自去年 12 月发布以来我们一直在做的工作。

<p class="img"><img src='/home-assistant/images/blog/2025-06-voice-chapter-10/devices.jpg' alt="S3 Box 3 next to Voice Preview Edition"/>不让任何设备掉队！</p>

ESPHome 2025.5.0 版本已包含所有这些组件！我们不仅仅是把代码复制过去，还努力改进了它，使其更具通用性、更易于配置，而且快得多。

举一个速度改进的例子：Voice Preview Edition 上最高的 CPU 负载出现在音乐与长播报混合时。在这种情况下，它需要解码两个不同的 FLAC 音频流，同时运行三个 microWakeWord 模型（一个语音活动检测器、"Okay Nabu" 和 "Stop"）。使用去年 12 月的原始固件，这会占用 72% 的 CPU 😅。借助现在已在 ESPHome 中提供的新优化，当前的 Voice Preview Edition 固件只占用 35%❗ 这些改进甚至让资源极其受限的 ATOM Echo 也能支持其中许多功能，包括媒体播放和连续对话。

## 打造你自己的 Voice Preview Edition

<p class="img"><img src='/home-assistant/images/blog/2025-06-voice-chapter-10/circuits.png' alt="Circuit schematics to help display how components work together"/>我就假装我全都懂了</p>

说到语音硬件越来越像 Voice Preview Edition，为什么不把这款领先的硬件作为你自己创作的基础呢？我们现在已将 KiCad 项目文件（包括电路原理图和电路板布局）以及其他有用的文档[放在 GitHub 上供下载](https://github.com/NabuCasa/home-assistant-voice-pe)。结合我们的开源固件文件，任何人都可以在我们的工作基础上继续构建，打造梦想中的开源语音助手。更大的扬声器、内置人体存在传感器、带有微笑 Nabu 吉祥物的显示屏——选择几乎无穷无尽。构建 Voice Preview Edition 本来就是为了孵化一个完整的语音硬件生态系统，我们已经看到了一些使用这项开放技术的精彩作品。

## 现在你说的是我的语言

### Speech-to-Phrase 更加流畅

[如果你错过了](/home-assistant/blog/2025/02/13/voice-chapter-9-speech-to-phrase/#voice-for-the-masses)，我们构建了自己的本地运行的语音转文本（STT）工具，即使在硬件受限的设备上也能快速运行。[Speech-to-Phrase](https://github.com/OHF-Voice/speech-to-phrase) 的工作方式与其他 STT 工具略有不同，它只接受特定的预定短语，因此得名。我们一直在大步前进，使其成为家庭本地隐私语音控制的最佳选择。

Speech-to-Phrase 的句子格式正在升级！除了让社区成员更容易贡献之外，它现在还允许更全面的测试，以确保与现有 Home Assistant 命令的兼容性。

我们还开始尝试更精确的句子生成，例如将"把 {light} 设为红色"这样的句子限制为仅适用于支持设置颜色的灯。另一项改进是让 Speech-to-Phrase 在某些语言中更谨慎地组合名称和冠词。例如，在法语中，以元音或 "h" 开头的设备或实体开头会带有 "l" 撇号，例如 l'humidificateur 或 l'entrée。让 Speech-to-Phrase 理解这一点可以避免它为无意义的组合猜测发音。

Speech-to-Phrase 目前支持**六种语言**，即英语、法语、德语、荷兰语、西班牙语和意大利语。我们现在正与语言负责人合作，以增加对俄语、捷克语、加泰罗尼亚语、希腊语、罗马尼亚语、葡萄牙语、波兰语、印地语、巴斯克语、芬兰语、蒙古语、斯洛文尼亚语、斯瓦希里语、泰语和土耳其语的支持——这将使我们的语言支持达到 **21 种语言** 🥳！

这些新模型最初由 [Coqui STT](https://github.com/coqui-ai/STT-models) 项目的社区成员训练（该项目现已停止运营，但幸运的是他们的工作是开源的——*这是 FOSS 拯救局面的又一个例子*），我们非常感激有机会使用它们！性能和准确性因语言而异，我们可能需要根据社区的反馈训练自己的模型。

### Piper 的音量在增长

[Piper](https://github.com/OHF-Voice/piper1-gpl) 是我们为家庭本地隐私语音构建的另一个工具，它能快速将文本转换为自然听感的语音。Piper 正在成为最全面的开源文本转语音选项之一，并且势头强劲。最近，我们增加了对新语言的支持，并为现有语言提供了更多语音，包括：

- **荷兰语** - Pim 和 Ronnie - *新语音*
- **葡萄牙语（巴西）** - Cadu 和 Jeff - *新语音*
- **波斯语** - Reza_ibrahim 和 Ganji - *新语言*
- **威尔士语** - Bu_tts - *新语音*
- **瑞典语** - Lisa - *新语音*
- **马拉雅拉姆语** - Arjun 和 Meera - *新语言*
- **尼泊尔语** - Chitwan - *新语音*
- **拉脱维亚语** - aivar - *新语音*
- **斯洛文尼亚语** - artur - *新语音*
- **斯洛伐克语** - lili - *新语音*
- **英语** - Sam（非二元性别）和 Reza_ibrahim - *新语音*

这使 Piper 支持的语言和方言从 34 种增加到现在的 39 种 🙌！这让世界上相当大一部分人口（大约 30 亿人）能够用自己的母语生成语音 😎！

### 语言支持评分

<p class="img"><img src='/home-assistant/images/blog/2025-06-voice-chapter-10/intents.png' alt="Scoring table of our supported intents by language"/>这只是意图的评分表……事情可能变得很复杂</p>

Home Assistant 用户在开始语音之旅时，通常首先会问一个问题："我的语言受支持吗？"由于 Home Assistant 中的语音助手非常灵活，这个看似简单的问题其实很难回答！从高层次来看，语音助手需要将你的语音转换为文本（语音转文本），弄清楚你想让它做什么（意图识别），然后回复你（文本转语音）。这条流水线的每个部分都可以混搭，意图识别甚至可以通过回退到大语言模型（LLM）来增强，LLM 非常擅长理清被误解的词语或复杂的查询。

考虑到整条流水线，"我的语言受支持吗？"这个问题就变成了"每个部分对我的语言支持得有多好？"对于使用 Microsoft Azure 语音服务的 Home Assistant Link（前身为 Home Assistant Cloud），我们可以确信所有支持的语言都能良好工作。

像 [Whisper](https://github.com/openai/whisper)（语音转文本）这样的本地选项，以及程度稍低的 Piper（文本转语音），可能在技术上支持某种语言，但在实践中或在用户硬件的限制下表现不佳。例如，Whisper 有不同大小的模型，模型越大需要越强大的硬件来运行。像法语这样的语言在最大的 Whisper 模型（需要 GPU）下可能工作良好，但在 Raspberry Pi 甚至 N100 级别的 PC 上无法使用。

我们自己的 Speech-to-Phrase 系统对法语支持良好，并且能在 Raspberry Pi 4 或 [Home Assistant Green](/home-assistant/green/) 上良好运行。代价是只支持有限的预定义语音命令，因此无法使用 LLM 作为回退（因为意外的命令无法转换为文本供 LLM 处理）。

最后，当然，并非每个人都想（或能）依赖云端，他们需要完全本地的语音助手。这意味着语言支持既取决于用户的偏好，也取决于他们的硬件和可用的语音服务。基于这些原因，我们根据特定的服务组合将语言支持分为三个类别：

- ***Link*** - Home Assistant Link
- ***聚焦本地*** - Speech-to-Phrase 和 Piper
- ***完全本地*** - Whisper 和 Piper

每个类别都会得到 0 到 3 的评分，0 表示不支持，3 表示完全支持。选择 Home Assistant Link 的用户可以查看 Link 评分来确定语言支持水平。想要本地语音助手的用户则需要在聚焦本地（低功耗硬件上的有限命令）和完全本地（高功耗硬件上的开放式命令）之间做出选择。重要的是，这些评分考虑了由我们的语言负责人翻译的语音命令的可用性。如果某种语言对实用语音命令的覆盖很少，它在每个类别中的评分都会降低。

有了这些语言评分，我们希望用户在开始 Home Assistant 语音之旅时能够做出明智的决定。它们目前展示在 Home Assistant 的语音设置向导以及我们的[语言支持页面](/home-assistant/voice_control/#supported-languages-and-sentences)上。

## 名字里有什么

Home Assistant 中的语音命令会触发*意图*，这是使用名称而非 ID 的灵活动作。意图处理诸如打开或关闭设备、调节灯光颜色等事情。到目前为止，句子翻译只关注某种语言是否支持某个意图（如打开/关闭设备），但没有清楚地显示该命令是否支持设备名称、区域名称，或两者都支持。这可能因语言而异，使得差距难以发现。我们正在切换到一种突出这些组合的新格式，让贡献者更容易看到支持哪些名称，这应该会让翻译更简单。

## 连续对话更新

自上一章语音章节以来，语音团队一直致力于让 Assist 对基于 LLM 的代理更具对话性。我们从基于 LLM 的代理开始，因为迭代起来更简单。如果 LLM 返回一个问题，我们会检测到并保持对话继续，无需你再次说"Ok Nabu"。

除此之外，你现在可以通过一个名为 `start_conversation` 的新动作，直接从自动化或仪表盘发起对话。这为基于 LLM 的代理提供了完整的对话能力。

下面是两个功能协同工作的快速演示：

<lite-youtube videoid="dq7--T_pVNA" videotitle="Continued conversations demo"></lite-youtube>

## 媒体搜索与播放意图

Home Assistant 和开源的伟大之处在于，有时最好的想法来自社区中的其他项目。早期，很多人有兴趣用语音驱动 Music Assistant，但 Home Assistant 缺少一些核心功能，例如搜索媒体库的能力。

我们努力将这一功能带入 Home Assistant 的核心体验，并创建了一个新的意图：**搜索与播放**意图。你现在可以对语音助手说话，让它播放家中任何房间的音乐。

<lite-youtube videoid="bPMXz2nI-6w" videotitle="Media search and play demo"></lite-youtube>

该意图可以被基于 LLM 的对话代理使用，但我们也有无需任何 LLM 魔法即可工作的句子。你可以在[这里找到英语句子](https://github.com/OHF-Voice/intents/tree/main/sentences/en/HassMediaSearchAndPlay)。由于这是一项新功能，支持程度可能因你的语言而异，请耐心等待我们出色的语言负责人完成这些翻译。

## 未来的工作 - Assist 将有话要说

与你的家对话应该像隔着厨房台面与朋友聊天一样自然。大语言模型（LLM）已经证明了这种来回交流可以多么流畅，现在我们希望每个 Home Assistant 安装都能享受同样的体验。因此，我们正聚焦于默认对话代理的三个关键用例，包括关键确认、后续追问和自定义对话。请注意，这些仍处于开发的早期阶段，可能需要一段时间你才能看到其中一些功能。

### 关键确认

有些动作太重要，不能不快速二次确认就执行。解锁前门、关闭百叶窗，或运行"离家"脚本。我们希望你能将这些实体标记为**受保护**。每当你发出涉及这些实体的命令时，Assist 会在执行前要求口头确认：

  <blockquote style="font-style: normal;">
    Ok Nabu，解锁前门<br>
    <i>你确定吗？</i><br>
    是的<br>
    <i>已解锁</i>
  </blockquote>

因为每个家庭都不同，我们正在考虑**按实体**管理这些确认，并使其完全可由用户配置。

### 对缺失参数的后续追问

有时 Assist 明白你想要什么，但需要更多细节才能执行。我们希望 Assist 不要失败，而是主动询问缺失的部分。这里有一个例子来说明。

  <blockquote style="font-style: normal;">
    Ok Nabu，设置一个计时器<br>
    <i>要多久？</i><br>
    15 分钟<br>
    <i>计时器已启动</i>
  </blockquote>

目前，我们仍在评估该用例的相关句子。我们正在为计时器实现后续追问，不过寻找更多用例目前不是我们的首要任务。当然，我们欢迎建议。

### 自定义对话

与 Home Assistant 的其他部分一样，我们希望 Assist 的对话方面能够个性化。简单的语音事务已经可以通过我们的自动化引擎使用 `conversation` 触发器和 `set_conversation_response` 动作来创建。

我们希望为对话带来同样程度的自定义，让你可以创建完全本地的、预定义的对话，在你需要时触发，例如当你进入一个房间、开始睡前例行程序等。

我们首先专注于让自定义对话成为可能，让你向我们展示你用这个强大新工具构建的东西。然后我们将处理关键确认用例，最后处理参数缺失时的后续追问。

## 让我们继续推进 Open Voice

仅仅几年前，语音控制还是数据饥渴型公司的领地，这些开放技术基本上都不存在。现在，作为一个社区，我们已经构建了拥有一个高度实用的语音助手所需的全部组件，它完全开放，任何人都可以免费使用（甚至在其基础上构建）。\
每一章，我们都在稳步前进，这只有在你们的支持下才有可能。无论是通过支持 Open Home Foundation 资助其开发的人（订阅 [Home Assistant Link](/home-assistant/cloud/)、购买[官方 Home Assistant 硬件](/home-assistant/voice-pe/)），还是贡献时间改进它的人。一如既往，我们希望支持尽可能多的语言，如果你在我们的支持列表中没有看到你的母语，请考虑[为这个项目做贡献](/home-assistant/voice_control/contribute-voice)。
