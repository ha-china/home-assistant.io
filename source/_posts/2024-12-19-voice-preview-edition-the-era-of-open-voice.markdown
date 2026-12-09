---
layout: post
title: "开放语音助手的时代已经到来"
description: "Home Assistant Voice Preview Edition 是开始使用我们开放且注重隐私的语音助手的最佳方式。"
date: 2024-12-19 00:00:02
date_formatted: "December 19, 2024"
author: Paulus Schoutsen
comments: true
categories: 
  - Announcements
  - Assist
  - Hardware
og_image: /images/blog/2024-12-vpe/art.jpg
---
<lite-youtube videoid="ZgoaoTpIhm8" videotitle="Voice Chapter 8 - Voice Preview Edition launch"></lite-youtube>

**TL;DR：[查看产品页面](/home-assistant/voice-pe/)**

我们都应该拥有一个不收集我们的数据、不随意限制功能的语音助手。正如 Home Assistant 让私有、本地的家庭自动化成为可行的选择一样，我们相信语音助手也可以、也必须做到这一点。

自从我们开始为 Home Assistant 开发开源语音助手以来，一直缺少一个关键要素——易于设置和使用的出色硬件。能够听到你的声音、给你清晰的反馈，并无缝融入家中的硬件。价格实惠且高质量的语音硬件将让更多人参与到它的开发中来，并让任何人都能在今天*预览*语音助手的未来。为未来几年的发展设定一个标准。

<p class='img'><img src='/home-assistant/images/blog/2024-12-vpe/vpe-packaging.png' style='border: 0;box-shadow: none;' alt="Voice Preview Edition with packaging"></p>

我们推出 [Home Assistant Voice Preview Edition](/home-assistant/voice-pe/)，以加速实现我们的目标：不仅要匹敌现有语音助手的能力，更要超越它们。这是必然的：它们将专注于语音变现，而我们的社区将专注于改进开放且私有的语音。我们将支持大公司忽视的语言，并为你在家庭中运行语音的方式提供真正的选择。

**开放、私有的语音助手时代从现在开始，我们希望你能成为其中的一员。**

### 目录

- [认识 Home Assistant Voice Preview Edition](#introducing-home-assistant-voice-preview-edition)
  - [为什么叫 Preview Edition](#why-preview-edition)
  - [为 Home Assistant 而生](#built-for-home-assistant)
  - [先进的音频处理](#advanced-audio-processing)
  - [为语音带来选择](#bringing-choice-to-voice)
  - [完全开放且可定制](#fully-open-and-customizable)
  - [社区驱动](#community-driven)
- [结语](#conclusion)
  - [看看语音今天能做什么](#see-what-voice-can-do-today)

<!--more-->

## 认识 Home Assistant Voice Preview Edition

<img src='/home-assistant/images/blog/2024-12-vpe/voice-preview-edition.png' style='border: 0;box-shadow: none;' alt="Voice Preview Edition with packaging">

我们开发 Voice Preview Edition 的主要目标，是打造最好的硬件来上手 [Assist](/home-assistant/voice_control/)——Home Assistant 内置的语音助手。如果你已经在使用其他第三方硬件来运行 Assist，这将是一次重大升级。我们优先考虑了它听取命令的能力，为其配备了业界领先的专用音频处理器和双麦克风——它在我房间各处拾取我声音的表现总是让我惊叹不已。

接下来，我们确保它能融入家居环境，赋予它时尚而不突兀的设计。但这并不意味着它没有个性。当你拿到 Voice Preview Edition 时，首先注意到的就是它手感高级的注塑外壳，它是半透明的，就像你最喜欢的 90 年代科技产品一样。LED 灯环也非常引人注目，你可以随心所欲地自定义它，从满血游戏 RGB 到低调的微光皆可。

<div style="text-align: center; margin-top: 20px;">
<img src='/home-assistant/images/blog/2024-12-vpe/vpe-finish.png' style='border: 0;box-shadow: none;' alt="3 different views of Voice Preview Edition">
</div>

很难用语言表达这个旋钮用起来有多舒服；它细腻的段落感配合 LED 动画，让人忍不住一直把玩。最重要的是，旋钮让家中的任何人都能直观地调节音量。多功能按钮和静音开关（它会物理切断麦克风的电源，实现极致隐私）也是如此。我们知道，要让它发挥最佳效果，就需要摆在外面显眼的位置，可以说在设计它时，[Home Approval Factor](https://newsletter.openhomefoundation.org/open-home-approval-factor/#:~:text=2023.1%20release%20notes.-,Home%20Approval%20Factor,-We%20have%20a)（家人认可度）始终是我们最优先考虑的因素。

我们还努力将价格保持在实惠水平，仅为 59 美元，与其他语音助手硬件相当（这是建议零售价，实际价格因零售商而异）。这不是预售，现在就可以购买！

<div style="text-align: center; margin-bottom: 20px;">
<img src='/home-assistant/images/blog/2024-12-vpe/vpe-price.png' style='border: 0;box-shadow: none;' alt="Voice Preview Edition price">
</div>

<div style="text-align: center; margin-bottom: 20px;">
  <a href="/home-assistant/voice-pe/">
    <img src="/home-assistant/images/blog/2024-12-voice-chapter-8/buy-now.png"
         style="border: 0; box-shadow: none;"
         alt="buy now">
  </a>
</div>

### 为什么叫 Preview Edition

对某些人来说，我们的语音助手已经足够了；他们只想说几个命令、设置定时器、管理购物清单，以及控制最常用的设备。而对另一些人，我们理解他们想让语音助手发出鲸鱼的声音，或者告诉他们泰勒·斯威夫特有多高——这个语音助手还不能完全做到这些（[暂时](/home-assistant/voice_control/assist_create_open_ai_personality/)还不能）。我们认为在它准备好进入每个家庭之前，我们还有很多工作要做，在那之前，我们将出售这个语音助手未来的*预览版*。我们打造了市面上最好的硬件，并为未来几年设定了新标准，让我们能够专注于开发，为让语音助手进入每个家庭做好准备。夺回我们的隐私并不适合每个人——这是一段旅程——我们希望尽可能多的人尽早加入我们，让它变得更好。

### 为 Home Assistant 而生

许多其他语音助手可以与 Home Assistant 配合使用，但这一款是为 Home Assistant 而*打造*的。与其他可以配合 Assist 使用的语音硬件不同，它不需要刷写固件或任何组装。你只需插上电源，它就会被 Home Assistant 无缝发现。向导会立即启动，帮助你设置语音助手，而且至关重要的是，如果你以前没有使用过语音功能，它会快速引导你完成获得最佳体验所需的步骤。

<p class='img'><img src='/home-assistant/images/blog/2024-12-vpe/wizard.webp' alt="Video of Assist wizard">通过我们的新向导，几分钟内即可启动并运行 Voice Preview Edition</a>

这不是一个 DIY 产品。我们努力让体验尽可能流畅，提供简单快速的更新，以及可以在 Home Assistant 界面中管理的设置。

### 先进的音频处理

如果你一直在关注我们在语音方面的工作，你就会知道我们尝试过很多不同的语音助手硬件。市面上大多数支持 Assist 的硬件在最关键的工作上都表现不佳——听清你的声音，然后提供视听反馈。这正是促使我们打造 Voice Preview Edition 的原因。

<p class='img'><lite-youtube videoid="DS_8cDZKBPc" videotitle="Music Assistant - VPE"></lite-youtube>Voice Preview Edition 的麦克风和音频处理器能在它正在播放的嘈杂音乐中轻松听清命令</p>

我们的 Assist 软件在音频质量不佳时能做的有限，而清晰的音频能极大提升其功能。双麦克风与 XMOS 音频处理芯片相结合，造就了它如此出色的能力。它们共同让 Voice Preview Edition 具备回声消除、稳态噪声消除和自动增益控制，这些都带来了更清晰的音频。再加上搭载 8 MB 八通道 PSRAM 的 ESP32-S3——目前可用的最快的 ESP 与内存组合之一——造就了一台响应极其迅速的设备。这是你今天能买到的最好的 Assist 硬件，而且随着 Assist 功能集在未来几年的扩展，它将继续提供出色的体验。

### 为语音带来选择

Assist 能做到几乎所有其他语音助手都做不到的事情——*它可以在没有互联网的情况下运行* 🤯。你可以对着 Voice Preview Edition 说话，这些命令可以完全在你家的四面墙内处理。在撰写本文时，还有一些相当大的限制，特别是你需要说一种[受支持的语言](/home-assistant/voice-pe/#language-support)，并且需要相当强大的硬件来运行它（我们推荐运行在 Intel N100 或更好处理器上的 Home Assistant 系统）。

<p class='img'><img src='/home-assistant/images/blog/2024-12-vpe/local-cloud.png' style='border: 0;box-shadow: none;' alt="graphic of local vs cloud">云端与本地语音处理对比图</p>

如果你使用的是低配置的 Home Assistant 硬件，有一个简单且实惠的基于互联网的解决方案：[Home Assistant Link](/home-assistant/cloud/)（前身为 Home Assistant Cloud）。这项注重隐私的服务让你可以卸载语音转文字和文字转语音的处理，同时响应迅速并保持较低的能耗。语音转文字是两者中更难在本地运行的，而且我们的云端处理对更多语言来说几乎总是更准确（请访问我们的[语言支持检查器](/home-assistant/voice-pe/#language-support)）。

我们的目标是让 Assist 能够轻松、实惠、完全本地地为所有语言运行。作为一个在过去几年里见证了这项技术快速发展的人，我对这一天的到来持乐观态度，但在那之前，许多语言已经有了一系列提供强大隐私保护的良好选择。

### 完全开放且可定制

<p class='img'><img src='/home-assistant/images/blog/2024-12-vpe/3d-prints.jpg' style='border: 0;box-shadow: none;' alt="Some interesting cartoon-inspired 3D prints for Voice Preview Edition">如果你想要 3D 打印一个新外壳，我们分享了设计文件……这些外壳是必然会出现</p>

我们不仅仅是推出一款新产品，***我们将把它完全开源***。我们是为 Home Assistant 社区打造它的。我们的社区不想要单一的语音助手，他们想要适合自己的那一个——他们想要选择。创建语音助手很难，而且直到现在，解决方案的部分内容还被昂贵的许可证和专有软件所锁定。随着 Voice Preview Edition 的开源，我们希望以此引导一个语音助手生态系统的诞生。

我们努力让 Voice Preview Edition 的方方面面都可以定制，当你与 ESPHome 和 Home Assistant 紧密合作时，这其实相当容易。它在默认设置下就运行良好，但如果你愿意，你还可以自定义 Assist 软件、ESP32 固件和 XMOS 固件。

<p class='img'><img src='/home-assistant/images/blog/2024-12-vpe/grove.jpg' style='border: 0;box-shadow: none;' alt="Voice Preview Edition with packaging">连接 Grove 传感器让你可以把 Voice Preview Edition 当作更传统的 ESPHome 设备使用——这里它同时充当语音助手和空气监测器。</p>

我们还让硬件从内到外都易于改装。例如，随附的扬声器用于警报和语音提示，但如果你想把它当作媒体播放器使用，可以将音箱连接到随附的 3.5mm 耳机插孔，并使用 [Music Assistant](https://music-assistant.io/) 等软件进行控制。随附的 DAC 非常干净，能够播放无损音频。它也可以用作一台非常强大的 ESP32 设备。设备底部有一个 [Grove 接口](https://wiki.seeedstudio.com/Grove_System/)（隐藏在可永久拆除的盖子下），让你可以连接庞大的传感器和配件生态系统。

我们还让拆开它变得毫无痛苦，螺丝易于触及，没有卡扣。我们甚至在电路板上预留了外露的焊盘，让改装更加简单直接。我们提供了所有 [3D 文件](https://voice-pe.home-assistant.io/resources/)，让你可以打印自己的组件……甚至是受卡通人物启发的那些。我们不是来规定你能对你的设备做什么、不能做什么的，我们尽力不碍你的事。

### 社区驱动

Home Assistant 和 ESPHome 的美妙之处在于，在修复问题或添加功能时，你永远不会孤单。我们打造这款设备是为了让社区能够在语音方面更紧密地合作；我们甚至考虑过把它命名为*社区*版。归根结底，是社区在推动语音的发展——无论是参与其开发，还是通过购买官方硬件或 Home Assistant Link 来支持其开发。语音方面已经取得了如此多的成果，我迫不及待想看到我们共同取得的进步。

## 结语

Home Assistant ~~重视~~ 崇尚选择。今天，我们提供了语音硬件的最佳选择之一——一个真正私有且完全开放的选择。我为团队打造出这样一款工作出色、手感极佳的硬件感到无比自豪——这是语音硬件领域的一次巨大飞跃。我预计它将成为未来数年开放语音项目的硬件标杆。我还要感谢我们的语言负责人，他们正在扩大这个项目的影响力；感谢这款 Preview Edition 的测试者们；也感谢过去几年里参与我们语音工作的每一个人。

硬件其实只是故事的一半，真正将这一切凝聚在一起的是软件。Mike Hansen 刚刚撰写了配合本次发布的 [Voice Chapter 8 博客](/home-assistant/blog/2024/12/19/voice-chapter-8-assist-in-the-home/)，其中介绍了我们在过去两年中为让 Assist 今天就能在家庭中工作而构建的所有内容。他还重点介绍了 Voice Preview Edition 旨在帮助加速开发的所有方面。

### [看看语音今天能做什么](/home-assistant/blog/2024/12/19/voice-chapter-8-assist-in-the-home/)
