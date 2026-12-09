---
layout: post
title: "2023: Home Assistant's year of Voice"
description: "我们 2023 年的目标是让用户能够用自己的语言控制 Home Assistant。"
date: 2022-12-20 00:00:00
date_formatted: "December 20, 2022"
author: Paulus Schoutsen
author_twitter: balloob
comments: true
categories:
- Announcements
- Assist
og_image: /images/blog/2022-12-20-year-of-voice/conversation.png
---
_**TL;DR**：我们在 2023 年的目标是让用户用自己的语言控制 Home Assistant。Rhasspy 的创建者 Mike Hansen 已加入 Nabu Casa，负责领导这项工作。我们首先开始构建[每种语言的意图匹配句子集合](https://github.com/home-assistant/intents)。_

**更新：**

 - [语音之年 - 第一章](https://www.home-assistant.io/blog/2023/01/26/year-of-the-voice-chapter-1/)（2023 年 1 月 26 日）
 - [语音之年 - 第二章](/home-assistant/blog/2023/04/27/year-of-the-voice-chapter-2/)（2023 年 4 月 27 日）
 - [语音之年 - 第三章](/home-assistant/blog/2023/07/20/year-of-the-voice-chapter-3/)（2023 年 7 月 20 日）
 - [语音之年 - 第四章](/home-assistant/blog/2023/10/12/year-of-the-voice-chapter-4-wakewords/)（2023 年 10 月 12 日）
 - [语音之年 - 第五章](/home-assistant/blog/2023/12/13/year-of-the-voice-chapter-5/)（2023 年 12 月 13 日）
 - [语音 - 第六章](/home-assistant/blog/2024/02/21/voice-chapter-6/)（2024 年 2 月 21 日）
 - [语音 - 第七章](/home-assistant/blog/2024/06/26/voice-chapter-7/)（2024 年 6 月 26 日）
 - [语音 - 第八章](/home-assistant/blog/2024/12/19/voice-chapter-8-assist-in-the-home/)（2024 年 12 月 19 日）
 - [语音 - 第九章](/home-assistant/blog/2025/02/13/voice-chapter-9-speech-to-phrase/)（2024 年 2 月 13 日）


<hr>

通常，十二月是用来回顾的月份。然而，上个月我们举办 [State of the Open Home 2022](https://www.youtube.com/watch?v=D936T1Ze8-4) 时已经回顾过了。我们不仅做了回顾，还宣布了明年的重点：2023 年将是语音之年。

<blockquote>我们在 2023 年的目标是让用户用自己的语言控制 Home Assistant。</blockquote>

这是一个宏大而大胆的目标，但在合适的约束条件下是可以实现的。摆在我们面前的工作量可以概括如下：

<center><img src='/home-assistant/images/blog/2022-12-20-year-of-voice/voice-work.png' alt='Spoken languages times possible actions' class='no-shadow' /></center>
<br>

我们的首要任务是支持不同的语言。目前已经有足够多的项目在尝试创建英语语音助手。但对我们来说，这远远不够。人们需要能够用自己的语言说话，因为对于智能家居的语音助手来说，母语是最容易使用、也是唯一可以接受的语言。
<!--more-->

为了让我们面前的工作量可控，我们将限制可能的动作数量，并专注于与智能家居交互的基础功能。不做网络搜索、打电话或语音游戏。也绝对不要"顺便"之类的功能！

我们将从几个动作开始，并围绕它们构建语言模型。Home Assistant 的用户界面支持 62 种不同的语言。我们的目标是用语音支持所有这些语言。我们认为，通过利用 Home Assistant 最强大的资产——我们的社区——我们可以实现这一目标。

## 我们与语音助手的历史

如果你关注新闻，可能会觉得语音助手已经失败了。Amazon 预计今年将在 Alexa 上[亏损 100 亿美元](https://arstechnica.com/gadgets/2022/11/amazon-alexa-is-a-colossal-failure-on-pace-to-lose-10-billion-this-year/)，并计划裁员。Google 也在削减成本，减少对 [Google Assistant 的支持](https://arstechnica.com/gadgets/2022/10/report-google-doubles-down-on-pixel-hardware-cuts-google-assistant-support/)。事实是，语音作为下一个能带来数十亿美元额外收入的计算平台，已经失败了。相反，用户主要使用语音助手来管理购物清单、设置定时器、播放音乐和控制他们的家。语音作为收入来源失败了，但它并没有辜负它的用户。

在 Home Assistant 中，我们一直对语音很感兴趣。我们曾经与 [Snips](https://snips.ai/) 合作，但他们被收购并关闭了。我们与 Stanford 合作过他们的 [Almond/Genie 平台](/home-assistant/blog/2021/12/21/stanford-genie/)，但这是一个研究驱动的项目，从未达到生产可用状态。当然，你可以使用 Home Assistant 将所有数据发送到 Google 和 Amazon 的云端，以使用他们的语音助手，但你不应该为了用语音开灯而放弃自己的隐私。

目前最有前景的项目是由 [Mike Hansen](https://github.com/synesthesiam) 创建的 [Rhasspy](https://rhasspy.readthedocs.io/en/latest/)。这个项目让人们能够构建自己的本地语音助手，并且还可以与 Home Assistant 集成。Rhasspy 之所以在其他开源语音项目中脱颖而出，是因为 Mike 并不只专注于英语。相反，他的目标是让它适用于所有人。这进展得很顺利，因为 Rhasspy 如今已经支持 16 种不同的语言。

通过 Home Assistant，我们希望让每个人都能拥有注重隐私、本地化的智能家居。Mike 在 Rhasspy 上的方法与 Home Assistant 的理念一致，因此我们很高兴地宣布，Mike 已加入 Nabu Casa，全职从事 Home Assistant 的语音工作。

## 公开迭代

在 Home Assistant，我们更倾向于尽早让我们正在构建的东西交到用户手中。即使是基础功能，也能让用户发现哪些东西有效、哪些无效，从而让我们在需要时调整方向。

语音助手有很多不同的部分：唤醒词检测、语音转文本、意图识别、意图执行、文本转语音。让每个部分在每种语言中都能工作是一项巨大的工程。最重要的部分是意图识别和意图执行。我们需要能够理解你的命令并执行它们。

我们开始在新的[意图仓库](https://github.com/home-assistant/intents)中收集这些命令句子。它很快将为 Home Assistant 现有的[对话集成](/home-assistant/integrations/conversation)提供支持，让你可以使用我们的应用来编写和说出命令。

对话集成通过服务调用在 Home Assistant 中公开，也可以[通过 API 供外部应用或脚本使用](https://developers.home-assistant.io/docs/intent_conversation_api)。这使开发者可以尝试从各种来源发送命令，例如[一个 Telegram 聊天机器人](https://github.com/frenck/home-assistant-config/tree/7c41afa541193e7c9fd4eab3acec2a00ed3c33e9/custom_components/telegram_bot_conversation)。

![Home Assistant 中对话对话框的截图](/home-assistant/images/blog/2022-12-20-year-of-voice/conversation.png)

## 你可以如何提供帮助

对于每种语言，我们都在[我们的意图仓库](https://github.com/home-assistant/intents)中收集用于控制智能家居的命令句子。每个句子都需要标注其意图。

以这个句子为例：`Turn on the bedroom lights`。像 `Turn on the {area} lights` 这样编写，它就变成了一条打开特定区域中所有灯的通用命令。现在我们还需要收集所有其他的变体。

我们创建了一种基于 YAML 的格式来[声明和测试](https://github.com/home-assistant/intents#intents-for-home-assistant)这些句子。下一步就需要你了 🫵

对于每种语言，我们需要一名或多名语言负责人。语言负责人负责审核其语言的贡献，并确保它们在语法上是正确的。如果你想申请成为语言负责人，请加入 [Discord](/home-assistant/join-chat/) 上的 `#devs_voice`，或在[我们的意图仓库](https://github.com/home-assistant/intents/issues)中提交 issue。

我们还需要愿意为自己语言的句子做出贡献的人，来帮助我们扩充句子集合。请参阅我们的意图仓库了解[如何入门](https://github.com/home-assistant/intents#contributing-sentences)。
