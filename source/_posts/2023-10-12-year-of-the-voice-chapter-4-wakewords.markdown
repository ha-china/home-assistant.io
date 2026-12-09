---
layout: post
title: "语音之年 - 第四章：唤醒词"
description: "使用唤醒词激活您的语音助手，并学习如何制作自己的唤醒词"
date: 2023-10-12 00:00:00
date_formatted: "October 12, 2023"
author: Paulus Schoutsen
comments: true
categories: Assist
og_image: /images/blog/2023-10-12-year-of-the-voice-chapter-4/social.png
---
<p><img src='/home-assistant/images/blog/2023-10-12-year-of-the-voice-chapter-4/social.png' class='no-shadow' /></p>

今年是 Home Assistant 的[语音之年](https://www.home-assistant.io/blog/2022/12/20/year-of-voice/)。我们 2023 年的目标是让用户能够用自己的语言通过语音控制 Home Assistant。

我们有一个好消息：唤醒词终于来了！经过 4 个章节，我们现在拥有了 Home Assistant 语音功能的最后一块拼图。

在[第 1 章](https://www.home-assistant.io/blog/2023/01/26/year-of-the-voice-chapter-1/)中，我们从"打开厨房灯"和"打开车库门"这样的文本命令开始。我们现在[支持 56 种语言](https://ohf-voice.github.io/intents/)，并有 188 位贡献者帮助为每个人翻译常见的智能家居命令。

[第 2 章](https://www.home-assistant.io/blog/2023/04/27/year-of-the-voice-chapter-2/)引入了语音命令的音频：包括语音转文本和文本转语音。这包括最大程度保护隐私的本地方案，以及对 Home Assistant Link（前身为 Home Assistant Cloud）的支持，以获得出色的速度和语言覆盖。最后，在[第 3 章](https://www.home-assistant.io/blog/2023/07/20/year-of-the-voice-chapter-3/)中，我们增加了将 Home Assistant 设置为 Android 手机和手表上默认助手的功能。

在第 4 章中，我们现在在 Home Assistant 内部添加了唤醒词处理功能。唤醒词是特殊的词语或短语，用于告诉语音助手即将说出一条命令。例如：Hey Google、Hey Siri 或 Alexa。

Home Assistant 的唤醒词利用了 David Scripka 的一个名为 [openWakeWord] 的新项目。该项目具有真实世界的准确率，可以在普通硬件上运行，而且任何人都可以在一小时内免费[训练一个自己唤醒词的基础模型][own-wake-word]。

想今天就试用唤醒词？请按照我们更新的指南搭建[13 美元的语音助手][13-tutorial]。

<lite-youtube videoid="ziebKt4XLZQ" videotitle="Wake word demonstration on $13 ATOM Echo in Home Assistant"></lite-youtube>

<lite-youtube videoid="vQ7Hmeume9g" videotitle="Wake word demonstration on ESPHome-based 3D printed droid in Home Assistant"></lite-youtube>

要观看这篇博文的视频演示（包括现场演示），请查看[我们直播的录像。](https://www.youtube.com/watch?v=YzgYYkOrnhQ)

<!--more-->

## Home Assistant 中的唤醒词

唤醒词很难构建。它们基于 AI，几乎没有误报的余地，而且需要极快地运行：音频输入多快就要处理多快。语音助手不可能在说出唤醒词 5 秒后才开始监听。语音卫星硬件通常没有太多计算能力，因此唤醒词引擎需要硬件专家来优化模型以使其流畅运行。

我们不想把自己局限于单一类型的硬件，因此我们决定改变思路：我们在 Home Assistant 内部进行唤醒词检测。语音卫星设备会持续采样房间中的音频以监听语音。当它检测到语音时，卫星会将音频发送到 Home Assistant，由 Home Assistant 检查是否说出了唤醒词，并处理随后的命令。

<p class='img'>
<img src='/home-assistant/images/blog/2023-10-12-year-of-the-voice-chapter-4/wake-word-architecture.png'>
唤醒词架构概览
</p>

这种方案的优势在于，任何能够传输音频流的设备都可以变成语音卫星，即使它没有足够的算力在本地进行唤醒词检测。这也让我们的开发者社区可以轻松试验新的唤醒词模型，因为他们不必先将模型缩小到能在低功耗语音卫星设备上运行。

想试用一下？请按照我们更新的教程[创建你自己的 13 美元语音助手。][13-tutorial]

<lite-youtube videoid="ziebKt4XLZQ" videotitle="Wake word demonstration on $13 ATOM Echo in Home Assistant"></lite-youtube>

这种方案也有缺点。首先是采集音频的质量参差不齐。带有多个麦克风和音频处理芯片的免提扬声器可以非常清晰地采集语音。而只有一个麦克风且没有后处理的设备呢？就没那么好了。我们通过 Home Assistant 内部的音频后处理来弥补较差的音频质量，用户也可以使用更好的语音转文本模型来提高准确率，例如 Home Assistant Link 中附带的模型。

这种方案的另一个缺点是，每个卫星在传输音频时都需要占用 Home Assistant 内部的持续资源。按照我们目前的方案，用户可以在不压垮 Raspberry Pi 4 的情况下运行 5 个语音卫星（假设所有卫星同时传输音频）。为了扩展规模，我们更新了 [Wyoming 协议][wyoming]，允许用户在外部服务器上运行唤醒词检测。

_Wyoming 是我们的协议，允许在其他程序和/或计算机上运行语音助手的部分功能_

<p class='img'>
<img src='/home-assistant/images/blog/2023-10-12-year-of-the-voice-chapter-4/pick-wake-word.png'>
用户可以为每个已配置的语音助手选择要监听的唤醒词
</p>

## openWakeWord

对于内置唤醒词，我们依赖 David Scripka 的 [openWakeWord]。它是一项技术奇迹，其创建基于 4 个目标：

- 足够快，可用于真实场景
- 足够准确，可用于真实场景
- 拥有简单的模型架构和推理过程
- 训练新模型几乎不需要手动收集数据

为了实现这些目标，openWakeWord 围绕一个由 Google 训练并使用我们的文本转语音系统 [Piper] 微调的开源音频嵌入模型构建。Piper 被用来为每个唤醒词生成数以千计的音频片段，其独特方法可以创建不同说话者的无穷变化。这些音频片段随后会被增强，使其听起来像是在多种类型的房间中、在距麦克风特定距离处、以不同速度说出的。最后，这些片段会与音乐、环境声音和对话等背景噪声混合，然后输入训练过程以生成唤醒词模型。

<p class='img'>
<img src='/home-assistant/images/blog/2023-10-12-year-of-the-voice-chapter-4/open-wake-word-architecture.png'>
openWakeWord 训练流程概览。
</p>

Home Assistant 以附加组件的形式运行 openWakeWord，并默认附带多种唤醒词模型，包括我们的"Okay Nabu"模型。点击下方按钮进行安装。

{% my supervisor_addon badge addon="core_openwakeword" %}

安装后，该附加组件将通过 Wyoming 集成被发现。

OpenWakeWord 目前仅支持英语唤醒词。这是因为我们缺少具有众多不同说话者的其他语言模型。随着每种语言的更多多说话者模型可用，可以为其他语言训练类似的模型。

_如果你没有运行 Home Assistant OS，openWakeWord 也可以作为 [Docker 容器](https://github.com/rhasspy/wyoming-openwakeword#docker-image)使用。容器运行后，你需要添加 Wyoming 集成，并将其指向该容器的 IP 地址和端口（通常为 10400）。_

## 制作你自己的唤醒词

openWakeWord 的独特之处在于，它能够使用 Piper 生成的虚假语音片段对 Google 基于真实语音片段训练的模型进行微调。这使得无需从真人收集样本就能创建你自己的唤醒词（不过真实样本可以改善效果）。

David 创建了一个 Google Collab 笔记本来创建你自己的 openWakeWord 模型。输入你想要的唤醒词，一小时后你就会得到自己的唤醒词（使用所有 Google Collab 用户都可获得的免费算力）。

要开始使用，请参阅我们新的["创建你自己的唤醒词"教程。][own-wake-word]

用该笔记生成的模型表现相当不错。但它们不会像 Home Assistant 附带的那些模型那样表现优异，后者经过了大量深入训练。

<p class='img'>
<img src="/home-assistant/images/assist/wake_word_enter_target_word.png">
唤醒词生成笔记的截图
</p>

## 其他唤醒词引擎

在 Home Assistant 中，我们提供默认设置，但也允许用户配置其语音助手的每个部分。这也适用于我们的唤醒词。

唤醒词引擎可以通过添加为集成来与 Home Assistant 集成，也可以作为独立程序运行，通过 [Wyoming 协议][wyoming]与 Home Assistant 通信。

<p class='img'>
<img src='/home-assistant/images/blog/2023-10-12-year-of-the-voice-chapter-4/wake-word-integration.png'>
唤醒词如何集成到 Home Assistant 中
</p>

举个例子，我们还提供了 Porcupine（v1）唤醒词引擎。它支持英语、法语、西班牙语和德语的 29 个唤醒词，包括 Computer、Framboise、Manzana 和 Stachelschwein。

{% my supervisor_addon badge addon="47701997_porcupine1" repository_url="https://github.com/rhasspy/hassio-addons" %}

## 复用与改造：创建语音卫星的不同方式

我们基于开放之家（Open Home）理念构建语音助手：一个重视隐私、选择和可持续性的智能家居。可持续性中经常提到的两个词是复用和改造。

由于我们的语音卫星只负责采集音频，因此许多可能躺在"旧科技"抽屉里的设备都可以被赋予新的生命和用途，成为语音卫星。

当通过 USB 采集音频时，我们推荐使用 USB 免提扬声器，因为它们包含音频处理芯片，可以清理音频并增强人声。它们还自带扬声器，外观也颇为符合人们对语音卫星的想象。我们在测试中使用 [Anker PowerConf S330] 获得了很好的效果。它需要先进行固件更新才能与 Home Assistant 一起使用。

_由于 Raspberry Pi 的 USB 端口供电限制，某些 USB 免提扬声器需要使用带供电的 USB 集线器。_

## 将 Home Assistant 变成语音卫星

你可以将运行 Home Assistant 的设备配置为采集音频，将其变成语音助手。为此，你需要插入 USB 麦克风或免提扬声器，并配置 Assist 麦克风附加组件。你的 Home Assistant 设备可能需要重启后麦克风才能使用。

{% my supervisor_addon badge addon="47701997_assist_microphone" repository_url="https://github.com/rhasspy/hassio-addons" %}

<p class='img'>
<img src='/home-assistant/images/blog/2023-10-12-year-of-the-voice-chapter-4/assist-microphone-addon.png'>
连接免提扬声器的 Home Assistant Blue
</p>

## 使用 ESPHome 将任何 ESP32 变成语音卫星

[ESPHome] 是我们的固件，让用户可以轻松为智能家居创建设备。在语音之年第 2 章中，我们为 ESPHome 添加了支持，使其能够在用户按下按钮时接受语音命令。

今天，这一支持得到扩展，任何带有 i2s 麦克风的 ESP32 设备都可以成为 Home Assistant 的语音卫星。

<p class='img'>
<img src='/home-assistant/images/blog/2023-10-12-year-of-the-voice-chapter-4/ESP32-breadboard.jpeg'>
面包板上的语音助手。
</p>

推荐零件：

- 麦克风：[M5Stack PDM MEMS Microphone Unit (SPM1423)](https://shop.m5stack.com/products/pdm-microphone-unit-spm1423) 或 [INMP441 Omnidirectional i2s microphone](https://www.amazon.com/dp/B0821521CV)
- DAC/功放：[MAX98357 I2S 3W Class D Amp DAC](https://www.aliexpress.us/item/3256804094226058.html)

[示例配置](https://github.com/esphome/firmware/blob/main/voice-assistant/m5stack-atom-echo.yaml)

_此方法要求用户具备配置 ESPHome 设备的基本经验。_

## 将任何旧 Raspberry Pi 变成语音卫星

我们发布了 [homeassistant-satellite](https://github.com/synesthesiam/homeassistant-satellite)，它允许你将 USB 麦克风或免提扬声器连接到旧 Raspberry Pi 或任何其他 Linux 计算机，并将其变成 Home Assistant 的语音卫星。

<lite-youtube videoid="JeyZ4HQARMc" videotitle="Wake word demonstration on Raspberry Pi and custom ESP32 board in Home Assistant"></lite-youtube>

_虽然任何 Linux 计算机都可以，但我们建议仅限于基于 ARM 的处理器，因为它们耗能少得多。_

_此方法要求用户知道如何在 Linux 系统上安装应用程序。_

## 面向科学家的语音办公时间

我们希望 Home Assistant 能被用作科学家开发新唤醒词、语音转文本和文本转语音引擎的平台。使用 Home Assistant，你可以在真实场景中作为语音助手的一部分来测试你的模型。Home Assistant 社区热爱新技术，会非常乐于测试并提供反馈。

引擎可以使用 [Wyoming 协议][wyoming]接入 Home Assistant 的语音管道。虽然 Wyoming 协议很小，但对于初次集成的人来说可能不太好上手。如果你是这样的人，请通过 [voice@nabucasa.com](mailto:voice@nabucasa.com) 联系我们，我们会帮助你完成集成。

## 接下来做什么

既然语音助手所有部分的基础已经就绪，我们将更容易分享接下来的工作计划。

我们希望逐步支持人们使用其他语音助手时最常用的任务。这包括支持多个购物清单、计时器和天气预报。

为了提高准确率，openWakeWord 允许使用用户通过自己的语音卫星录制的录音对模型进行进一步微调。我们希望用户能够轻松录制自己的声音，并让 Home Assistant 创建这个改进后的模型。

在语音卫星方面，我们将集成更先进的音频处理，以提高唤醒词和语音转文本的准确率。我们还将再次尝试让唤醒词在 ESPHome 内部运行。

语音卫星的改进需要更先进的硬件，我们的目标是 ESP32 S3 Box 3。这是现已停产的 ESP32 S3 Box（及 lite 版本）的新变体。Espressif 告诉我们，它很快就会上架。

如果你已经拥有 ESP32 S3 Box 变体，你可以安装[我们的 ESPHome 配置](https://github.com/esphome/firmware/tree/main/voice-assistant)，以便在更新可用时接收它们。

## 完美收官！

我们希望你喜欢这些唤醒词，并在家中布置语音卫星。告诉我们进展如何，并与我们分享你的经验。

第 5 章再见！

## 致谢

非常感谢 David Scripka 开发 openWakeWord。感谢 Jesse Hills 在 Mike 和我探索唤醒词架构并帮助 ESPHome 融入其中期间的耐心与支持。非常感谢 Nabu Casa 的所有帮助制作和审阅今天内容的人。

感谢 Home Assistant 社区订阅 [Home Assistant Link][nabucasa]，以支持语音之年以及 Home Assistant、ESPHome 和其他项目的整体开发。

感谢我们的语言负责人将句子支持扩展到各种不同的语言。

<p class='img'>
<img src='/home-assistant/images/blog/2023-10-12-year-of-the-voice-chapter-4/ha-support.png' alt="Thank you for supporting the Home Assistant project">
</p>

[wyoming]: https://github.com/rhasspy/wyoming
[13-tutorial]: /voice_control/thirteen-usd-voice-remote/
[openWakeWord]: https://github.com/dscripka/openWakeWord
[Piper]: https://github.com/rhasspy/piper/
[own-wake-word]: /voice_control/create_wake_word/
[my-wake-word-addon]: https://my.home-assistant.io/redirect/supervisor_addon/?addon=core_openwakeword
[Anker PowerConf S330]: https://www.amazon.com/dp/B09FJ7LWX4
[ESPHome]: https://esphome.io
[nabucasa]: https://www.nabucasa.com
