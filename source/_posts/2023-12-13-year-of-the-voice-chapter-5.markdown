---
layout: post
title: "Year of the Voice - Chapter 5"
description: "更多硬件选项和意图"
date: 2023-12-13 00:00:00
date_formatted: "December 13, 2023"
author: Michael Hansen
comments: true
categories: Assist
og_image: /images/blog/2023-12-13-year-of-the-voice-chapter-5/social.png
---
<p><img src='/home-assistant/images/blog/2023-12-13-year-of-the-voice-chapter-5/social.png' class='no-shadow' /></p>

Home Assistant 的[语音之年]已经落下帷幕！我们在 2023 年的目标是让用户能够用自己的语言通过语音控制 Home Assistant。

2023 年初，Home Assistant 仅支持用英语对部分设备进行基础的文本控制。到这一年结束时，用户已经可以通过语音在 50 多种语言下控制和询问自己的智能家居，支持的设备包括：

- 任何带有麦克风的 [ESPHome] 设备
- Android 手机、平板电脑和智能手表
- 老式模拟电话（[需使用适配器][phone-tutorial]）

Home Assistant 用户现在可以通过混搭语音"管道"的各个组件来创建多个语音助手。Home Assistant Link（前身为 Home Assistant Cloud）订阅者可自动获得 130 多种语言和方言的高质量语音组件。同时也提供完全本地的组件，例如我们的 [Piper] 文字转语音系统，可实现 100% 离线语音控制。

在[第四章]中，我们借助 [openWakeWord] 项目将唤醒词处理直接集成到了 Home Assistant 中。这使得 [M5 ATOM Echo Development Kit][m5-tutorial] 等微型语音卫星可以通过将音频流式传输到 Home Assistant 服务器来卸载唤醒词检测。社区一直在努力训练各种[自定义唤醒词][community-wake-words]，供大家使用，让每个人的语音体验都独一无二。

作为 2023 年的最后一章，我们扩展了可用的语音命令类型，新增了天气、温度和待办事项列表。语音卫星现在能够感知自己所在的区域，同时也有更多硬件/软件选项可供选择。

节日快乐！

<p class='img'>
<lite-youtube videoid="erf7HqTwCGs" videotitle="ESP32-S3-Box running Assist"></lite-youtube>
在 ESP32-S3-BOX 上运行的 Assist。
</p>

<!--more-->

## S3-BOX-3

Espressif 最近发布了 [ESP32-S3-BOX-3]，这是对已停产的 ESP32-S3-BOX（及其"lite"变体）的更新。这款"AIoT"开发套件包含一个 ESP32-S3 芯片、双麦克风、一个小型扬声器和一块屏幕。包装内附带了几个底座，可引出 USB-C 电源接口和用于扩展设备的 GPIO 引脚。

<p class='img'>
<lite-youtube videoid="73QhFefsbbc" videotitle="Assist on the ESP32-S3-Box with custom artwork"></lite-youtube>
在 ESP32-S3-BOX 上运行 Assist，并使用自定义图案。
</p>

[ESPHome] 团队一直在努力为 S3-BOX-3 添加支持，包括自定义显示屏的功能！请查看 [S3-BOX-3 教程][s3-box-tutorial]开始上手。

<p class='img'>
<lite-youtube videoid="HQQfaXTbhvc" videotitle="The Frenck-en Box-3"></lite-youtube>
让 Frenck 作为你的语音助手，共度佳节。
</p>

## 更多语音命令

早在[第一章]中，我们就添加了以下语音命令：

- 打开和关闭灯光及其他设备
- 打开和关闭门窗等
- 设置灯光的亮度和颜色
- 向购物清单中添加物品
- 提问，例如某个区域有哪些窗户是开着的

在第五章中，我们将此列表扩展为：

- 向**待办事项列表**添加条目 - *"把倒垃圾加到我的任务列表里"*
- 获取**室内温度** - *"温度是多少？"*
- 获取当前**天气**状况 - *"天气怎么样？"*
- **取消**卫星唤醒 - *"算了"*

请确保已[公开]你希望 [Assist] 访问的设备，并为其正确命名。当你希望通过更便于语音识别的名称来指代某个设备时，可以随时添加[别名]。例如，为天气实体添加别名"Berlin"，你就可以说 *"Berlin 的天气怎么样？"*。


## 区域感知

语音卫星可以放置在家中的各个角落，在解释诸如*"打开灯光"*之类的命令时，考虑其所在区域非常重要。现在，这条命令将打开卫星所在区域的所有灯光，而*"关闭灯光"*则相反。当然，你仍然可以通过明确指定来控制其他区域的灯光：*"打开卧室的灯光"*。

<p class='img'>
<lite-youtube videoid="pvEe0kVWFNE" videotitle="Area Awareness"></lite-youtube>
语音卫星会利用其所在的区域。
</p>

这只是卫星感知自身*上下文*并相应调整行为的一个小小开端。


## 改进的 Raspberry Pi 卫星

迄今为止，基于 Raspberry Pi 的语音卫星一直使用 Home Assistant 的 websocket API。这存在若干限制，例如需要 API 令牌、无法知道卫星所在的区域，以及无法在 Home Assistant 的界面中进行配置。

我们扩展了 [Wyoming 集成][wyoming]，使其能够直接与[远程卫星][wyoming-satellite]通信。这些卫星会被自动发现，并且可以像基于 ESPHome 的卫星一样进行配置，包括设置区域和语音管道。

支持多种卫星模式，包括：

- **始终流式传输** - 卫星将所有音频流式传输到 Home Assistant
- **检测到语音时传输** - 仅在检测到语音时才传输音频
- **本地唤醒词** - 仅在本地检测到唤醒词时才传输音频

音频清理（例如自动增益控制和噪声抑制）可以在 Home Assistant 或卫星上完成。一块 [Raspberry Pi Zero 2 W][rpi-zero-2w] 的性能足以完成本地音频清理和唤醒词检测，让你可以部署多个卫星而不会给 Home Assistant 服务器带来压力。重复利用你的旧 Raspberry Pi，开启智能家居语音控制之旅吧！

<p class='img'>
<img src='/home-assistant/images/blog/2023-12-13-year-of-the-voice-chapter-5/raspberry_pi_zero2w.png'>
Raspberry Pi Zero 2 W（建议零售价：15 美元）。
</p>


## 敬请期待

虽然语音之年即将结束，但 Home Assistant 中的语音功能才刚刚起步！我，Mike "The Voice" Hansen，将继续留在 Nabu Casa，致力于改进和扩展 Home Assistant 的语音和自然语言能力。

在明年的路线图上，我们计划实现 S3-BOX-3 上的本地唤醒词检测，以及与 GPT 等大语言模型（LLM）的集成。我们也仍在寻找完美的语音卫星硬件：价格低廉、音质出色，同时还能在本地运行开源唤醒词模型。


## 感谢

感谢 Home Assistant 社区订阅 [Home Assistant Link][nabucasa]，以支持语音之年以及 Home Assistant、ESPHome 和其他项目的整体开发。

感谢我们的语言负责人，为各种语言扩展了句子支持。

<p class='img'>
<img src='/home-assistant/images/blog/2023-12-13-year-of-the-voice-chapter-5/ha-support.png' alt="Thank you for supporting the Home Assistant project">
</p>

[Year of the Voice]: /blog/2022/12/20/year-of-voice/
[Chapter 1]: /blog/2023/01/26/year-of-the-voice-chapter-1/
[Chapter 4]: /blog/2023/10/20/year-of-the-voice-chapter-4/
[Assist]: /voice_control/
[exposed]: /voice_control/voice_remote_expose_devices/
[alias]: /voice_control/aliases
[wyoming]: https://github.com/rhasspy/wyoming
[openWakeWord]: https://github.com/dscripka/openWakeWord
[Piper]: https://github.com/rhasspy/piper/
[community-wake-words]: https://github.com/fwartner/home-assistant-wakewords-collection
[ESP32-S3-BOX-3]: https://www.espressif.com/en/news/ESP32-S3-BOX-3
[wyoming]: /integrations/wyoming
[wyoming-satellite]: https://github.com/rhasspy/wyoming-satellite
[rpi-zero-2w]: https://www.raspberrypi.com/products/raspberry-pi-zero-2-w/
[s3-box-tutorial]: /voice_control/s3_box_voice_assistant/
[ESPHome]: https://esphome.io
[nabucasa]: https://www.nabucasa.com
[phone-tutorial]: https://www.home-assistant.io/voice_control/worlds-most-private-voice-assistant/
[m5-tutorial]: /voice_control/thirteen-usd-voice-remote/
