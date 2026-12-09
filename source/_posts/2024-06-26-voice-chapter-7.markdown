---
layout: post
title: "语音第 7 章——强力升级的唤醒词与计时器"
description: "MicroWakeWord v2 带来了巨大改进，我们还推出了高级计时器。"
date: 2024-06-26 00:00:01
date_formatted: "June 26, 2024"
author: Mike Hansen
comments: true
categories: Assist
og_image: /images/blog/2024-06-voice-chapter-7/art.jpg
---
本章可能是迄今为止功能最丰富的一章，带来了呼声极高的计时器功能、唤醒词的重大改进，以及甚至超越大型科技公司语音助手的实验性技术。

<lite-youtube videoid="nLLO4u2Tbbo" videotitle="Voice - Chapter 7 live stream"></lite-youtube>

欢迎来到语音第七章，今天的内容包括：

- [microWakeWord 的重大进展](#big-things-for-microwakeword)
- [计时器来了！](#timers-are-here)
- [计时器控制设备](#timers-control-devices)
- [AI 掌控](#ai-in-control)
- [用脚本扩展 LLM](#expand-an-llm-with-scripts)
- [增强的媒体控制](#enhanced-media-control)
- [更轻松地更新你的语音助手](#easier-updates-for-your-voice-assistant)

<!--more-->

## microWakeWord 的重大进展

今年年初，唤醒词检测只能在 Home Assistant 本身上运行。语音设备会将所有音频传送给 Home Assistant，由它监听支持的唤醒词，例如"Hey Jarvis"或"Okay Nabu"。这样做的缺点是，你的设备（比如一台 Raspberry Pi）只能支持少数几个语音卫星设备，而且响应总会有延迟。我们深知唤醒词检测在设备上运行的好处，但当时缺乏优秀的开源方案。

[Kevin Ahrendt](https://github.com/kahrendt) 曾是一位数学教授，他在业余时间承担了这项任务，创建了 [microWakeWord](https://github.com/kahrendt/microWakeWord)。这是一个针对微控制器优化的唤醒词引擎，能够快速、可靠地运行。它是为 ESPHome 开发的，但也可以独立使用，并采用 Apache 2.0 开源许可证。从此再也不会有人需要为唤醒词付费了。

在[第六章直播](https://www.youtube.com/live/NQIv3nsu7dE?si=9RZy-LpcRLiMjGg3&t=863)中，我们深入探讨了如何在如此精简的硬件上实现这种语音处理（我们说的是上世纪 90 年代末 PC 级别的内存和 CPU 性能）。正是在上一章中，我们发布了 [microWakeWord v1](/home-assistant/blog/2024/02/21/voice-chapter-6/)，当时它只能在 ESP32-S3 芯片上运行。从那以后发生了很多事情，而且一切都*棒极了*。

### microWakeWord 和 Kevin 加入团队 <!-- omit in toc -->

我们自豪地宣布，microWakeWord 已成为[开放之家基金会](https://www.openhomefoundation.org/)（OHF）的合作伙伴。该基金会拥有并支持 Home Assistant、ESPHome 以及我们的文本转语音引擎 Piper。合作伙伴地位认可了 microWakeWord 作为开放之家的重要技术。

Home Assistant Link（前身为 Home Assistant Cloud）背后的公司 Nabu Casa 没有任何投资者，其唯一宗旨是服务于开放之家基金会。它赚取的收入用于聘请开发人员从事 Home Assistant 和其他开放之家项目的开发。他们一直是语音开发的推动力量，并正在构建自己的[基于 ESPHome 的语音硬件](/home-assistant/blog/2024/06/12/roadmap-2024h1/#current-priority-2-make-assist-easier-to-start-with)，让任何人都能享受注重隐私的语音助手。

Kevin 的贡献对我们语音相关的工作已经非常宝贵。因此，我们非常兴奋地宣布，Kevin 已加入 Nabu Casa，初期将专注于 microWakeWord 以及 ESPHome 中的语音处理。

为了支持 Home Assistant、ESPHome、语音助手等方面的这些工作，请考虑订阅 [Home Assistant Link](https://www.nabucasa.com/)。

### 3 倍唤醒词和 2 倍准确率 <!-- omit in toc -->

Kevin 一直在努力改进 microWakeWord，我们很高兴地宣布版本 2 即将发布，并将包含在下一个 ESPHome 版本中。它运行速度快得多，准确率也有所提升。

<p class='img'><lite-youtube videoid="LbS3Udx36H8" videotitle="Multiple wake words on a single esp32 device"></lite-youtube>
$13 的 Atom Echo 在设备上同时运行两个唤醒词！</p>

当我们说新模型更快时，是指快了很多。它现在不仅可以在普通 ESP32 芯片上运行，这些芯片还能**同时运行三个唤醒词**！我们尚未在 Home Assistant 中添加此功能，但请期待能够触发你的荷兰语和英语语音助手，各自使用自己的唤醒词。

新性能并没有以牺牲准确率为代价——恰恰相反。**新模型的表现是 microWakeWord v1 的两倍**，尤其是当你利用其[语音活动检测](https://en.wikipedia.org/wiki/Voice_activity_detection)功能时。我们很想将我们的模型与商业竞争对手进行基准测试，但"每小时误触发次数"被大多数公司视为商业机密，不会公开。

<img src='/home-assistant/images/blog/2024-06-voice-chapter-7/mWW-v1-vs-v2.png' style='border: 0;box-shadow: none;' alt="Picovoice benchmark microWakeWord v1 vs v2">

上图显示了 Picovoice 基准测试的结果，该测试使用来自真实说话者的数百个唤醒词样本，分布在 24 小时内，并混入真实的背景噪音。测试中还叠加了不含唤醒词的英语口语句子，以测试误触发，即在实际上没有说出唤醒词时触发。我们可以提高模型的置信度，这会降低误触发的可能性，但也会降低接受唤醒词的可能性。v2 在各方面都优于 v1，在良好的条件下，其表现几乎是 v1 的两倍！

microWakeWord 的下一步是提高对非英语母语人士的准确率。这需要我们收集世界各地的人们说唤醒词的录音。我们正在开发一个网站，让任何人都能直接通过手机轻松参与。

## 计时器来了！

有求必应——今年二月，[我们询问了社区](https://community.home-assistant.io/t/poll-what-do-you-use-your-voice-assistant-for-what-do-you-expect-it-to-do-multiple-selections/693669)希望语音助手具备哪些功能，除了控制设备和响应唤醒词之外，计时器是呼声第三高的功能。这只是[我们的路线图](/home-assistant/blog/2024/06/12/roadmap-2024h1/)帮助我们发现差距并构建解决方案的一个例子。

先说重要的部分：**是的，你可以拥有多个计时器**。这些短期计时器让用户可以在一段时间后收到提醒。例如，如果你在煮鸡蛋，可以设置一个计时器来提醒你把鸡蛋取出来。每个计时器都有一个时长，还可以选择一个名称。

用户可以使用语音来创建、取消、暂停、恢复计时器以及更改计时器的时长：

 - "创建一个 5 分钟的计时器"
 - "为披萨创建一个 15 分钟的计时器"
 - "取消我的计时器"
 - "给我的 5 分钟计时器加 2 分钟"
 - "从我的披萨计时器中减去 3 分钟"

当你为计时器命名后，在多个计时器同时运行时就更容易区分，因为你可以通过名称或时长来引用它（"取消披萨计时器"或"取消 15 分钟计时器"）。

<p class='img'><lite-youtube videoid="v3mNdTsX4J0" videotitle="Voice timers with countdown text and loading bar"></lite-youtube>在 S3 Box 上运行的计时器，带有倒计时文本和加载条！</p>

计时器现已在连接到最新版本 Home Assistant 的 ESPHome 和 Wyoming 语音卫星设备上可用。如果你使用我们为 Atom Echo Dev Kit 或 ESP32-S3 Box 3 提供的固件，请更新到最新版本以获得计时器支持。

## 计时器控制设备

在开发计时器功能时，我们想到：为什么要把用户限制在倒计时结束后只播放提示音呢？如果任何命令都可以延迟执行呢？

<p class='img'><lite-youtube videoid="rgf5t3vn7TQ" videotitle="Using timers to control devices"></lite-youtube>一个控制灯光的计时器</p>

因此在这个版本中，用户现在可以让**任何语音命令**延迟执行："10 分钟后关灯"。时间一到，该语音命令的文本将由听到延迟命令的同一个语音助手处理。不过要小心，与普通语音计时器不同，这些延迟命令无法取消或修改。

 - 5 分钟后关灯
 - 10 分钟后暂停电视
 - 5 分钟后打开百叶窗

大型语言模型（LLM）也能够创建延迟命令，例如说"我今晚要早点睡觉"，可能会让 LLM 向自己发送一个延迟命令，以便更早开始睡前流程。

## AI 掌控

说到 LLM，我们的 Home Assistant 2024.6 更新允许 [AI 代理控制你的设备](/home-assistant/blog/2024/06/05/release-20246/#voice--assist)。这是我们在[最近的一篇博客](/home-assistant/blog/2024/06/07/ai-agents-for-the-smart-home/)中概述的更广泛 AI 战略的一部分。它将成为未来智能家居的重要组成部分，而 Home Assistant 因其对隐私和选择的重视，将成为 AI 的最佳平台。我们知道它并不适合所有人，也尚未准备好被大规模采用，但我们正在让它可供实验。今天就在你的语音硬件上试试吧，设备控制目前可在 [Google AI](/home-assistant/integrations/google_generative_ai_conversation/) 和 [OpenAI](/home-assistant/integrations/openai_conversation/) 上使用。

## 用脚本扩展 LLM

为了让扩展 LLM 的功能更加容易，Home Assistant 2024.7（下周发布）将允许 LLM 访问经批准的脚本。这让你可以精确控制 LLM 在特定情况下的行为，同时保留 AI 所擅长的灵活性和自然语言处理能力。

<img src='/home-assistant/images/blog/2024-06-voice-chapter-7/voice-script.png' alt="Exposing voice scripts to Assist in Home Assistant Voice settings" class='no-shadow'>

例如，告诉 LLM 对话代理你要出门，可能会导致一些意想不到的行为，比如关闭你希望保持开启的设备。要解决这个问题，可以创建一个"离家"脚本，让它完全按照你的意愿执行，并将其暴露给 Assist。你还可以在脚本中添加字段，进一步引导 LLM，例如为短途或长途外出设置不同的行为。现在，当你说"我出去几分钟"之类的话时，使用该脚本它会锁门，但不会关闭空调。

## 增强的媒体控制

Assist 现在可以通过简单的命令控制媒体播放器，例如"暂停"、"继续"、"下一个"和"将音量设置为 100%"。虽然表面上很简单，但背后隐藏着很多复杂性。设想一个客厅里有两个媒体播放器：一个处于暂停状态的智能音箱和一台正在播放的电视。如果用户说"暂停"，电视将被暂停，因为它是当前唯一正在播放的媒体播放器。然而，如果用户随后说"继续"，Assist 只会恢复电视，因为它是最后一个被暂停的媒体播放器。

<p class='img'><lite-youtube videoid="pFmwY-k5IcU" videotitle="Demo of media player commands of Home Assistant Assist"></lite-youtube>媒体控制实战</p>

媒体播放器可以通过名称（"暂停电视"）或区域（"继续厨房的音乐"）来指定。如果未提供，则使用语音卫星设备所在的区域和楼层来确定要控制哪些媒体播放器。因此，"暂停"会先查找当前区域中正在播放的媒体播放器，然后是当前楼层。

## 更轻松地更新你的语音助手

我们的语音卫星设备由 ESPHome 驱动，这是我们的开源框架，用于制造各种私密、安全且可靠的智能家居设备。我们会定期在更新中改进语音功能，并希望用户能够轻松使用这些新功能。

在最新版本的 ESPHome 中，我们推出了[空中（OTA）更新](https://esphome.io/changelog/2024.6.0.html#ota-platforms)。在即将发布的 Home Assistant 2024.7 之后，构建[现成语音卫星项目](https://esphome.io/projects/?type=voice)（例如 Atom Echo 或 S3 Box）的用户将能够直接从 Home Assistant 更新设备，而无需 ESPHome 附加组件。这些设备可以直接从网络下载固件，无需自行构建。

*如果你一路读到了最后，别忘了观看[第七章直播](https://www.youtube.com/watch?v=nLLO4u2Tbbo)，了解更多语音相关内容！*
