---
layout: post
title: "On device wake word on ESP32-S3 is here - Voice: Chapter 6"
description: "This chapter brings on-device wake word detection (microWakeWord), customization for sentence triggers, additional intents for controlling devices, and better error messages."
date: 2024-02-21 00:00:00
date_formatted: "February 21, 2024"
author: Michael Hansen
comments: true
categories: Assist
og_image: /images/blog/2024-02-21-voice-chapter-6/social.jpg
---
**简而言之：** 我们新增了设备端唤醒词检测（microWakeWord）！它比在 Home Assistant 中处理唤醒词更快、更具可扩展性。我们将继续支持在 Home Assistant 中进行唤醒词处理。此外还有更多新内容：句子触发器支持更多自定义选项、新增了控制更多设备的意图（intent），以及更好的错误消息和调试工具。

<p class='img'>
<lite-youtube videoid="NQIv3nsu7dE" videotitle="Voice - Chapter 6 Livestream"></lite-youtube>
观看完整的语音篇第 6 章直播
</p>

2023 年的[语音之年]为用户用自己的语言控制 Home Assistant 打下了坚实的基础。

我们将继续改进 [Assist]，包括：

- [句子触发器]的更多自定义选项
- 更好的错误消息和[调试工具]
- 新增用于控制阀门、吸尘器和媒体播放器的[意图]

哦，还有"最后一件事"：**ESPHome 中的设备端开源唤醒词检测！** 🥳🥳🥳

观看这段视频，了解新的 [microWakeWord] 系统在 [ESP32-S3-BOX-3] 上运行，与另一个在 Home Assistant 内部进行唤醒词检测的系统对比：

<p class='img'>
<lite-youtube videoid="oSKBWtBJyDE" videotitle="On-device wake word is here! Demonstrating microWakeWord on the ESP32-S3-BOX-3 in Home Assistant."></lite-youtube>
设备端与流式唤醒词
</p>

<!--more-->

## microWakeWord

得益于 [Kevin Ahrendt] 创作的出色的 [microWakeWord]，ESPHome 现在可以在 [ESP32-S3-BOX-3] 等设备上执行唤醒词检测。
你现在就可以[将其安装到你的 S3-BOX-3 上][s3-box-tutorial]进行尝试。

在[第 4 章]中，我们使用 [openWakeWord] 添加了唤醒词检测。遗憾的是，openWakeWord 的体积太大，无法在 S3-BOX-3 这类低功耗设备上运行。
因此我们选择在 Home Assistant 内部运行唤醒词检测。

<p><img src='/images/blog/2024-02-21-voice-chapter-6/challenge.png' class='no-shadow' /></p>

在 HA 中进行唤醒词检测，可以让 [M5 ATOM Echo 开发套件][m5-tutorial]这类微型设备只负责传输音频，而让所有处理都在其他地方完成。这非常棒，因为它可以让使用简单 ESP32 芯片的低功耗设备变身语音助手，即使它们不具备检测唤醒词所需的算力。
缺点是添加更多语音助手需要在 HA 中占用更多 CPU 资源，并产生更多网络流量。

于是 microWakeWord 应运而生。Kevin Ahrendt 在 [Self Hosted](https://selfhosted.show/) 播客上收听了对 Home Assistant 创始人 Paulus Schoutsen 的采访后，基于[谷歌的 Inception 神经网络](https://towardsdatascience.com/a-simple-guide-to-the-versions-of-the-inception-network-7fc52b863202)创建了一个模型。作为 [ESPHome] 的现有贡献者，Kevin 成功让这个新模型在 S3-BOX-3 内部的 ESP32-S3 芯片上运行起来！_（它也适用于现已停产的 S3-BOX 和 S3-BOX-Lite）_

Kevin 为 microWakeWord 的发布训练了[三个模型](https://github.com/esphome/micro-wake-word-models/tree/main/models)：

* "okay nabu"
* "hey jarvis"
* "alexa"

你现在可以按照 [ESP32-S3-BOX 教程][s3-box-tutorial]亲自尝试。更改默认的 "okay nabu" 唤醒词需要调整你的 [ESPHome 配置](https://beta.esphome.io/components/micro_wake_word.html)并重新编译固件，这可能耗时较长，并且需要一台内存超过 2GB 的机器。

我们感谢 Kevin 开发了 microWakeWord，并让它成为开放之家的一部分！

## 句子触发器响应

为 Assist 添加自定义句子就像向自动化添加[句子触发器][sentence triggers]一样简单。这让你可以用任何想要的句子来触发 Home Assistant 中的任意动作。

现在，借助 HA 2024.2 中新的[对话响应]动作，你还可以自定义回复给你的语音或文字内容。使用[模板](/docs/automation/trigger-data/#sentence-triggers)，你的响应可以引用家中当前的状态。

<p><img src='/images/blog/2024-02-21-voice-chapter-6/assist-custom-response-editor.png' class='no-shadow' /></p>

你还可以在句子触发器中引用[通配符](/docs/automation/trigger/#sentence-wildcards)。例如，句子触发器：

```
play {album} by {artist}
```

可以有这样的响应：

{% raw %}
```
Playing {{ trigger.slots.album }} by {{ trigger.slots.artist }}
```
{% endraw %}

同时调用媒体服务。

你现在就可以在我们的自动化编辑器中体验句子触发器和自定义对话响应，点击这里：
[![打开你的 Home Assistant 实例并显示你的自动化。](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)

## 改进的错误和调试

Assist 用户对"抱歉，我没能理解这句话"这句话再熟悉不过了。出现这个通用错误消息的原因有很多，例如：

* 句子没有匹配到任何已知的[意图](https://github.com/home-assistant/intents)
* 设备/区域名称不匹配
* 某个区域中没有特定类型的设备（灯、窗户等）

从 HA 2024.2 开始，Assist 会针对上述每种情况提供不同的错误消息。

<img class="no-shadow" src='/images/blog/2024-02/assist-errors.png' alt='Screenshot showing the new errors Assist will return in case the intention is understood, but something else is missing.'>

现在，如果遇到错误，你就知道该从哪里入手排查了！首先要检查的是你的设备是否已[暴露给 Assist](/voice_control/voice_remote_expose_devices/)。某些类型的设备（如灯）默认已暴露。其他设备（如锁）则没有，必须手动暴露。

设备暴露之后，请确保已添加合适的[别名](/voice_control/aliases)，这样 Assist 就能准确知道你会如何称呼它们。设备和区域可以有多个别名，甚至可以是多种语言的，因此可以满足每个人的偏好。

如果仍然遇到问题，[Assist 调试工具][debugging tools]也得到了改进。使用该工具，你可以看到 Assist 是如何解析一个句子的，包括缺失的部分。

<p><img src='/images/blog/2024-02-21-voice-chapter-6/debug_tool.png' class='no-shadow' /></p>

[![打开你的 Home Assistant 实例并显示你的 Assist 开发者工具。](https://my.home-assistant.io/badges/developer_assist.svg)](https://my.home-assistant.io/redirect/developer_assist/)

我们的社区[语言负责人](https://developers.home-assistant.io/docs/voice/language-leaders)正在努力为 Assist 翻译句子。如果你有希望添加的新句子建议，请在[意图仓库](https://github.com/home-assistant/intents)上创建 issue，或发邮件至 voice@nabucasa.com 联系我们


## 感谢

感谢 Home Assistant 社区订阅 [Home Assistant Link][nabucasa]（前身为 Home Assistant Cloud），以支持语音以及 Home Assistant、ESPHome 和其他项目的整体开发。

感谢我们的语言负责人将句子支持扩展到各种不同的语言。

<p class='img'>
<img src='/images/blog/2024-02-21-voice-chapter-6/ha-support.png' alt="Thank you for supporting the Home Assistant project">
</p>

[Year of the Voice]: /blog/2022/12/20/year-of-voice/
[Assist]: /voice_control/
[exposed]: /voice_control/voice_remote_expose_devices/
[alias]: /voice_control/aliases
[wyoming]: https://github.com/rhasspy/wyoming
[openWakeWord]: https://github.com/dscripka/openWakeWord
[Piper]: https://github.com/rhasspy/piper/
[wyoming-satellite]: https://github.com/rhasspy/wyoming-satellite
[s3-box-tutorial]: /voice_control/s3_box_voice_assistant/
[ESP32-S3-BOX-3]: https://www.espressif.com/en/news/ESP32-S3-BOX-3
[ESPHome]: https://esphome.io
[nabucasa]: https://www.nabucasa.com
[sentence triggers]: /docs/automation/trigger/#sentence-trigger
[conversation response]: /actions/set_conversation_response/
[microWakeWord]: https://github.com/kahrendt/microWakeWord
[Kevin Ahrendt]: https://www.kevinahrendt.com/
[debugging tools]: /voice_control/troubleshooting/#test-a-sentence-per-language-without-voice-without-executing-commands
[intents]: https://developers.home-assistant.io/docs/intent_builtin
[Chapter 4]: /blog/2023/10/12/year-of-the-voice-chapter-4-wakewords/
[m5-tutorial]: /voice_control/thirteen-usd-voice-remote/
