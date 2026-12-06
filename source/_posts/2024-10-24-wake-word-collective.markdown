---
layout: post
title: "Help us make voice better in under a minute"
description: "We’ve built a tool to allow you to help us make local and private voice better for all languages."
date: 2024-10-24 00:00:01
date_formatted: "October 24, 2024"
author: Mike Hansen
comments: true
categories: Assist
og_image: /images/blog/2024-10-wake-word-collective/art.jpg
---
<img src='/images/blog/2024-10-wake-word-collective/art.jpg' alt="Help us improve voice">

请抽出您的一分钟时间，[献出您的声音](https://ohf-voice.github.io/wake-word-collective/)，帮助我们改进这个由社区驱动、注重隐私的语音助手，让我们一起打破大型科技公司对家庭语音控制的垄断。

当您使用 Home Assistant Assist 时，我们绝不会在未经您同意的情况下获取您的数据来改进其功能；这正是我们今天向您寻求帮助的原因（详情见下文）。

具体来说，我们正在努力改进我们的唤醒词引擎，它负责"唤醒"设备以监听更多命令。我们的开源 [microWakeWord](https://github.com/kahrendt/microWakeWord) 引擎是一段令人惊叹的轻量级代码，但需要使用真实语音进行训练才能改进。每个人的声音都是独一无二的，我们需要来自世界各地、不同性别、年龄和口音的人录制这个唤醒词。所以，让全家人都参与进来吧，还有您的朋友和家人。

[**今天就帮助我们**](https://ohf-voice.github.io/wake-word-collective/)

<!--more-->

## 您的声音，您做主

隐私是我们所做一切的核心，这也是我们致力于打造开放、本地化、私密语音助手的动力。多年前，几家大型科技公司之间开始了一场语音助手军备竞赛，它们以极低的价格出售语音硬件，全都是为了获取您的数据。它们利用这些语音数据快速提升语音能力（以及谁知道还做了什么），却[以牺牲您的隐私为代价](https://www.bbc.co.uk/news/technology-47893082)。

我们绝不会使用这些手段来改进 Home Assistant。我们做了一件智能家居行业看来新奇又令人费解的事情——我们明确地请求您的帮助。例如，Home Assistant 提供[自愿加入的统计功能](https://analytics.home-assistant.io/)；这些数据切实帮助我们了解人们正在使用什么，并将资源投入到能产生最大影响的地方。当您[选择加入时，真的很有帮助](/integrations/analytics/)，但我们也完全理解如果您不加入——这是您的家，您的数据。我们在语音方面也采取同样的做法，明确地寻求帮助，并非常希望您能帮助改进其唤醒词能力。

大型科技公司可能视为弱点的地方，恰恰是我们最大的优势——隐私赋予用户力量，让他们不必担心被算法追踪或归类。

## microWakeWord 走向全球

microWakeWord 是一个非常轻量级的唤醒词引擎，可以在 ESP32 级别的设备上运行。这使得语音助手能够监听特定短语，例如"Okay Nabu"，并忽略所有其他噪音和语音，直到听到该短语为止。在设备上运行它可以显著加快速度，省去了持续将音频流传输到运行唤醒词软件的更强大设备所产生的延迟。在设备上运行的缺点是需要大量的训练才能获得良好的效果。

几个月前，我们在 Open Home Foundation 的通讯中推广了这个 Wake Word Collective 工具的早期版本（[如果您还没有订阅，请订阅](https://newsletter.openhomefoundation.org/)）。仅那一封邮件，我们就收到了超过 5,800 个样本，涵盖 30 种不同的语言。虽然 microWakeWord 过去只擅长识别"Okay Nabu"的英语发音，但现在它在识别不同口音方面的效果提升了许多倍。我们的测试显示，用这些数据训练的模型错误拒绝率为 5%，而之前的模型为 18%，这表明您的样本正在发挥作用！

我们仍然需要来自世界各地的更多不同类型的声音。如果您或您的家人使用 Assist，并发现它仍然难以被唤醒以听取您的命令，这正是为该项目献出您声音的绝佳机会。

## 工作原理

在开始录音之前，您需要填写您最习惯说的语言，这使我们能够训练针对特定语言的唤醒词模型，从而更好地检测发音中的细微差异。您还必须阅读并同意 [Wake Word Collective 条款](https://ohf-voice.github.io/wake-word-collective/terms.html)。其中说明了这些录音将以 Creative Commons CC0 公共领域贡献的方式公开发布。我们以开放的方式进行科研，造福所有人，因此这些录音将向公众开放。

<img src='/images/blog/2024-10-wake-word-collective/demo.gif' alt="Animation showing how to use the wake word collective tool">

接下来，它会说明您只需要说两个词——"Okay, Nabu"，重复几次。您需要放下手机、平板电脑或笔记本电脑，在房间里走动，每当屏幕上的圆圈变绿时就说一次唤醒词。从房间的各个角落采集样本，能更好地反映语音助手的真实使用情况。不用担心背景噪音；它对训练很有用。

我说过这只需要一分钟，但您读这篇文章的时间可能已经超过了，所以快去[开始录音](https://ohf-voice.github.io/wake-word-collective/)吧。
