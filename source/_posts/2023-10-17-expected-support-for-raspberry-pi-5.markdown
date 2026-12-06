---
layout: post
title: "Expected support for Home Assistant OS on the Raspberry Pi 5"
description: "Stable support for Home Assistant OS on Raspberry Pi 5 expected end 2023/early 2024"
date: 2023-10-17 00:00:00
date_formatted: "October 17, 2023"
author: Stefan Agner
comments: true
categories:
  - Announcements
---
9 月 28 日，Raspberry Pi 宣布推出 [Raspberry Pi 5](https://www.raspberrypi.com/news/introducing-raspberry-pi-5/)，令全世界（说实话，也包括我们）感到惊喜。这块新板子的速度承诺比 Raspberry Pi 4 快一倍以上，并且已经可以预订。Raspberry Pi 预计将在 10 月底之前向客户发货。

根据我们的[分析数据](https://analytics.home-assistant.io/)，目前有三分之一的 Home Assistant 用户使用 Raspberry Pi 4 作为其专用的 Home Assistant 系统。事实上，Home Assistant OS 是 Raspberry Pi 板子上[安装量第三多的操作系统](https://rpi-imager-stats.raspberrypi.com/)。因此，我们猜想你们中的许多人正热切期待新的 Raspberry Pi 5，以升级自己的 Home Assistant 安装。我们对这个新版本的兴奋程度与你们一样，一旦收到 Raspberry Pi 提供的预发布板子，我们就会立即开始开发工作！

由于我们并未参与 Raspberry Pi 的 beta 计划，为 Home Assistant OS 添加 Raspberry Pi 5 支持的工作尚未开始。目前还很难估计工作量有多大，但我们想强调的是，这是一项重要任务，我们希望把它做好。虽然 beta 版本会尽早发布，但我们目前预计稳定版要到今年年底或 2024 年初才会推出。

这意味着在发布时，你无法在 Raspberry Pi 5 上运行 Home Assistant OS。不使用 Home Assistant OS 的[其他安装方法](/installation/)是可用的，但我们只推荐高级用户使用这些方法。如果你目前使用 Home Assistant OS 并且已经预订了 Raspberry Pi 5，我们建议你等待 Raspberry Pi 5 的稳定版发布后再迁移你的安装。

对于 Home Assistant Yellow 的拥有者来说，Raspberry Pi 尚未就基于 Raspberry Pi 5 的潜在 Compute Module 5 发表任何声明。只有当他们提供关于新 Compute Module 及其规格的信息后，我们才能确认与 Home Assistant Yellow 的兼容性。我们还想指出，从 Raspberry Pi 4 发布到 Compute Module 4 发布之间相隔了 16 个月。对于目前正在寻找 Compute Module 4 来完成 Home Assistant Yellow 套件的用户，我们很高兴地告诉大家，Compute Module 4 的供货情况已再次好转，正如 [rpilocator](https://rpilocator.com/?cat=CM4) 上所示。

**更新（10 月 19 日）**：我们本周早些时候收到了 Raspberry Pi 5 板子，目前正在研究 Home Assistant OS 的支持方案。感谢 Raspberry Pi 的各位！对于那些对 Raspberry Pi 5 支持的技术讨论感兴趣或只想关注进展的人，我们已经在 GitHub Discussions 上开设了一个[专门讨论 Raspberry Pi 5 的帖子](https://github.com/home-assistant/operating-system/discussions/2844)。
