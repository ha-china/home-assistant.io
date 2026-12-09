---
layout: post
title: "2019 年度总结：回顾"
description: "ING 接待了 150 名 Home Assistant 社区成员，向他们介绍 Home Assistant 是什么以及为什么要开发它。"
date: 2019-11-22 0:41:02
date_formatted: "November 22, 2019"
author: Paulus Schoutsen
author_twitter: balloob
comments: true
categories: Announcements
og_image: /images/blog/2019-11-state-of-the-union/social.jpeg
---
2019 年 11 月 13 日，150 名 Home Assistant 社区成员齐聚阿姆斯特丹的 [ING](https://www.ing.com)，参加 2019 年 Home Assistant State of the Union 大会。

当晚，Paulus Schoutsen（Home Assistant 创始人）和 Pascal Vizeli（hass.io 创始人）介绍了 Home Assistant 的最新进展、我们这样做的原因以及未来的计划。

活动视频已嵌入在下方（从 7:12 开始）：

<div class='videoWrapper'>
<iframe width="560" height="315" src="https://www.youtube-nocookie.com/embed/tc17q1Zn0Xs?start=437" frameborder="0" allowfullscreen></iframe>
</div>

## 致谢

State of the Union 的成功举办离不开以下人员付出的时间和精力：

- [ING](https://www.ing.com) 再次为我们提供场地 ❤️
- Erik-Jan Riemers 负责组织工作——摇滚明星 ⭐️
- Frenck 负责管理直播
- Arjan Vroege 协助团队

## 公告

### 我们是全球第 10 大开源项目

GitHub 发布了他们的 [State of the Octoverse](https://octoverse.github.com/#top-and-trending-projects)，根据贡献者数量将 Home Assistant 列为过去一年中第十大项目。

这尤其令人印象深刻，因为榜单上的其他项目都与市值数十亿美元的公司相关，或由其维护。

<p class='img'><img src='/home-assistant/images/blog/2019-11-state-of-the-union/octoverse.png' alt='Top 10 biggest open-source projects.'>十大开源项目。</p>

### 遍布全球的 Home Assistant ❤️

<div class='videoWrapper'>
<iframe width="560" height="315" src="https://www.youtube-nocookie.com/embed/AsPqrAxSMbU" frameborder="0" allowfullscreen></iframe>
</div>

### 改进的场景

在 Home Assistant 0.102 中，我们将推出全新的场景编辑器。我们还将新增两个场景服务 `scene.apply` 和 `scene.create`。前者允许你在未预先定义的情况下应用场景，后者允许你即时创建场景。

### iOS 应用

[@robbiet480](https://github.com/robbiet480) 已将全新更新的 iOS 应用提交到应用商店，很快就会上线。

[源代码](https://github.com/home-assistant/home-assistant-ios)

### Android 应用

我们发布了全新的 Android 应用！[在此下载。](https://play.google.com/store/apps/details?id=io.homeassistant.companion.android) 它由 [@CedrickFlocon](https://github.com/CedrickFlocon) 开发，并且已经有大量其他贡献者加入进来。太棒了！

[源代码](https://github.com/home-assistant/home-assistant-android/)

### OAuth2 账户关联

我们让 Home Assistant 中的集成更易于使用 OAuth2 账户关联。该功能从 Home Assistant 0.102 开始可用。Somfy 是第一个使用它的合作伙伴。

它通过 Home Assistant Link（前身为 Home Assistant Cloud）提供的小型云服务来实现。所有用户均可免费使用，无需云账户。

<div class='videoWrapper'>
<iframe width="560" height="315" src="https://www.youtube-nocookie.com/embed/y0SECWUVR-M" frameborder="0" allowfullscreen></iframe>
</div>

如果你想为集成添加 OAuth2 账户关联，请查看[更新后的开发者文档](https://developers.home-assistant.io/docs/en/config_entries_config_flow_handler.html#configuration-via-oauth2)。

### 与 Almond 合作：保护隐私的虚拟助手

我们与斯坦福开放虚拟助手实验室合作，将 [Almond](https://almond.stanford.edu/) 带给 Home Assistant 用户。Almond 已升级并集成了 Home Assistant 集成，用户现在可以通过 Lovelace 界面与 Almond 对话。

你可以独立运行它，作为 hass.io 附加组件运行，或使用斯坦福云端托管的版本。

<p class='img'><img src='/home-assistant/images/blog/2019-11-state-of-the-union/almond.png' alt='Short description of what Almond is.'>Almond 的简要介绍。</p>

更多信息请查看[发布公告博客](/home-assistant/blog/2019/11/20/privacy-focused-voice-assistant/)。

### Ada，由 Home Assistant 驱动的语音助手

我们推出了一个名为 Ada 的新项目。Ada 是一个语音助手，它将所有处理工作外包给 Home Assistant 中的语音转文本（新功能！）、对话和文本转语音集成。你可以为每个集成选择自己的服务提供商。

你可以独立运行它，或作为 hass.io 附加组件运行。

更多信息请查看[发布公告博客](/home-assistant/blog/2019/11/20/privacy-focused-voice-assistant/)。

[源代码](https://github.com/home-assistant/ada)。

<p class='img'><img src='/home-assistant/images/blog/2019-11-state-of-the-union/ada.png' alt='Architectural overview of Ada.'>Ada 的架构概览。</p>

<div class='videoWrapper'>
<iframe width="560" height="315" src="https://www.youtube-nocookie.com/embed/8VFZiHcjp78" frameborder="0" allowfullscreen></iframe>
</div>

### Home Assistant Link 的语音服务

Nabu Casa 推出了一项新的测试版服务，由 Azure Cognitive Services 驱动，为 Home Assistant Link 订阅者提供语音转文本和文本转语音服务。这将让你轻松上手 Ada，或用它向家中的音箱发送语音通知。

### Z-Wave

我们一直在与 Open Z-Wave 开发者合作开发新的解决方案，使我们能够迁移到新的 Open Z-Wave 1.6 版本，并在未来更容易保持更新。

我们预计很快会推出 MVP。这项工作由 [@cgarwood](https://github.com/cgarwood) 推动。

[源代码](https://github.com/cgarwood/python-openzwave-mqtt)

### Frenck 加入 Nabu Casa

Frenck 将作为第四名员工加入 Nabu Casa，全职从事 Home Assistant 的工作。

_"如果让我描述我梦想中的工作，那就是成为一名全职开源开发者；通过奉献我的时间和知识来创造和创新开源软件解决方案，让世界变得更美好。让地球上的每个人都有幸免费享受这些成果。"_ &nbsp;&nbsp;&nbsp;–&nbsp;Franck&nbsp;Nijhof&nbsp;(Frenck)，来自&nbsp;[frenck.dev](https://frenck.dev/donate/)

### 用语音创建自动化

我们利用 Almond 的神经网络，**让用户能够使用自然语言生成自动化**。这意味着你现在可以通过告诉 Home Assistant"当我到家时打开灯"来创建自动化，我们会将其转换为 Home Assistant 中相应的自动化。

[源代码](https://github.com/NabuCasa/thingtalk-hass-generator/)。

<p class='img'>
<img src='/home-assistant/images/blog/2019-11-0.102/thingtalk-automation.png' alt='Screenshot of the create automation dialog.'></a>
创建自动化对话框的截图。
</p>

### 分享这份爱 ❤️

Home Assistant 就是社区，社区就是 Home Assistant。请帮助我们传播对 Home Assistant 的热爱，帮助他人，并在 YouTube、博客和其他媒体上分享你的知识。
