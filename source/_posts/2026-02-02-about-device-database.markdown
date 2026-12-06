---
layout: post
title: "How we’ll build the device database, together"
description: "We're building a device database to help everyone make better choices for their smart home. Discover our plans and how you can help shape them."
date: 2026-02-02 00:00:00
date_formatted: "February 2, 2026"
author: Matthias Kerstner
comments: true
categories:
  - Announcements
og_image: /images/blog/2026-02-02-about-device-database/art.webp
---
<img src='/images/blog/2026-02-02-about-device-database/art.webp' alt="How we'll build the device database, together" style='border: 0;box-shadow: none;'>

想象一下，在购买智能设备之前就能知道它在你家中的实际表现……不是来自规格表，而是来自那些与你配置相似的用户自愿选择分享的匿名数据。能够回答这样的问题：这个传感器在没有云端的情况下能工作吗？那个智能插座在用户中真的被反馈为可靠吗？"本地控制"是指始终本地，还是只是有时本地？这些设备在不同协议之间能很好地协同工作吗？这个设备在其他用户的家中是什么样子？

<!--more-->

这就是 Open Home Foundation 设备数据库背后的理念：一个由社区驱动的资源，基于全球 Home Assistant 用户自愿分享的匿名数据构建。其目标是：让人们获得所需的信息，从而在他们的智能家居中受益于 <a href="https://www.openhomefoundation.org/about/" target="_blank" rel="noopener">**隐私、选择和可持续性**</a>。

轻松获取这些丰富的数据将改变一切。有了触手可及的设备数据库，你会提前知道有 1000 多名 Home Assistant 用户在完全本地运行那个智能插座，而且它还包含你一直在寻找的电压和功率传感器。或者，如果你看到一个人人称赞的传感器需要蓝牙，而你选择的协议是 Zigbee，那么数据库可以帮你省去购买的麻烦。

当然，已经有一些优秀的设备数据库和兼容性列表。我们自己的 <a href="https://works-with.home-assistant.io/" target="_blank" rel="noopener">Works with Home Assistant</a>（WWHA）计划让产品在家庭环境中接受全面测试，这让我们认识到真实环境测试的重要性。但要真正了解设备在极其多样化的配置（不同的集成、硬件组合、网络连接和协议）中的表现，我们需要更大规模的数据。这正是设备数据库的不同之处：它是数千个真实家庭选择贡献的真实匿名数据。而这只有在你帮助下才可能实现。

## 共同构建

创建设备数据库是一项巨大的工作，我们需要你的帮助。在构建漂亮的新网站或复杂的搜索引擎之前，第一步是确保你选择分享给我们的数据是准确的、匿名的且有意义的，因此我们优先考虑：

* **隐私至上：** 我们收集的信息严格遵循我们的 <a href="https://drive.google.com/file/d/18Bw8P2Wxr0uWgcqLAf4TfH6aMOmcgw0q/view" target="_blank" rel="noopener">隐私原则</a>：我们不收集任何个人数据，绝不。相反，我们只分享设备数据的聚合版本，确保社区获得所需的洞察，同时不损害任何人的隐私。详情请查看我们的 <a href="https://www.openhomefoundation.org/device-database-data-use-statement" target="_blank" rel="noopener">数据使用声明</a>。
* **真实环境背景：** 我们的设备数据库以通过这个新的 [Labs](https://www.home-assistant.io/integrations/labs/) 功能选择参与的用户的 Home Assistant 实例中的匿名设备数据为核心。
* **打好基础：** 为筹备这一倡议的第一阶段，我们邀请了 Open Home Foundation 的成员、我们的商业合作伙伴以及众多 Home Assistant 用户，选择与我们分享他们的设备数据。这一协作的开端帮助我们聚合了**超过 160 个集成中的 2000 多个独特设备**，未来还会有更多。
* **透明度：** 我们已推出了一个用于聚合统计数据和数据下载的初始公开仪表盘，让你在洞察不断增长的过程中先睹为快。当然，我们不会止步于此，因为我们正在一步一步地进行……

## 任何事情都不会一蹴而就

就像我们所做的一切一样，设备数据库倡议遵循稳定、迭代的方式，这需要时间。我们想坦诚地说：**任何事情都不会一蹴而就**。我们不相信闭门造车多年，只为推出我们心目中"完美"的成品（剧透：完美是不存在的！）。相反，我们以真正的开源精神，在公开环境中构建，尽早发布实验性成果，并根据社区的实际使用情况进行改进。

现在，在早期阶段，我们的重点是**播下种子并收集真实环境信息的最初萌芽**，以及你的反馈。这样，我们之后构建的工具才能随着你的需求一起成长和演进。

## 下一步

遵循我们的迭代理念，我们制定了一系列小而可控的里程碑路线图，旨在每一步都收集反馈：

### 1. 在 Home Assistant Labs 中上线

我们将在 **2026.2 版本的 Home Assistant** 中将 Open Home Foundation 设备数据库作为 Labs 功能推出。其目的是扩大可见度，触达更广泛的愿意通过选择分享设备数据并提供宝贵反馈来做出贡献的受众（你好，说的就是你 👋）。

### 2. 把数据交到你手中

基于我们收集的更多洞察和反馈，我们计划在 2026 年上半年推出首个公开的设备数据库网页界面。计划是让你能够更轻松地浏览和交互这些信息，而不仅仅是简单的统计仪表盘。

虽然这个初始版本远非最终版本（如果真有最终版本的话！）。但通过尽早把它交到你手中，我们可以更好地了解下一步的方向，并确保我们未来的工作专注于对你最有价值的功能。

### 3. 鼓励社区贡献

从一开始，我们就在建立简单的流程，让你更容易做出贡献，让你能够通过添加真实环境的洞察来丰富设备数据库，这一切都在我们社区的监督之下。其结果是：一个真实且无偏见的事实来源，帮助每个人在智能家居的隐私、选择和可持续性方面做出明智的决定。

## 现在轮到你了！

因为这个项目属于社区，我们需要尽早且经常听取你的意见，以帮助塑造未来的方向。

**这是一场马拉松，而不是短跑。** 设备数据库只有通过未来数月和数年持续、集体的努力才能成为权威资源，但一点一点、一个设备一个设备地，我们可以一起创造伟大的东西！以下是你可以参与的方式：

* **启用设备分析：** 如果你使用 Home Assistant，在 Labs 菜单中 <a href="https://my.home-assistant.io/redirect/labs/" target="_blank" rel="noopener">选择加入设备分析</a> 是为设备数据库做贡献的直接方式。
* **提供反馈：** 我们创建了一个简单的 <a href="https://forms.gle/GqvRmgmghSDco8M46" target="_blank" rel="noopener">调查表单</a>，让你告诉我们你对这一倡议的看法，以及你为什么愿意（或不愿意！）做出贡献。
* **加入讨论：** 我们还有一个专门的 <a href="https://discord.com/channels/330944238910963714/1463602457924997236" target="_blank" rel="noopener">Discord 频道</a>，想听听什么对你最重要：我们如何才能把设备数据库打造成一个社区在未来数年都能信赖的繁荣资源？

让我们一起构建一个透明、开放、由社区驱动的真实智能家居生态系统地图：每一次贡献都会让它变得更好。我们希望你能成为其中的一员。
