---
layout: post
title: "Voice 第 8 章——今日家中的 Assist"
description: "了解如今使用 Assist 能做的所有事情，以及我们的开发现状、存在的局限，以及你可以提供帮助的地方。"
date: 2024-12-19 00:00:01
date_formatted: "December 19, 2024"
author: Mike Hansen
comments: true
categories: Assist
og_image: /images/blog/2024-12-voice-chapter-8/art.png
---
<img src='/home-assistant/images/blog/2024-12-voice-chapter-8/art.png' alt="Voice chapter 8 - Assist in the home today">

相信您可能已经读到，我们今天正式发布了 [Home Assistant Voice Preview Edition](/home-assistant/voice-pe/)。这是 Home Assistant 自研语音助手 [Assist](/home-assistant/voice_control/) 过去数年开源软件进展的集大成之作。一大批专注的开发者一直在共同努力添加并打磨它的众多功能，如果您已经有一段时间没有试用过 Assist，那么不妨借这次发布的机会重新上手，看看我们取得的进展。

[Home Assistant Voice Preview Edition](/home-assistant/voice-pe/) 的发布正是为了在这些工作基础上继续前行，延续我们已有的势头，并加速实现我们的目标——不仅要匹敌现有语音助手的能力，更要超越它们。我们进行了一小批 Voice Preview Edition 的早期生产（预览版的预览 😉），并尽可能把它们交到我们众多语言负责人和语音开发者手中——他们的努力已经初见成效，仅在过去一个月里语言支持就在不断改进！

我想在这篇语音篇章中重点介绍您今天可以用 Assist 做的所有事情。我还想谈谈我们的开发现状、存在的局限，以及您的支持最能发挥作用的领域。

### 目录

- [Assist 在家庭中的现状](#assist-in-the-home-today)
  - [Assist 的起源](#origins-of-assist)
  - [命令](#commands)
  - [计时器](#timers)
  - [公开设备与别名](#exposing-devices-and-aliases)
  - [房间上下文](#room-context)
  - [唤醒词](#wake-words)
- [语音处理](#speech-processing)
  - [语言支持](#language-support)
  - [文本转语音](#text-to-speech)
  - [语音转文本](#speech-to-text)
  - [AI 与 Assist](#ai-and-assist)
- [结语](#conclusion)

<!--more-->

## Assist 在家庭中的现状

### Assist 的起源

<p class='img'><img src='/home-assistant/images/blog/2024-12-voice-chapter-8/assist.png' style='border: 0;box-shadow: none;' alt="Early Assist being used in chat">通过聊天使用的早期版本 Assist——如今已今非昔比</p>

Home Assistant 的语音控制可以追溯到比大多数人想象的更早的时候，我们今天使用的一些基础工作早在 [2017 年就已添加](/home-assistant/blog/2017/07/29/release-50/)。重大转折点出现在我们重新聚焦努力方向、宣布 2023 年为[语音之年](/home-assistant/blog/2022/12/20/year-of-voice/)之时。这是一项旨在聚焦开发、寻找社区能产生最大影响领域的行动。在语音之年期间，[Assist](/home-assistant/voice_control/) 被添加到语音功能中，意图得到改进，语言不断增加，唤醒词被创建出来，我们还建立了出色的本地和云端语音运行方案。语音之年之后不久，更多功能被添加进来，包括集成的 AI、计时器，以及更好的唤醒词。语音之年让一切开始滚动起来，而 Voice Preview Edition 将延续这一势头。

### 命令

[Assist](/home-assistant/voice_control/) 是让 Home Assistant 将命令（"打开灯"）转换为动作(`light.turn_on`)的底层技术。命令，或者我们称之为*意图*，让您几乎可以控制智能家居的方方面面，包括开、关、播放、暂停、下一个、打开、关闭等等。我们还有一些意图可以为您提供有用的信息，比如时间、天气、温度等。最后，还有许多其他实用的杂项功能，比如将物品添加到购物清单和设置计时器。如果您感兴趣，[这里有完整列表](https://developers.home-assistant.io/docs/intent_builtin/)。

### 计时器

<div style="text-align: center;">
  <video src="/home-assistant/images/blog/2024-12-voice-chapter-8/timer.webm"
         autoplay muted loop playsinline>
    Your browser does not support the video tag.
  </video>
</div>

当我们[询问社区](https://community.home-assistant.io/t/poll-what-do-you-use-your-voice-assistant-for-what-do-you-expect-it-to-do-multiple-selections/693669)时，计时器是最受期待的功能之一。您不仅可以设置计时器、暂停、增加、减少或取消它，还可以设置命令[在指定时间后触发](/home-assistant/blog/2024/06/26/voice-chapter-7/#timers-control-devices)，例如"15 分钟后关掉电视"。您也可以不喊唤醒词，直接说"停止"来让计时器闹铃静音。在 Voice Preview Edition 上，当您设置计时器时，LED 灯环会在最后几秒进行倒计时，并在结束时闪烁。

### 公开设备与别名

这一点让我们与其他语音助手截然不同：我们允许您选择向语音助手公开哪些设备，从而有效地隐藏其他设备。例如，您可以选择不公开门锁，而只公开知道门是否关闭的传感器。这让您完全掌控语音在您家中能做什么。我们还引入了别名功能，让您可以为设备设置多个名称，从而能更自然地与 Assist 对话。

### 房间上下文

如果您告诉 Assist 硬件它所在的房间，并确保其他设备按房间组织好，您就可以直接说"关灯"，无需指定任何内容，它就会关闭您所在房间的灯。此功能同样适用于媒体播放器（播放/暂停/下一个）和计时器。

### 唤醒词

<p class='img'><img src='/home-assistant/images/blog/2024-12-voice-chapter-8/wake-word.webp' style="max-width: 100%; height: auto; display: inline-block;" alt="Timer animation video"><br>我们的社区正在通过 <a href="/home-assistant/blog/2024/10/24/wake-word-collective/" target="_blank">我们的工具</a> 捐献少量时间来改进唤醒词。</br></a>

唤醒词是启动语音助手开始监听并处理命令的独特短语。唤醒词最初必须通过 openWakeWord 等附加组件在 Home Assistant 上处理，这意味着 Assist 硬件需要持续向 Home Assistant 传输音频。语音之年之后不久，[microWakeWord](/home-assistant/blog/2024/02/21/voice-chapter-6/#microwakeword) 发布了，它将唤醒词处理移到了设备端，从而实现更快的响应。得益于我们的社区使用我们[快速简便的工具](/home-assistant/blog/2024/10/24/wake-word-collective/)捐献自己的语音样本，它正在快速改进。唤醒词列表在不断增长，设备端选项包括"Okay Nabu"（默认且最可靠）、"Hey Jarvis"和"Hey Mycroft"。这两个唤醒词引擎都由 Home Assistant 社区构建并且开源，为世界提供了两个出色的免费开放唤醒词引擎！

## 语音处理

<p class='img'><img src='/home-assistant/images/blog/2024-12-voice-chapter-8/voice-pipeline.png' alt="Timer animation video">光彩夺目的 Assist 流水线</a>

Assist 无法直接理解口语，需要某种东西将音频转换为文本——这一切合起来就称为 Assist 流水线。这种语音处理非常消耗 CPU 资源，因此无法在语音助手硬件上完成，有时您的 Home Assistant 系统甚至也无法胜任。我们迈出的重要一步是在 [Home Assistant Link](/home-assistant/cloud/)（前身为 Home Assistant Cloud）中添加了语音转文本和文本转语音功能，让低配置的 Home Assistant 硬件可以将语音处理卸载到云端。Home Assistant Link 不会存储这些数据，也不会用它们进行训练——没有比我们更注重隐私的云了。它也是处理语音最准确、最节能的方式。我们在本地语音处理上投入了大量精力，构建了相关附加组件以及它们与 Home Assistant 通信所使用的新协议，但它们非常依赖社区的语言支持。

### 语言支持

<p class='img'><img src='/home-assistant/images/blog/2024-12-voice-chapter-8/language-support.png' style='border: 0;box-shadow: none;' alt="Our language checker">使用 <a href="/home-assistant/voice-pe/#language-support" target="_blank">我们的检测工具</a> 查看您的语言是否受支持。</p>

Assist 的目标是支持比其他语音助手更多的语言，这对我们的社区来说是一项巨大的工程——我们需要更多帮助。语言支持的第一步是把命令（意图）做对，我们目前已有[超过 25 种主要语言](https://ohf-voice.github.io/intents/)可以立即使用。得益于我们的[唤醒词集体工具](https://ohf-voice.github.io/wake-word-collective/)，我们的唤醒词在理解不同口音方面也在不断进步。

### 文本转语音

我们构建了自己的文本转语音系统 [Piper](/home-assistant/integrations/piper/)，它现在支持超过 30 种语言。这是一个快速的、本地神经网络驱动的文本转语音系统，音质出色，并且可以在低配置硬件上运行（它针对 Pi4 进行了优化！）。它是用我们社区成员的声音构建的，如果您没有看到您的母语，[请添加您的声音](https://github.com/rhasspy/piper/blob/master/TRAINING.md)！

### 语音转文本

有一个领域比其他任何领域都更拖累我们的语言支持，那就是本地语音转文本。构建完整的语音转文本模型需要大量计算资源和数 TB 的样本，这目前超出了我们的能力范围。我们使用 [Whisper](/home-assistant/integrations/whisper/) 进行本地语音转文本处理，这是 OpenAI 的一个开源项目，我们很感激它的存在。对于某些语言，它运行良好，不需要太多系统资源；但对于其他语言，您需要相当强大的系统才能获得可接受的结果。在我们看来，只有大约 15 种语言可以在合理的硬件（Intel N100 或更好）上本地运行——这就是为什么在您开始畅想完美的全本地设置之前，我们建议先查看[语言支持](/home-assistant/voice-pe/#language-support)。

我们一直在为低配置硬件寻找新的解决方案，目前正在构建另一个使用复杂度低得多的句子识别工具。它甚至可以在 Raspberry Pi 4 上运行，但只能识别预定义的句子，所以如果您偏离了脚本，可能需要调用 AI 来帮助 Assist 理解您的需求。我们的语言负责人正在努力整理所需的翻译，但如果您想了解更多，请访问 [Rhasspy Speech](https://github.com/rhasspy/rhasspy-speech)。

总体而言，即使您的语言受支持，使用 Home Assistant Link 几乎总能获得更好的效果。请使用免费试用来看看哪种方式最适合您。另外，两者也可以同时使用，我们知道有人设置了一个自动化，在断网时将 Assist 流水线切换到全本地设置。

### AI 与 Assist

<p class='img'><lite-youtube videoid="vThoxRIxHyI" videotitle="Assist working with AI"></lite-youtube>我们的默认本地对话代理与 AI 相结合，兼顾自然语言和速度</p>

我们完胜竞争对手的另一个方面是将 AI 集成到语音助手中。您可以从一些最大的云端 AI 提供商中选择，如 ChatGPT、Google Gemini 和 Claude（需要付费账户）。如果您拥有配备足够显存的现代图形处理器，也可以通过 [Ollama](https://ollama.com/) 在本地运行，从而打造最强大的离线语音设置。

我们的意图（Assist 内置的句子）在理解大多数命令方面越来越好，但 AI 以自然语言处理命令，这意味着即使设备的名称稍有偏差，它仍然可以弄清楚您的意思。它还提供了在内置意图之外提问的能力。例如，如果您告诉它"这里有点冷"，它可能会调高恒温器的温度，但也可能放弃任何家居控制，只是告诉您穿件外套——结果尚不稳定。更有用的是它综合多个传感器并提供上下文的能力。例如，您可以向它索要空气质量报告，它可以查看 CO2 水平，并告诉您打开一扇它观察到是关着的窗户。所有这些都是实验性的，让 AI 控制您的家并不适合每个人，但重要的是您拥有选择权。

## 结语

过去几个月里，Assist 迎来了如此多的新创新和改进，这证明了拥有优秀硬件来承载我们软件的力量。Voice Preview Edition 是当今最好的开源语音硬件，即使目前只有几百人拥有它，它也已经带来了显著的变化。无论是编写代码、改进语言支持、制作蓝图，还是仅仅报告错误。当它进入数千人手中时，我们将积累的势头将改变游戏规则——这就是为什么我们宣布开放语音助手的时代已经到来。

在评论区，总有一些人说"但我不使用语音，（这个或那个）的改进呢"。好消息是，改进 Assist 和 Home Assistant 的其他功能已经在同步进行（请查看[我们的路线图](/home-assistant/blog/2024/11/15/roadmap-2024h2/)以了解我们优先事项的全貌）。归根结底，我们的开发工作只有一小部分用于语音，而我们的预算大概只相当于 Amazon 语音团队花在披萨派对上的钱 😆。一个很好的附带效果是，我们在语音方面解决的问题也让 Home Assistant 的其他部分受益，例如，我们的 AI 集成就是由语音驱动的。

我们真心认为语音是完善智能家居生态系统不可或缺的一部分。它对于提升所有家庭成员控制家居的无障碍性尤为重要。这个领域需要真正的选择，最重要的是那些让您拥有完全控制权并在隐私方面拥有真正选择权的产品。

### Home Assistant Voice Preview 现已在各大零售商处发售，<!-- omit in toc -->

<div style="text-align: center; margin-bottom: 20px;">
  <img src="/home-assistant/images/blog/2024-12-voice-chapter-8/vpe-packaging.png"
       alt="Voice Preview Edition with packaging">
</div>

<div style="text-align: center; margin-bottom: 20px;">
  <a href="/home-assistant/voice-pe/">
    <img src="/home-assistant/images/blog/2024-12-voice-chapter-8/buy-now.png"
         style="border: 0; box-shadow: none;"
         alt="buy now">
  </a>
</div>
