---
layout: post
title: "Year of the Voice - Chapter 2: Let's talk"
description: "与你的智能家居对话，让它也能回应你——尽在我们的全新语音助手功能。"
date: 2023-04-27 00:00:00
date_formatted: "April 27, 2023"
author: Paulus Schoutsen
comments: true
categories: Assist
og_image: /images/blog/2023-04-27-year-of-the-voice-chapter-2/social.png
---
今年是 Home Assistant 的[语音之年]。我们的 2023 年目标是让用户用自己的语言控制 Home Assistant。今天我们呈现第二章，这是朝着这一目标迈进的第二个里程碑。

在[第一章]中，我们专注于意图——即用户想做什么。如今，Home Assistant 社区已将常见的智能家居命令和回复翻译成[45 种语言]，正在逼近 Home Assistant 支持的 62 种语言。

在第二章中，我们将范围从文本扩展到了音频；具体来说，就是把音频（语音）转换为文本，再把文本转换回语音。借助这一功能，[Home Assistant 的 Assist 功能][assist]现在能够为用户提供完整的语音交互界面。

语音助手还需要硬件，所以今天我们发布了针对 Assist 的 ESPHome 支持；此外，我们还将推出"全球最私密的语音助手"。请继续阅读，了解具体内容。

_如需观看本篇博文的视频演示（包括现场演示），请查看[我们直播的录像。][live-stream]_

<lite-youtube videoid="0YJzLIMrnGk" videotitle="World’s Most Private Voice Assistant"></lite-youtube>

[Year of the Voice]: https://www.home-assistant.io/blog/2022/12/20/year-of-voice/
[Chapter 1]: https://www.home-assistant.io/blog/2023/01/26/year-of-the-voice-chapter-1/
[45 languages]: https://ohf-voice.github.io/intents/
[live-stream]: https://youtube.com/live/Tk-pnm7FY7c?feature=share
[assist]: /voice_control/

<!--more-->

## 组建语音助手

全新的 [Assist Pipeline 集成]允许你在一个地方配置构成语音助手的所有组件。

对于语音命令，流水线从音频开始。语音转文本系统确定用户所说的词语，然后将其转发给对话代理。代理从文本中提取意图并由 Home Assistant 执行。此时，"打开灯"就会让你的灯亮起 💡。流水线的最后一部分是文本转语音，代理的回复会被朗读给你听。这可能是一个简单的确认（"灯已打开"），也可能是对问题的回答，例如"哪些灯开着？"

<p class='img'>
<img src='/home-assistant/images/blog/2023-04-27-year-of-the-voice-chapter-2/assist-config.png'>
Home Assistant 中全新 Assist 配置的截图。
</p>

通过全新的语音助手设置页面，用户可以创建多个助手，混合搭配语音服务。想要一个用英国口音回复的美式英语助手？没问题。再要一个监听荷兰语、德语或法语语音命令的助手呢？或者你想把 ChatGPT 也加入其中。你可以创建任意数量的助手，并在 [Assist 对话框]以及 Home Assistant 的语音助手硬件中使用它们。

与众多不同的服务交互意味着可能出问题的地方也很多。为了帮助用户弄清楚哪里出了问题，我们在 Home Assistant 中为语音助手构建了全面的调试工具。你随时可以查看每个语音助手最近 10 次的交互记录。

<p class='img'>
<img src='/home-assistant/images/blog/2023-04-27-year-of-the-voice-chapter-2/assist-debug.png'>
全新 Assist 调试工具的截图。
</p>

[Assist Pipeline integration]: https://www.home-assistant.io/integrations/assist_pipeline/
[Assist dialog]: /voice_control/

## 由 Home Assistant Link 驱动的语音助手

[Home Assistant Link][nc]（前身为 Home Assistant Cloud）订阅除了端到端加密的远程连接外，还包含最先进的语音转文本和文本转语音服务。这使你的语音助手能够说 130 多种语言（包括秘鲁西班牙语等方言），并且响应速度极快。示例：

<audio preload controls src="/home-assistant/images/assist/ha_cloud.mp3"></audio>

作为订阅者，你可以直接在 Home Assistant 中开始使用语音。你无需任何额外的硬件或软件即可上手。

除了为你的语音助手提供高质量的语音转文本和文本转语音之外，你还将支持 Home Assistant 本身的开发。

[立即加入 Home Assistant Link][nc]

[nc]: https://www.nabucasa.com

## 完全本地的语音助手

使用 Home Assistant，你可以确信两件事：一定会有多种选择，而且其中一种选择一定是本地的。我们的语音助手也不例外。

### Piper：我们用于高质量本地文本转语音的新模型

为了让高质量的文本转语音能够在本地运行，我们必须创建自己的文本转语音系统，并针对在 Raspberry Pi 4 上运行进行了优化。它叫做 Piper。

<img style='width: 100%' src='/home-assistant/images/assist/piper-logo.svg' alt='Piper logo' class='no-shadow'>

Piper 使用[现代机器学习算法][mm-algo]来实现逼真的语音效果，同时仍能快速生成音频。在 Raspberry Pi 4 上，Piper 只需 1 秒的处理时间就能生成 2 秒的音频。更强大的 CPU（如 Intel Core i5）则能在相同时间内生成 17 秒的音频。示例：

<audio preload controls src="/home-assistant/images/assist/piper.wav"></audio>

_更多示例请参见 [Piper 网站][piper-samples]_

Home Assistant 现已提供 {% my supervisor_addon addon="core_piper" title="add-on with Piper" %}，包含[18 种语言的 40 多种声音][piper-samples]，包括：加泰罗尼亚语、丹麦语、德语、英语、西班牙语、芬兰语、法语、希腊语、意大利语、哈萨克语、尼泊尔语、荷兰语、挪威语、波兰语、巴西葡萄牙语、乌克兰语、越南语和中文。Piper 的声音由[开放的音频数据集][open-audio]训练而来，其中许多来自[志愿者朗读的免费有声读物][audiobook]。如果你有兴趣贡献自己的声音，[请告诉我们！][contact]

你也可以[将 Piper 作为独立的 Docker 容器运行](https://hub.docker.com/r/rhasspy/wyoming-piper)。

[mm-algo]: https://github.com/jaywalnut310/vits/
[piper-samples]: https://rhasspy.github.io/piper-samples
[open-audio]: http://www.openslr.org/
[audiobook]: https://librivox.org/
[contact]: mailto:voice@nabucasa.com

### 使用 OpenAI Whisper 进行本地语音转文本

[Whisper] 是 OpenAI 创建的一个可在本地运行的开源语音转文本模型。自 2022 年发布以来，开源社区通过 [whisper.cpp] 和 [faster-whisper] 等项目不断改进 Whisper，使其能够在性能较弱的硬件上运行。在不到一年的进展中，Whisper 现在已能够在小型服务器和单板计算机上为[数十种语言][whisper-lang]提供语音转文本功能！

Home Assistant 现已提供 {% my supervisor_addon addon="core_whisper" title="add-on using faster-whisper" %}。在 Raspberry Pi 4 上，处理语音命令大约需要 7 秒，占用约 200 MB 内存。Intel Core i5 或更好的 CPU 能够实现亚秒级的响应时间，并可运行更大（也更准确）的 Whisper 版本。

你也可以[将 Whisper 作为独立的 Docker 容器运行](https://hub.docker.com/r/rhasspy/wyoming-whisper)。

[Whisper]: https://github.com/openai/whisper
[whisper-lang]: https://github.com/openai/whisper#available-models-and-languages
[whisper.cpp]: https://github.com/ggerganov/whisper.cpp
[faster-whisper]: https://github.com/guillaumekln/faster-whisper/

## Wyoming：语音助手的粘合剂

语音助手有许多共同的功能，例如语音转文本、意图识别和文本转语音。我们创建了 [Wyoming 协议][Wyoming]，为与语音助手服务通信提供一小组标准消息，包括流式传输音频的能力。

Wyoming 让开发者可以专注于语音服务的核心，而不必绑定到特定的网络协议栈（如 HTTP 或 MQTT）。该协议与即将推出的 [Rhasspy 3.0 版本][Rhasspy]兼容，因此两个项目可以共享语音服务。

通过 Wyoming，我们希望推动一个更具互操作性的开放语音生态系统，让跨项目和跨平台共享组件变得容易。希望试验新语音技术的开发者和科学家只需实现一小组消息，即可与其他语音助手项目集成。

上文提到的 Whisper 和 Piper 附加组件通过全新的 [Wyoming 集成]集成到 Home Assistant 中。Wyoming 服务也可以在其他机器上运行，并仍然集成到 Home Assistant 中。

[Wyoming]: https://github.com/rhasspy/rhasspy3/blob/master/docs/wyoming.md
[Rhasspy]: https://github.com/rhasspy/rhasspy3/
[Wyoming integration]: https://www.home-assistant.io/integrations/wyoming/

## 由 ESPHome 驱动的语音助手

[ESPHome] 是我们面向微控制器的软件。用户无需编程，只需在 YAML 文件中定义传感器的连接方式。ESPHome 会读取该文件，并在你的微控制器上生成并安装软件，使这些数据可以在 Home Assistant 中访问。

今天我们发布了使用 ESPHome 构建语音助手的支持。将麦克风连接到你的 ESPHome 设备，你就可以用语音控制你的智能家居。再加上一个扬声器，智能家居就会开口回应。

<lite-youtube videoid="w6QxGdxVMJs" videotitle="$13 voice assistant for Home Assistant"></lite-youtube>

我们一直专注于 [M5STACK ATOM Echo][atom-echo] 进行测试和开发。只需 13 美元，它就能在一个漂亮的小盒子里提供麦克风和扬声器。我们创建了一个教程，可以直接从浏览器将这个设备变成语音助手！

[教程：为 Home Assistant 打造一个 13 美元的语音助手。](https://www.home-assistant.io/voice_control/thirteen-usd-voice-remote/)

[ESPHome 语音助手文档。](https://esphome.io/components/voice_assistant.html)

[ESPHome]: https://esphome.io
[atom-echo]: https://shop.m5stack.com/products/atom-echo-smart-speaker-dev-kit

## 全球最私密的语音助手

如果你要设计全球最私密的语音助手，它会具备哪些功能？首先，它应该只在你准备说话时才监听，而不是一直监听。而且当它回应时，应该只有你能听到。这听起来莫名地熟悉……🤔

一部电话！不，不是你口袋里那个毫无特色的矩形设备，而是模拟电话。这些奇妙的生物曾凭借卷曲的电话线和独特的外观统治过地球，与你的风格相得益彰。模拟电话拥有难以超越的熟悉界面：拿起电话即可听/说，说完放下即可。

借助 Home Assistant 全新的[网络电话（Voice-over-IP）集成][voip]，你现在可以使用"老式"电话来控制你的智能家居！

<lite-youtube videoid="0YJzLIMrnGk" videotitle="World’s Most Private Voice Assistant"></lite-youtube>

通过配置摘机自动拨号，你的电话在你拿起时会自动呼叫 Home Assistant。说出你的语音命令或问题，然后聆听回应。对话可以随心持续：继续说更多的命令/问题，或者直接挂断。你可以为每个 VoIP 适配器分配一个独特的语音助手/流水线，从而为特定语言配备专用电话。

我们最初的工作重点是支持 [Grandstream HT801 网络电话盒][ht801]。它适用于任何带有 RJ11 接口的电话，并直接连接到 Home Assistant，无需额外的服务器。

[教程：打造你自己的全球最私密语音助手](https://www.home-assistant.io/voice_control/worlds-most-private-voice-assistant/)


<p class='img'>
<lite-youtube videoid="eLx8_NAqptk" videotitle="World’s Most Private Voice Assistant meets ChatGPT"></lite-youtube>
使用 OpenAI 集成为你的语音助手赋予个性。
</p>

[voip]: https://www.home-assistant.io/integrations/voip/
[ht801]: https://www.amazon.com/dp/B06XW1BQHC

_本页面上的某些链接是联盟营销链接，通过这些链接进行的购买将为 Home Assistant 项目提供支持。_
