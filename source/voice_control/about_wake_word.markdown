---
title: "Home Assistant 处理唤醒词的方式"
related:
  - docs: /voice_control/thirteen-usd-voice-remote/
    title: 创建一个 13 美元的语音助手
  - docs: /voice_control/create_wake_word/
    title: 创建你自己的唤醒词
  - docs: /voice_control/voice_remote_cloud_assistant/
    title: 使用 Home Assistant Link 创建助手
  - docs: /voice_control/voice_remote_local_assistant/
    title: 创建本地助手
  - docs: /voice_control/best_practices/)
    title: Assist 的最佳实践
---
## 挑战

- 唤醒词必须被极快地处理：语音助手不能在说出唤醒词 5 秒后才开始监听。
- 误报的空间很小。
- 唤醒词处理基于计算密集型的 AI 模型。
- 语音卫星设备通常没有太多算力，因此唤醒词引擎需要硬件专家来优化模型，使其流畅运行。

## 方案

为了避免受限于特定硬件，唤醒词检测在 Home Assistant 内部完成。语音卫星设备持续采样房间中的音频以监听语音。当它检测到语音时，卫星设备会将音频发送到 Home Assistant，由其检查是否说出了唤醒词，并处理随后的命令。

这意味着任何能传输音频流的设备都可以变成语音卫星，即使它的性能不足以在本地运行唤醒词检测。这也让我们的开发者社区可以试验唤醒词模型，而无需将模型缩小到能在低功耗语音卫星设备上运行。

{% note %}
**移动设备的例外**：像 Android 手机这样的移动设备通过 [Home Assistant Companion App](https://companion.home-assistant.io/) 使用 microWakeWord 在设备上进行唤醒词检测。这可以延长电池续航，并确保即使网络连接不可靠或不可用时，唤醒词检测也能正常工作。只有在检测到唤醒词后，设备才会将音频发送到 Home Assistant。了解更多关于 [Android 上的 Assist](/home-assistant/voice_control/android/#about-wake-word-detection-on-android)。
{% endnote %}

<p class='img'>
<img src='/home-assistant/images/blog/2023-10-12-year-of-the-voice-chapter-4/wake-word-architecture.png'>
唤醒词架构概览
</p>

### 这种方案的缺点

1. 不同设备捕获的音频质量不同。带有多个麦克风和音频处理芯片的免提扬声器可以非常清晰地捕获语音。而只有一个麦克风且没有后处理的设备呢？就没那么好了。我们通过 Home Assistant 内部的音频后处理来弥补较差的音频质量，用户也可以使用更好的语音转文本模型来提高准确性，例如 Home Assistant Link 中附带的模型。

2. 每个卫星设备在传输音频流时都需要 Home Assistant 内部的持续资源。目前，用户可以让 5 个语音卫星设备同时传输音频流，而不会让 Raspberry Pi 4 不堪重负。为了扩展规模，我们更新了 [Wyoming 协议][wyoming]，允许用户在外部服务器上运行唤醒词检测。

## 关于 openWakeWord 应用

Home Assistant 的唤醒词利用了 David Scripka 开发的一个名为 [openWakeWord] 的新项目。该项目具有实际可用的准确性，可以在普通硬件上运行，而且任何人都可以[训练自己唤醒词的基础模型][own-wake-word]。

<p class='img'>
<img src='/home-assistant/images/blog/2023-10-12-year-of-the-voice-chapter-4/pick-wake-word.png'>
用户可以为每个已配置的语音助手选择要监听的唤醒词
</p>

### 挑战

openWakeWord 的创建基于 4 个目标：

- 足够快，可用于实际使用。
- 足够准确，可用于实际使用。
- 拥有简单的模型架构和推理过程。
- 训练新模型几乎不需要手动收集数据。

### 训练模型

openWakeWord 围绕一个由 Google 训练并使用文本转语音系统 [Piper] 微调的开源音频嵌入模型构建。Piper 为每个唤醒词生成数千个音频片段，创建不同说话人的变体。然后对这些音频片段进行增强，使其听起来像是在多种类型的房间中、在距麦克风特定距离处、以不同语速说出的。最后，在将这些片段送入训练过程以生成唤醒词模型之前，会将它们与音乐、环境声音和对话等背景噪声混合。

<p class='img'>
<img src='/home-assistant/images/blog/2023-10-12-year-of-the-voice-chapter-4/open-wake-word-architecture.png'>
openWakeWord 训练流程概览。
</p>

### 支持的语言

openWakeWord 目前仅支持英语唤醒词。这是因为其他语言仍然缺乏具有众多不同说话人的模型。随着每种语言有更多多说话人模型可用，可以为其他语言训练类似的模型。

### Docker 中的 openWakeWord

如果你没有运行 Home Assistant OS，openWakeWord 也可以作为 [Docker 容器](https://github.com/rhasspy/wyoming-openwakeword#docker-image)使用。容器运行后，你需要添加 Wyoming 集成（integration），并将其指向该容器的 IP 地址和端口（通常为 10400）。

## 其他唤醒词引擎

Home Assistant 自带默认设置，但允许用户配置语音助手的每个部分。这也适用于唤醒词。

你可以将其他唤醒词引擎作为集成（integration）添加，或者将它们作为独立程序运行，通过 [Wyoming 协议](https://github.com/rhasspy/wyoming)与 Home Assistant 通信。

<p class='img'>
<img src='/home-assistant/images/blog/2023-10-12-year-of-the-voice-chapter-4/wake-word-integration.png'>
唤醒词如何集成到 Home Assistant 中
</p>

举个例子，我们还提供了 **Porcupine (v1)** 唤醒词引擎。它支持英语、法语、西班牙语和德语的 29 个唤醒词。这些唤醒词包括 *Computer*、*Framboise*、*Manzana* 和 *Stachelschwein*。

## 关于设备端唤醒词处理（microWakeWord）

由 [Kevin Ahrendt](https://www.kevinahrendt.com/) 创建的 [microWakeWord](https://github.com/kahrendt/microWakeWord) 可以在 ESP32-S3-BOX-3 和 Android 手机等设备上实现设备端唤醒词检测。

由于 openWakeWord 太大，无法在 S3-BOX-3 等低功耗设备上运行，因此 openWakeWord 在 Home Assistant 服务器上运行唤醒词检测。

在 Home Assistant 上进行唤醒词检测，可以让 [M5 ATOM Echo Development Kit](/home-assistant/voice_control/thirteen-usd-voice-remote/) 等低功耗设备只需传输音频流，而让所有处理在其他地方进行。
缺点是添加更多语音助手需要 Home Assistant 使用更多 CPU，并产生更多网络流量。

于是有了 *microWakeWord*；这是一个基于 [Google 的 Inception 神经网络](https://towardsdatascience.com/a-simple-guide-to-the-versions-of-the-inception-network-7fc52b863202)的更轻量级模型。由于这个新模型不那么庞大，它可以在带有 ESP32 芯片的低功耗设备上运行，例如 S3-BOX-3 内部的 ESP32-S3 芯片，也可以在 Android 手机上运行。*（对于 ESPHome 设备，它也适用于现已停产的 S3-BOX 和 S3-BOX-Lite）*。

目前，已为 microWakeWord 训练了[三个模型](https://github.com/esphome/micro-wake-word-models/tree/main/models)：

- *okay nabu*
- *hey jarvis*
- *alexa*

## 试试吧！

有几种简单的方式可以开始使用唤醒词：

- 按照[13 美元语音助手][13-tutorial]的指南操作。本教程使用小巧的 ATOM Echo，通过 openWakeWord 检测唤醒词。
- 按照指南设置 [ESP32-S3-BOX-3 语音助手](/home-assistant/voice_control/s3_box_voice_assistant/)。本教程使用带显示屏的更大的 S3-BOX-3 设备。它可以使用 openWakeWord 检测唤醒词，也可以使用 microWakeWord 进行设备端唤醒词检测。
- [Android 版 Home Assistant Companion App](/home-assistant/voice_control/android/) 支持使用 microWakeWord 进行设备端唤醒词检测。即使手机已锁定或应用在后台运行，"Hey Nabu"、"Hey Jarvis" 和 "Hey Mycroft" 等唤醒词也能正常工作。

[13-tutorial]: /voice_control/thirteen-usd-voice-remote/
[openWakeWord]: https://github.com/dscripka/openWakeWord
[own-wake-word]: /voice_control/create_wake_word/
[Piper]: https://github.com/rhasspy/piper/
[wyoming]: https://github.com/rhasspy/wyoming
