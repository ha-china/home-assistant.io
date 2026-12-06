---
layout: post
title: "HACS 2.0: The best way to share community-made projects just got better"
description: "2.0 brings new features making it the best to share community-made integrations and UI elements."
date: 2024-08-21 00:00:01
date_formatted: "August 21, 2024"
updated: 2026-11-24 00:00:00
updated_formatted: "November 24, 2026"
author: Joakim Sørensen
comments: true
categories: Announcements
og_image: /images/blog/2024-08-hacs2/art.png
---
<p class='img'><img src='/images/blog/2024-08-hacs2/art.png' style='border: 0;box-shadow: none;' alt="HACS 2.0 - The best way to share community-made projects just got better">Art by Clelia Rella</p>

{% note title="Update" %}
自 Home Assistant 2026.11 起，HACS 已作为[Marketplace](/integrations/marketplace/)内置于 Home Assistant 中。本文描述的是撰写时的 HACS。本文中的安装步骤已不再适用。
{% endnote %}

**TL;DR：** HACS 2.0 是一大步跨越，带来了更简便的安装方式、更快的更新、全新的 UI，以及正式的 Home Assistant 更新/修复通知。

Home Assistant 的社区商店 HACS 现已发布 v2.0，带来了一些重大改进，继续使其成为查找、安装和更新优秀社区制作的集成与 UI 元素的最佳方式。此前，HACS 已被接纳为[Open Home Foundation](https://www.openhomefoundation.org/)的协作伙伴，以认可其在 Home Assistant 开放生态中的重要作用。

请注意，HACS 是一款高级工具，可以向你的 Home Assistant 安装中添加自定义代码，这可能会给你的 Home Assistant 系统带来问题。如果你是新手，或者把稳定性放在首位，[HACS 可能并不适合你](#how-to-install)。

## 跳转到各章节 <!-- omit from toc -->
- [HACS 达到 v2.0](#hacs-reaches-v20)
- [什么是 HACS？](#what-is-hacs)
- [为什么要使用 HACS？](#why-use-hacs)
- [HACS 简史](#a-brief-history-of-hacs)
- [如何安装](#how-to-install)

***想跳过这篇博客，直接开始体验 HACS 2.0？*** 请记住要谨慎操作，并且在[安装](#how-to-install)之前不要跳过备份步骤。

<!--more-->

## HACS 达到 v2.0

这是 HACS 迄今为止最大的更新之一，但如果你还不确定 HACS 是什么，或者为什么要考虑使用它，请查看我们[下方的说明](#what-is-hacs)。

### 全新前端 <!-- omit from toc -->

<img src='/images/blog/2024-08-hacs2/frontend.png' style='border: 0;box-shadow: none;' alt="HACS frontend looks like data tables">

HACS 2.0 的[主仪表盘](https://www.hacs.xyz/docs/use/repositories/dashboard/)借鉴了 Home Assistant 的设计，现在与你在实体或自动化页面上看到的数据表格的原生外观和功能高度一致。这包括筛选、分组、排序和搜索等选项。

### 更快的下载速度 <!-- omit from toc -->

<img src='/images/blog/2024-08-hacs2/downloads.png' style='border: 0;box-shadow: none;' alt="HDownload window going very fast">

以前，HACS 100% 依赖 GitHub 获取信息，从文件位置到星标数量，因此我们需要限制 API 调用（因为 HACS 用户非常多）。为了提升速度，我们创建了一个存储在 Cloudflare R2 存储桶中的[远程数据集](https://www.hacs.xyz/docs/faq/data_sources/)，它会定期更新。文件仍然从 GitHub 下载，也仍会联系其 API，但调用次数将大幅减少，速度提升非常显著。在这背后，这是一项巨大的工作，需要持续的成本投入，也体现了 Open Home Foundation 能够为像 HACS 这样的社区驱动项目提供的支持。

### 更新与修复 <!-- omit from toc -->

<img src='/images/blog/2024-08-hacs2/updates-repairs.png' style='border: 0;box-shadow: none;' alt="update all your Home Assistant from the same place">

再也不用每天访问 HACS 页面检查更新了。现在，更新会以原生 Home Assistant 的格式，出现在系统和附加组件[更新](https://my.home-assistant.io/redirect/updates/)出现的相同位置。此外，更新完成后，它们还会为你提供修复建议（例如，重新加载仪表盘或重启 Home Assistant）。

### 其他改进 <!-- omit from toc -->

我们还重命名了一些内容，使其更易于理解，包括将"category"改为"type"，将"Lovelace"改为"dashboard"（Lovelace 需要为[Grace](https://www.home-assistant.io/blog/2024/03/04/dashboard-chapter-1/#what-is-project-grace)腾出位置）。我们还加入了模板管理功能，它利用新的[模板类型](https://www.hacs.xyz/docs/publish/template/)来增强你的 Jinja 模板。

{% note %}
**重大变更** - 存在一些重大变更，例如移除 YAML 配置、不再包含 NetDaemon 类型，以及[将测试版选择移至开关实体](https://www.hacs.xyz/docs/use/entities/switch/)。许多变更更可能影响那些通过 HACS 分享代码的用户，请查看[发布说明以获取完整列表](https://github.com/hacs/integration/releases/tag/2.0.0)。
{% endnote %}

## 什么是 HACS？

Home Assistant 的核心理念是选择自由，而 HACS 正是这一理念的体现，让你可以使用数百个社区制作的集成、卡片、主题等。HACS 实际上并*不是一种黑客手段*，因为 Home Assistant 一直允许你添加自定义集成和 UI 元素——HACS 只是提供了一个精简的界面来查找、安装和更新这些内容。

HACS 是 *Home Assistant Community Store* 的缩写，尽管名字如此，它并不出售任何东西——一切都是免费且开源的。HACS 是为社区中那些编写自定义代码以弥补他们认为 Home Assistant 所缺失功能的人而存在的。它允许他们通过将自己的 GitHub 仓库提交到 HACS，不受限制地与社区轻松分享这些代码。这意味着这些项目由上传它们的社区成员维护，而不是由 HACS 或 Home Assistant 维护。如果你想进一步了解你正在安装的内容，或者报告问题，始终有指向原始代码的链接。

为了澄清关于 HACS 最大的误解：**它不安装附加组件**。Home Assistant OS 本身就有自己的[内置 Home Assistant 附加组件商店](https://my.home-assistant.io/redirect/supervisor_store/)。附加组件与 Home Assistant 并行运行，而 HACS 安装的是可以在 Home Assistant 中运行的自定义代码（这对系统稳定性有影响，下文会详述）。

## 为什么要使用 HACS？

**更多集成** - 并非所有设备和服务都能被 Home Assistant 开箱即用地支持，而 HACS 有助于填补这些空白。HACS 上有数百个集成，有些是因为作者没有时间满足 Home Assistant 的要求，有些则在做 Home Assistant 不允许的事情，例如网页抓取（有时这是唯一的方法，但[并不是个好主意](https://github.com/home-assistant/architecture/issues/252)）。只需注意，这些决定可能以牺牲稳定性为代价。

**高级集成** - 一些 HACS 集成是其核心对应版本的更复杂、更高级的版本，而另一些集成则组合多个传感器以提供新的数据点。其中一些"集成"甚至为 Home Assistant 提供了高级的新功能和设置。它还支持快速开发，因为可以在 Home Assistant 的更新周期之外推送更新。

**卡片和主题** - 社区开发者和设计师正在构建一些令人惊叹的卡片、UI 和主题——顺便说一句，如果你就是其中之一，[我们的前端团队需要你的帮助](/blog/2024/07/26/dashboard-chapter-2/#process-how-can-we-work-together)。HACS 让这些设计的安装和更新变得非常简单快捷。

**脚本和模板** - 这是分享脚本和模板最简单的方式，同时还能通过更新向用户推送新的改进。

## HACS 简史

HACS 始于 2019 年，是我（[Joakim Sørensen](https://github.com/ludeeus)）第三次尝试构建一个社区商店。它起步很小，但很快成为事实上的标准，众多才华横溢的社区创作者提交了他们的项目。Home Assistant 团队从第一天起就给予了支持，即使 HACS 的下载量达到数十万次，我们都一致同意它应保持为 Home Assistant 的可选附加组件。让用户可以选择以牺牲稳定性为代价为 Home Assistant 添加新功能。

我于 2020 年加入[Nabu Casa](https://www.nabucasa.com/)，部分原因是我在 HACS 上所做的工作，但我受雇是为了更广泛地参与 Home Assistant 的开发，而不是专门做 HACS。顺便一提，我并不是唯一一位从 HACS 起步、如今在 Nabu Casa 工作的开发者：前端团队的[Paul Bottein](https://github.com/piitaya)构建了[Mushroom Cards](https://github.com/piitaya/lovelace-mushroom)，目前支持 Matter 开发的[Marcel van der Veldt](https://github.com/marcelveldt)构建了[Music Assistant](https://music-assistant.io/)。

多年来，我在业余时间继续开发 HACS，但原始版本中总有一些方面限制了它的发展。最近，[Open Home Foundation](https://www.openhomefoundation.org/)主动联系，将 HACS 纳为协作伙伴，并提供了开发支持。来自 Nabu Casa 和社区的众多人员加入进来提供支持，最终带来了你今天看到的这一长串改进。

就在我们发布这次重大更新之前，它在 GitHub 上的星标数突破了 5,000！正是 HACS 上的这些项目成就了它的今天，我要真诚地感谢每一位继续向商店贡献代码的人。

## 如何安装

{% note %}
**请谨慎操作** - HACS 并不适合所有人。如果你是 Home Assistant 新手，或者希望在智能家居中获得最稳定的体验，HACS 可能不适合你。这些是社区制作的项目，不会经过与提交到 Home Assistant 的项目同样严格的审查。可能存在无法正常工作的项目，甚至更糟，会破坏你的系统。与单独运行、与 Home Assistant 并行的附加组件不同，HACS 项目直接在 Home Assistant 中运行其代码，这增加了系统崩溃或受损的可能性。在使用 HACS 之前，请务必[备份你的系统](https://hacs.xyz/docs/use/data/#creating-a-backup)，并将备份下载到另一台设备上。
{% endnote %}

HACS 应该可以在任何最新版本的 Home Assistant 上运行，甚至可以在 core 安装上运行。它还需要一个 GitHub 账户。如果你已经安装了 HACS 1.X，请先进行备份，然后进入 HACS 并点击 HACS 的更新按钮（注意：更新后无法降级）。

如果你是 Home Assistant OS 用户，以下是安装方法（如果你没有使用我们的操作系统，[请访问此页面](https://www.hacs.xyz/docs/use/download/download/#to-download-hacs-core)）：

1. [备份你的系统](https://my.home-assistant.io/redirect/backup/)，并将其下载到另一台设备妥善保存。

2. 安装附加组件：使用[此链接](https://my.home-assistant.io/redirect/supervisor_addon/?repository_url=https%3A%2F%2Fgithub.com%2Fhacs%2Faddons&addon=cb646a50_get)添加 HACS 附加组件仓库，并安装其链接的附加组件，[![打开你的 Home Assistant 实例并显示附加组件的仪表盘。](https://my.home-assistant.io/badges/supervisor_addon.svg)](https://my.home-assistant.io/redirect/supervisor_addon/?repository_url=https%3A%2F%2Fgithub.com%2Fhacs%2Faddons&addon=cb646a50_get)

3. 启动该附加组件（无需"开机自启"，你只需运行一次）。

4. 前往该附加组件的"日志"，按照其中的说明操作。

5. 完成后，重启 Home Assistant，并前往[设备页面](https://my.home-assistant.io/redirect/devices/)。添加 HACS 集成，并按照说明将其与你的 GitHub 账户关联。

***安装好了，接下来呢？*** 开始下载一些自定义集成和 UI 元素吧。有许多优秀的社区资源列出了最佳的自定义[集成](https://community.home-assistant.io/c/projects/custom-integrations/47?ascending=false&order=views)、[卡片](https://community.home-assistant.io/c/projects/frontend/34?ascending=false&order=views)、[主题](https://community.home-assistant.io/c/projects/themes/29/l/top)等。

## 结语 <!-- omit from toc -->

这些年来帮助 HACS 开发的人太多，无法在这篇博客中一一感谢。感谢你们提交项目、报告问题、修复代码，以及使用这个有趣的小型副业项目。最重要的是，感谢[Home Assistant Link 订阅者](https://www.nabucasa.com/)（前身为 Home Assistant Cloud）。他们使这次更新成为可能——他们不仅支付我的薪水，还资助 Open Home Foundation，而后者的支持至关重要。
