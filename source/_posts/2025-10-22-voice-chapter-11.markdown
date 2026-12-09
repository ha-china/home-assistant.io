---
layout: post
title: "语音第 11 章：多语言助手来了"
description: "我们的助手现在可以控制更多设备，还能同时使用多种语言。"
date: 2025-10-22 00:00:01
date_formatted: "October 22, 2025"
author: Mike Hansen
comments: true
categories: Assist
og_image: /images/blog/2025-10-voice-chapter-11/art.webp
---
<img src='/home-assistant/images/blog/2025-10-voice-chapter-11/art.webp' style='border: 0;box-shadow: none;' alt="Voice Chapter 11: multilingual assistants are here">

欢迎来到语音篇第 11 期 🎉，这是我们[长期连载的系列](/home-assistant/blog/categories/assist/)，分享开放语音领域的所有重要进展。在本期中，我们将告诉你，我们的助手现在可以控制家中更多的设备，同时支持多种语言，而且不会喋喋不休。此外，我们支持的语言列表再次扩充，新增了几种大厂语音助手不会支持的语言。欢迎加入我们，在 10 月 29 日（星期三）的[直播](https://www.youtube.com/watch?v=sIkguv0NEQI)中深入了解本期语音篇。几个月过去了，我们一直在打磨语音功能，现在有很多话要说，那就开始吧！<!--more-->

## 多语言助手

我们在 [2023 年语音之年](/home-assistant/blog/2022/12/20/year-of-voice/)的最初目标是"让用户用自己的语言控制 Home Assistant"。我们已经朝这个目标走了很远，并大大拓宽了语言支持。我们还提供了多种选项，让用户可以使用最能支持其语言的服务来自定义语音助手管道，无论是在本地运行还是在他们选择的云端运行。但如果您在家中说两种语言呢？

一段时间以来，用户已经可以在 Home Assistant 中为不同语言创建 [Assist](/home-assistant/voice_control/) 语音助手管道，但与不同管道交互要么需要多个语音卫星设备（每种语言一个），要么需要某种自动化[触发器来切换语言](https://www.youtube.com/live/ZgoaoTpIhm8?t=3902)。

由于我们支持的即使是最小巧的语音卫星硬件现在也能够运行[多个唤醒词](/home-assistant/blog/2024/06/26/voice-chapter-7/#3x-wake-words-and-2x-accuracy)，我们在 2025.10 中添加了对在每个 Assist 卫星上配置**最多两个唤醒词**和语音助手管道的支持！这使得支持双语家庭变得非常简单，只需为不同语言分配不同的唤醒词。例如，"Okay Nabu"可以运行英语语音助手管道，而"Hey Jarvis"用于法语。

多个唤醒词和管道还可以用于其他目的。想让本地和基于云的语音助手分开使用？很简单！将"Okay Nabu"这样的唤醒词分配给一个完全本地的管道，使用我们自己的 [Speech-to-Phrase](/home-assistant/blog/2025/02/13/voice-chapter-9-speech-to-phrase/) 和 [Piper](https://github.com/home-assistant/addons/blob/master/piper/DOCS.md)。这个管道仅限于基本的语音命令，但不需要在 Home Assistant 服务器之外运行任何东西。与此同时，"Hey Jarvis"可以分配给另一个管道，使用 Home Assistant Link（前身为 Home Assistant Cloud）和 LLM 等外部服务来回答问题或执行复杂操作。

我们很乐意听到您计划如何在家中多个唤醒词和语音助手的反馈！

## 无需 AI 的语音

整个世界都被 AI 的热潮所笼罩，并把它加到所有东西上——[我们对自己用 AI 做的酷事也并不低调。](/home-assistant/blog/2025/09/11/ai-in-home-assistant/)虽然用 AI/LLM 驱动语音助手使其更加灵活和强大，但这也有代价：付费使用 OpenAI 和 Google 等基于云的服务，或者用昂贵的硬件和能源通过 Ollama 等系统运行本地模型。我们在 AI 兴起之前就开始构建语音助手，因此它的设计并不需要 AI。我们继续为希望家中不使用 AI 的用户稳步推进，提供可靠的语音体验——保持 [AI 仅为可选而非必需](https://newsletter.openhomefoundation.org/ai-is-optional-privacy-isnt/)是我们遵循的准则。

我们内置的语音助手 [Assist](/home-assistant/voice_control/) 无需 AI 就能做很多很酷的事情！这包括[数十种语言的大量语音命令](/home-assistant/voice_control/builtin_sentences/)，可用于：

* 打开/关闭灯和其他设备  
* 打开/关闭以及锁定/解锁门窗、窗帘等  
* 调节灯的亮度和颜色  
* 运行脚本和激活场景  
* 控制媒体播放器并调节音量  
* 通过 [Music Assistant](/home-assistant/integrations/music_assistant/) 在支持的媒体播放器上播放音乐  
* 启动/停止/暂停多个计时器，可选择命名  
* 在待办事项列表中添加/完成项目  
* 延迟执行命令（"5 分钟后关灯"）……  
* ……等等！

想添加自己的语音命令？您可以快速向自动化添加[自定义句子](/home-assistant/voice_control/custom_sentences/)，从而执行任何操作并定制响应。

最简单的入门方式是使用 [Home Assistant Voice Preview Edition](/home-assistant/voice-pe/)，这是我们小巧易上手的语音助手硬件。结合 [Home Assistant Link 订阅](/home-assistant/cloud/)，任何 Home Assistant 系统都可以快速处理语音命令，因为我们注重隐私的云服务会处理语音转文本（将您的语音转换为 Home Assistant 可用的文本）和文本转语音（将 Home Assistant 的响应转换回语音）。这一切都无需使用 LLM，并且支持 Home Assistant 的开发 😎。

对于希望将所有语音处理保留在本地的用户，我们提供语音转文本和文本转语音的附加组件：

* [Whisper](https://github.com/home-assistant/addons/blob/master/whisper/DOCS.md) 是一个强大的语音转文本系统，提供[不同大小、硬件要求各异的版本](https://github.com/openai/whisper#available-models-and-languages)  
* [Speech-to-Phrase](/home-assistant/blog/2025/02/13/voice-chapter-9-speech-to-phrase/) 是我们的语音转文本系统，以灵活性换取速度  
* [Piper](https://github.com/home-assistant/addons/blob/master/piper/DOCS.md) 是我们快速的神经文本转语音系统，具有[广泛的语言支持](https://rhasspy.github.io/piper-samples/)

所有这些加在一起表明，即使 AI 可以做[一些非常惊人的事情](https://youtu.be/mLtFUG4YG1A)，不使用 AI 也能完成很多工作。我们还在继续缩小差距，本篇博文中重点介绍的功能包括多语言助手、改进的句子匹配，以及从自动化中提问的能力。

### 更多意图

意图是将语音命令连接到 Home Assistant 中正确操作以完成任务的桥梁。虽然最终结果往往很简单，比如打开一盏灯，但意图被设计为在基本操作之上的"理解我的意思"层。在上一节中，我们列出了意图支持的语音命令类型，从开灯到在待办事项列表中添加项目。在过去三年中，我们一直在逐步添加新的、更复杂的意图。

最近，我们添加了三个新意图，让 Assist 更加出色。控制媒体播放器时，您现在可以通过"调大音量"或"将电视音量降低 25%"等语音命令设置**相对**音量。这补充了现有的音量意图，后者允许您设置绝对音量级别，如"将电视音量设置为 50%"。

其次，现在可以按百分比设置风扇的速度。例如，"将桌面风扇速度设置为 50%"，甚至"将风扇设置为 50%"以控制当前区域的所有风扇。请确保[公开](/home-assistant/voice_control/voice_remote_expose_devices/)您希望 Assist 能够控制的风扇。

最后，您现在可以告诉孩子们"离开我的草坪"，因为您的机器人要来修剪它了！利用 [lawn_mower](/home-assistant/integrations/lawn_mower) 集成，您的语音助手现在可以理解"修剪草坪"和"停止割草机"等命令。配合现有的智能吸尘器命令，您可能再也不用动一根手指来保持家里干净整洁了。

### 提问

*想象一下：*您下班回家，走进客厅时，语音助手询问您准备晚餐时想听什么类型的音乐。当音乐开始播放时，它提到您忘了关车库门，并想知道您是否希望它关上。晚饭后，当您在沙发上休息时，语音助手告诉您室外温度低于空调设定温度，并请求确认是否关闭空调并打开窗户。

*当然，您需要一个强大的 LLM 才能实现这种魔法，对吧？*借助[提问动作](/home-assistant/integrations/assist_satellite/#action-assist_satelliteask_question)，这一切都可以在本地使用 Assist 和几个自动化来完成！

<div class="contain">
    <img src="/home-assistant/images/blog/2025-10-voice-chapter-11/automation.webp" alt="Ask Question LLM in action" style="width:100%;max-width:unset;">
</div>

在自动化中，[提问](/home-assistant/blog/2025/07/02/release-20257/#let-assist-ask-the-questions)动作允许您在语音卫星上播报一条消息，将响应与可能的答案列表进行匹配，并根据用户的回答执行操作。答案可以是开放式的，例如音乐家或流派，但限制可能的答案可以让您使用完全本地的 [Speech-to-Phrase](/home-assistant/blog/2025/02/13/voice-chapter-9-speech-to-phrase/) 在没有互联网连接的情况下识别语音。

## 改进的句子匹配

Assist 的设计目标是在 Raspberry Pi 4 等硬件上为多种语言快速、完全离线地运行。它的工作原理是将您的语音命令文本与句子模板进行匹配，例如"打开 {name}"或"关闭 {area} 的灯"。虽然这非常快速且易于[翻译成多种语言](https://github.com/home-assistant/intents/)，但它也可能不够灵活，导致令人沮丧的"抱歉，我没听懂"或其他错误。

<div class="contain">
    <img src="/home-assistant/images/blog/2025-10-voice-chapter-11/sentence-matching.webp" alt="Conversation with sentence matching" style="width:100%;max-width:420px;">
</div>

从 [Home Assistant 2025.9](/home-assistant/blog/2025/09/03/release-20259/) 开始，我们加入了一个改进的"模糊匹配器"，它能更好地处理多余的词语或我们支持的语音命令的其他表达方式。

<div class="contain">
    <img src="/home-assistant/images/blog/2025-10-voice-chapter-11/fuzzy-matching.webp" alt="Conversation with fuzzy matcher" style="width:100%;max-width:420px;">
</div>

模糊匹配器已在现有句子模板上进行了预训练，因此我们可以将其用于所有支持的语言。不过，它目前仅支持英语，我们正在努力确定将其启用到其他语言的最佳方式。

## 非语音确认

在语音命令之后，Assist 会以简短的确认进行响应，例如"已打开灯"或"亮度已设置"。这让您知道它理解了您的命令并采取了相应的操作。但是，如果您与语音助手在同一个房间，这种确认就是多余的；您可以看到或听到相应的操作已经执行。

从 [Home Assistant 2025.10](/home-assistant/blog/2025/10/01/release-202510/) 开始，Assist 将检测语音命令的操作是否全部发生在与卫星设备相同的区域内。如果是，将播放简短的确认"哔"声，而不是完整的语音响应。除了更简洁之外，这也提醒您语音命令只影响了当前区域。

非语音确认不会在带有 LLM 的语音助手管道中使用，因为用户可能在提示中给出了特定指令，例如"像海盗一样回答"，我们可不想剥夺您有趣的回应，我的船友们 🏴‍☠️。

## 文本转语音流式传输

大语言模型（LLM）的响应可能特别冗长，我们很快意识到这暴露了 Home Assistant 文本转语音（TTS）实现的一个弱点。在大部分时间里，Home Assistant 中的 TTS 都要求在播放任何音频之前先生成完整的响应。这意味着对于多段落的 LLM 响应需要等待很长时间，尤其是使用 Piper 等本地 TTS 系统时。

解决这个问题需要对 TTS 架构进行彻底改造以支持**流式传输**。我们不再等待整个音频消息合成完毕后再播放，而是使 Home Assistant 内的 TTS 服务能够处理文本块（输入）和音频块（输出）。当文本块从 LLM 流式传入时，TTS 服务可以合成音频块并立即发送出去播放。

为了展示流式传输的好处，我们让 LLM"[讲一个关于青蛙的长故事](/home-assistant/blog/2025/09/11/ai-in-home-assistant/#:~:text=Prompt%3A%20%E2%80%9CTell%20me%20a%20long%20story%20about%20a%20frog%E2%80%9D)"，并计时开始朗读（多段落）响应所需的时间。在没有流式传输的情况下，Home Assistant Link 和 Piper 都需要超过五秒才能响应！这足以让您怀疑语音助手是否听到了您的话 😄 启用流式传输后，两个 TTS 服务都只需大约半秒即可开始说话。延迟提升了 10 倍！

## 新的 Piper 语音

我们自研的文本转语音工具 Piper 持续发展，新增了对几种语言的支持！这些新语音是基于公开可用的语音数据集训练的，现已在 [Piper 附加组件](https://my.home-assistant.io/redirect/supervisor_addon/?addon=core_piper)中提供：

* Daniela（阿根廷西班牙语）  
* Pratham、Priyamvada、Rohan（印地语）  
* News TTS（印尼语）  
* Maya、Padmavathi、Venkatesh（泰卢固语）

想知道新语音听起来如何？您可以[试听](https://rhasspy.github.io/piper-samples/)每个可用的 Piper 语音，甚至可以免费[在网页浏览器中完全运行 Piper](https://rhasspy.github.io/piper-samples/demo.html)。

如果 Piper 缺少您的语言，或者您不喜欢现有语音，我们一直在寻找志愿者贡献自己的声音！请通过 [voice@openhomefoundation.org](mailto:voice@openhomefoundation.org) 联系我们。

## 结语

在过去三年中，我们在硬件和软件两方面都取得了长足的进步。如今，用户在语音方面有各种各样的选择：从完全本地到使用最新最强大的 AI 来驱动他们的智能家居。我们进行 AI 实验的好处是，没有寻求回报的投资者、虚假资金或"卷款跑路"。我们为您——我们的社区——做一切事情。我们着眼于长远，希望这一切都由您选择，让您完全掌控是使用这项技术还是完全避开炒作。

语音方面的许多先进工作只有在社区的支持下才有可能实现，尤其是订阅 [Home Assistant Link](/home-assistant/cloud/) 的用户或购买了我们 [Home Assistant Voice Preview Edition](/home-assistant/voice-pe/) 的用户（两者都是开始使用语音的好方式）。
