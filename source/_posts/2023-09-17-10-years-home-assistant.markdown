---
layout: post
title: "10 years Home Assistant"
description: ""
date: 2023-09-17 00:00:03
date_formatted: "September 17, 2023"
author: Paulus Schoutsen
comments: true
categories: Announcements
og_image: /images/frontpage/HA10_-_Website_banner.png
---
TL; DR：

- Home Assistant 已经 10 岁了，是 GitHub 上第二活跃的开源项目。
- Nabu Casa 已经 5 岁了。没有投资者，Home Assistant 的开发是可持续的。
- Home Assistant Link（前身为 Home Assistant Cloud）现在支持自定义域名的远程连接。
- 开放之家（Open Home）愿景已更新，现在围绕隐私、选择和可持续性。
- Home Assistant 的标志经过了简化和精炼，但依然让人熟悉。[在此了解更多。][logo-blog]
- Home Assistant Green 是一款全新的 99 美元集线器，是 Home Assistant 生态系统新手入门的最简单方式。[在此了解更多。][green-blog]

[![Home Assistant Green](/home-assistant/images/blog/2023-09-ha10/green-intro.png)][green-blog]

<!--more-->
<hr>

那是 2012 年，我是加州大学圣地亚哥分校的访问学者，正在完成我的硕士论文。就在那时，第一款 Philips Hue 产品上市：一个集线器和 3 个灯泡，售价约 200 美元。这个集线器上有一样东西改变了我的生活：它有一个本地 API，允许本地控制。

我一直对编程非常着迷，所以我立即开始用我最喜欢的语言 Python 玩转 Hue API。通过代码让现实世界中的事物发生变化，这让人非常有成就感。2013 年 9 月 17 日，我决定这个游乐场已经演变成了其他人也可以使用的东西，于是将 Home Assistant 的第一个版本推送到了 GitHub。

我并没有打算改变世界。它只是一个游乐场，一个我可以用最新技术、探索 Python 各种可能性的地方。但一点一点地，Home Assistant 获得了关注，更多的贡献者加入进来，我们慢慢开始建立一个社区。



<p class='img'>
<img src='/home-assistant/images/blog/2023-09-ha10/gitter-ha.png' alt='3 people chatting about how great the Home Assistant community is.'>
Gitter 上的 Home Assistant 频道，2015 年 12 月 3 日
</p>


建立一个社区很难，而最初的几年最为重要，因为那时奠定了基础，之后再调整方向就非常困难了。幸运的是，我们有一群很棒的人，他们既参与代码开发，也帮助人们解决使用 Home Assistant 时遇到的问题。

<p class='img'>
<img src='/home-assistant/images/blog/2023-09-ha10/hackernews-ha.png' alt="davidu: This project is far and away becoming the standard for Home Automation. Incredible to watch over the last couple years. Klathmon responds: Not only that, but Home Assistant is by far my favorite example of a well run 'crowd run' open source project. There's no big company bankrolling it (well there kinda is since ubiquiti hired the creator, but not to the same extent something like Chromium is just google), there are a HUGE number of committers, and the structure encourages people to maintain and improve their own contributions via 3rd party packages. There's no fighting, there's not much gatekeeping, it's not overly complicated, and they are EXTREMELY welcoming to new contributions, no matter how 'unique' the use case is (look at some of the integrations! There's integrations for local bus schedule systems!). And on top of that, there's world-class documentation! That's rare enough in paid products, but to see it from a project like this, and the fact that it's almost always up to date is simply amazing. They held my hand through creating 2 new integrations, and I haven't developed in python for almost 10 years, and they were extremely helpful, responsive, and at the end of the day the product got better for everyone. I really don't have enough good things to say about Home Assistant.">
<a href="https://news.ycombinator.com/item?id=17827128">HackerNews，2018 年 8 月 23 日</a>
</p>

## 改进节拍

我们的成功有很多原因：我们的架构、文档的质量，以及一个乐于互相帮助的出色社区。但支撑这一切成功的根本，是我们频繁的发布节奏。它创造了一种节奏，让社区在发布各自成果时保持同步。

我们曾经每两周发布一次，这为其他所有事情设定了日程。每两周，我们都要确保接近完成的贡献得以完成、文档得到更新，并撰写详尽的发布说明。每次发布都是用户尝试新功能并提供反馈的机会，我们可以吸收这些反馈，让他们两周后再试。我们的日程被整个社区采纳，每个项目都开始每两周发布一次，例如 [Home Assistant Podcast](https://hasspodcast.io/)。

<p class='img'>
<img src='/home-assistant/images/blog/2023-09-ha10/release-beat.png' alt='A list of blog posts with release notes.'>
2019 年初，我们仍然每 2 周发布一次
</p>

两周一次的日程的缺点是开发者和社区成员会把自己累垮。每次发布都以一场小型冲刺收尾，然后是一段快速修复不可避免出现的 bug 的时期。我们在跑马拉松，却一直在冲刺；这是不可持续的。我们决定改为每月发布一次，并在 [Home Assistant 2022.12](/home-assistant/blog/2020/12/13/release-202012/) 中采用了基于日期的版本号。

即便如此，即使每年发布 12 次，仍然没有其他智能家居平台能像 Home Assistant 这样快速演进。每个月都有许多新功能到来，让用户能从智能家居中获得更多。

## 操作系统

Home Assistant 最初的受众是铁杆技术极客。你必须手动安装 Python、Home Assistant 及其所有依赖项。当 Pascal Vizeli [推出 Home Assistant Operating System](/home-assistant/blog/2017/07/25/introducing-hassio/)（当时称为 hass.io）时，让非技术用户使用 Home Assistant 迈出了第一步。现在用户可以将 Home Assistant 安装到 SD 卡上，插入 Raspberry Pi，就拥有了一个可以通过用户界面更新的、完全可用的家庭自动化集线器。用户可以完全专注于自动化自己的家。

## 志存高远

当 Home Assistant 五岁时，[我们推出了 Nabu Casa](/home-assistant/blog/2018/09/17/thinking-big/)。Nabu Casa 的目标是让 Home Assistant 的开发可持续。Nabu Casa 来得正是时候，它让我们的开发者有了喘息的时间。我们增长到大约 10 个人之后，Pascal 和我才觉得所有的日常任务都可以分担了。

Home Assistant 是 GitHub 上第二活跃的开源项目（[来源](https://octoverse.github.com/2022/state-of-open-source)）。运营这么大的项目需要大量的管理、流程、结构和维护。这些由 Nabu Casa 的全职员工提供，让贡献者可以专注于有趣的部分：构建 Home Assistant。

Nabu Casa 提供一项名为 [Home Assistant Link](https://www.nabucasa.com) 的服务。它是你本地 Home Assistant 实例的云扩展，让你可以通过端到端加密连接远程访问它，使用最先进的文本转语音系统发送通知，并与语音助手集成。

今天，我们为 Home Assistant Link 推出了一项经常被要求的功能：支持自定义域名。[查看文档了解如何开始使用。](https://www.nabucasa.com/config/remote/#using-a-custom-domain)

## 开放之家

在构建 Home Assistant 的过程中，我们意识到我们的关注点过于狭窄。我们可以打造最出色的智能家居平台（声明一下：我们确实做到了），但如果你的所有设备仍然通过云端通信，你就无法拥有隐私和本地控制。

于是，开放之家诞生了。这是我们围绕隐私、选择和持久性构建智能家居的愿景。今天，我们将对这一愿景做一个小调整，用可持续性取代持久性。可持续性包含了持久性之前的定义（事物需要持续运作），并扩展到节约能源。总体而言，这个术语需要更少的解释。

对于开放之家，可持续性意味着：

- 确保我们支持的设备的耐用性和长寿命，以减少电子垃圾，杜绝企业计划性报废。
- 用智能插座或其他技术升级现有设备。
- 通过支持太阳能硬件和电力数据源，转向可再生能源。
- 通过提供数据驱动的洞察，有意义地消耗能源。
- 减少对云计算数据中心的依赖。本地化比依赖云端更环保。

<img class='no-shadow' src='/home-assistant/images/blog/2023-09-ha10/open-home-values.png' alt='The Open Home values: privacy, choice and sustainability'>

## 与科技巨头竞争

Home Assistant 不仅在开源世界举足轻重，在现实世界中也同样如此。今年早些时候，The Verge [将我们评为](https://www.theverge.com/23749376/smart-home-explained-voice-assistant-tv-gadgets)五大智能家居平台之一，与 Apple、Amazon、Google 和 Samsung 并列。

我们并不害怕竞争对手会夺走我们的用户。它们没有一个能完全本地运行，也没有一个允许用户在自己的应用之外访问自己的数据。这意味着这些平台都不具备成为未来之家基石的核心价值观。凭借开源，我们将继续在我们的开放生态系统中创造更多价值，而竞争对手将继续专注于寻找将其用户群变现的途径。

## 焕新 Home Assistant 标志

<p class='img'>
<img src='/home-assistant/images/blog/2023-09-ha10/logo-cover.png' alt='Beautiful new Home Assistant logo. It is a refined version of the old logo. Feels very familiar.'>
全新的 Home Assistant 标志。由 Madelena Mak 设计。
</p>

今天，我们推出一个焕新且精炼的 Home Assistant 标志，它让人感到熟悉。我们将在接下来的几周内逐步推出。[了解关于新 Home Assistant 标志的更多信息。][logo-blog]

## 分享爱

<p class='img'>
<img src='/home-assistant/images/blog/2023-09-ha10/share-the-love.jpg' alt='Photo of Paulus Schoutsen speaking to a crowd. The slide behind him shows the text "Share the love".'>
Paulus Schoutsen，State of the Union，2018
</p>

Home Assistant 由热爱家庭自动化并希望打造最佳平台的人们创造。它是爱的产物，你一打开应用就能感受到。它完全本地运行，没有任何东西隐藏在付费墙之后，也没有为未来的变现机会而有所保留。Home Assistant 是你的平台，你可以按自己想要的方式使用它和你的数据。

一直以来，上手 Home Assistant 都很困难，因为你必须自备硬件：Raspberry Pi 或类似设备。我们通过推出 [Home Assistant Yellow](/home-assistant/yellow)——我们自己的由 Home Assistant 驱动的智能家居集线器——解决了这个问题。Home Assistant Yellow 是高级用户的梦想。它由 Raspberry Pi Compute Module 4 驱动，包含 Zigbee 和 Thread，并且可以使用 SSD 扩展。

自 Home Assistant Yellow 发布以来，包括 Compute Module 4 在内的组件价格大幅上涨。这导致 Home Assistant Yellow 变得更贵，不再适合刚刚开始使用 Home Assistant 的用户。

今天，我们为新用户提供一种经济实惠的方式来用 Home Assistant 开启他们的智能家居：Home Assistant Green——售价仅 99 美元（建议零售价）。[了解关于 Home Assistant Green 的更多信息。][green-blog]

[![Home Assistant Green](/home-assistant/images/blog/2023-09-ha10/green-intro.png)][green-blog]

[green-blog]: /blog/2023/09/17/home-assistant-green-your-entry-to-home-assistant/
[logo-blog]: /blog/2023/09/17/a-refreshed-logo-for-home-assistant/

## 感谢！🙏

衷心感谢过去 10 年里为 Home Assistant 及其社区做出贡献的所有人。代码、错误报告、帮助他人解决问题或管理我们的社区：非常感谢你们。没有你们，这一切都不可能实现。
