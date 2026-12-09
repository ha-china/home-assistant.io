---
layout: post
title: "弃用 Core 和 Supervised 安装方式及 32 位系统"
description: "此次弃用将有助于集中支持力量并简化开发流程。"
date: 2025-05-22 00:00:00
date_formatted: "May 22, 2025"
author: Franck Nijhof
author_twitter: frenck
comments: true
categories: Public-Service-Announcement
og_image: /images/blog/2025-05-deprecation/art.png
---
<img src='/home-assistant/images/blog/2025-05-deprecation/art.png' style='border: 0;box-shadow: none;' alt="Deprecating Core and Supervised installation methods, and 32-bit systems">

我们今天正式弃用两种安装方法和三种旧版 CPU 架构。我们一直努力让 Home Assistant 几乎能在任何设备上运行，但有时为了推动项目向前发展，我们必须做出艰难的决定。尽管这些变更只会影响一小部分 Home Assistant 用户，我们仍希望尽一切努力，让可能需要迁移的用户能够轻松完成迁移。

从 Home Assistant 2025.6 开始，受影响的系统在更新后会显示一条通知，指出**支持将于六个月后（2025.12 版本）终止**，并建议[迁移到受支持的系统](#how-to-migrate)。在这篇文章中，我们将深入探讨这些弃用背后的考量，以及就这些变更咨询社区后的发现。

我们已弃用以下安装方法：

- **Home Assistant Core** 安装方法，即在 Python 环境中运行系统，请勿与 Container（例如在 Docker 中运行系统）混淆。
- **Home Assistant Supervised** 安装方法，即先运行自己的操作系统，然后在其上安装 Supervisor 及其他依赖组件。

这些是高级安装方法，只有一小部分社区用户选择使用。如果您正在使用这些方法，可以继续使用（甚至可以继续更新系统），但六个月后，您将不再获得支持，其影响将在下一节中说明。在下一个版本（2025.6）发布后，我们的文档中将移除对这些安装方法的引用。今后，[Home Assistant OS](https://github.com/home-assistant/operating-system) 和 [Home Assistant Container](https://hub.docker.com/r/homeassistant/home-assistant) 将成为仅有的受支持安装方法。

未来将只使用目前受支持的 64 位架构（aarch64 和 amd64）。以下旧架构将被弃用：

- **i386**（32 位 x86）是 Intel 和 AMD 在 2003 年之前主要使用的架构，但一些较晚的处理器仍在使用它（例如早期的 Intel Atom 型号）。
- **armhf**（32 位 ARM hard-float）曾被非常早期的单板计算机使用，最著名的是初代 Raspberry Pi。
- **armv7**（32 位 ARM）曾被许多早期单板计算机使用，最著名的是 Raspberry Pi 2。

如果您是少数使用这些架构系统的用户之一，更新到 2025.6 后会收到一条通知，其中会说明如何迁移您的系统。六个月后，您的系统将不再受支持，也不再接收更新。

[查看我们的指南，确认您当前的 Home Assistant 安装是否受到影响。](#check-if-youre-affected)<!--more-->

## 弃用和不受支持意味着什么

简单来说，弃用是指您不再向用户推荐某个功能，因为您打算很快将其移除。由于我们今天弃用了 Core 和 Supervised 安装方法，这意味着我们现在正在努力从文档中移除所有对它们的引用。目标是引导新用户使用我们计划长期支持的安装方法，并劝阻使用那些正在被逐步淘汰的方法。

尽管它们被弃用，我们承诺再支持六个月（直到 2025.12 版本），让现有用户有时间迁移到 Home Assistant OS 或 Container。在此期间，我们将确保这些安装类型在弃用期内正常运行。然而，六个月过后，这些方法将不再受支持，这意味着我们将不再接受问题报告。由于这些安装方法被用于 Home Assistant 的开发，从技术上讲仍然可以更新它们。我们仍然建议迁移到受支持的方法，但这由您自己决定。

由于 i386、armhf 和 armv7 架构也已被弃用，我们目前正在从文档中移除对它们的引用。更重要的是，它们同样适用六个月的支持期。支持结束后（从 2025.12 版本起），我们将不再为这些平台构建或发布发行版或容器。这意味着六个月后，这些系统将不再有更新，如果用户遇到问题，也将无法再向 Home Assistant 维护者寻求支持。

## 我们为什么做出这个决定

### Core 和 Supervised

<p class='img'><img src='/home-assistant/images/blog/2025-05-deprecation/analytics.png' alt="OS and Container represent the vast majority of installation methods">来自我们的 <a href="https://analytics.home-assistant.io/">选择性加入的分析数据</a></p>

Core 和 Supervised 安装方法不仅对用户来说安装和维护复杂——对 Home Assistant 团队来说支持起来也很有挑战。过去，在 Home Assistant 开发之外，运行这些安装方法有一些令人信服的理由，但对大多数人来说，这些理由正在消失。Home Assistant OS 功能强大，拥有丰富的附加组件生态系统，同时也很容易在虚拟机中运行。Container 的采用已成为主流，如今广泛可用，而且系统也拥有更多资源来运行它们。我们逐年看到 Core 和 Supervised 安装占比的下降（目前分别为 2.5% 和 3.3%）。

由于 Core 和 Supervised 维护起来更复杂，它们产生的问题更多、也更难解决。这种复杂性给我们社区驱动的支持体系带来了不成比例的负担，而志愿者们在其中慷慨地贡献时间来帮助他人。这也占用了帮助绝大多数使用更易维护的安装方法的用户的时间。此外，新用户有时会被引导去运行 Core 或 Supervised，从而获得糟糕的体验，可能导致他们放弃这个自动化家居的最佳方式。通过将我们的支持和文档集中在 OS 和 Container 方法上，我们可以大幅改善新用户的上手体验，确保更顺利的起步。

### 旧版 32 位架构

虽然 Home Assistant 非常精简，可以在较旧或低配置的硬件上良好运行，但我们正在弃用的架构确实处于精简程度较高的那一端。这或许解释了为什么使用率如此之低：i386 和 armhf 架构各占安装量的不到 0.5%，而 armv7 仅占 0.95%。使用 armv7 的 Home Assistant 系统中，超过一半的硬件能够运行 64 位操作系统，例如 Raspberry Pi 3 和 4。这些硬件实际上可以升级并迁移到受支持的 64 位版本的 Home Assistant 操作系统。

更广泛的软硬件行业也已转向远离这些较旧的 32 位系统。大多数已采用 amd64 和 aarch64 等 64 位架构，而且我们看到越来越多的我们所依赖的项目不再支持这些 32 位架构。已经出现过多次因保留对这些架构的支持而阻碍新功能开发的情况。

## 您的反馈

对于任何重大变更，我们的目标是确保社区引导这一决策过程。当我们的维护者最初提出这些弃用建议时，我们与社区分享了这一计划（在我们的论坛、GitHub、Discord、Reddit 和其他社交渠道上），并借此收集反馈。这是一场建设性的、文明的讨论，我们了解到了一些有趣的情况，帮助我们推进了这一决定。

首先，我们目前的措辞让社区感到困惑。Core 和 Supervisor 是 Home Assistant OS 的组件，但又与安装方法的名称相似——甚至相同——这对新用户来说不太清晰。我们还发现这些安装方法被以我们从未预料到的方式使用，而且有相当多的人已经在以自定义且不受支持的方式运行 Home Assistant，甚至没有意识到这是不受支持的。

许多受影响的用户希望获得更好的迁移指导。相当多的人不知道我们已将备份和恢复功能扩展到所有安装方法，这大大简化了他们向新平台的过渡。

## 检查您是否受到影响

<p class='img'><img src='/home-assistant/images/blog/2025-05-deprecation/system-information.png' alt="what the system information dialog looks like">蓝色箭头显示您的安装类型，红色箭头显示架构。</p>

如果您不确定自己运行的是哪种**安装方法**：

- 选择[此链接](https://my.home-assistant.io/redirect/system_health/)，或者前往"***设置 > 系统 > 修复***"，选择右上角的三点菜单，然后选择"***系统信息***"。
- 查看"安装类型"字段。如果您运行的是 Home Assistant OS 或 Container，那么您没有问题，因为安装方法的弃用不适用于您。

在[同一个窗口](https://my.home-assistant.io/redirect/system_health/)中，您还可以找到**架构**：

- "CPU 架构"字段会准确告诉您使用的是哪种架构。如果这里显示的是 aarch64 或 x86_64，那么您没有问题，因为架构的弃用不适用于您。

## 如何迁移

<p class='img'><img src='/home-assistant/images/blog/2025-05-deprecation/methods.png' alt="Installation methods and their functionality">绿色为保留，红色为弃用。</p>

如果您已经有一段时间没有迁移过 Home Assistant 系统了，那么过去几年已经有了很多改进。切换系统非常简单：[创建备份](/home-assistant/common-tasks/general/#backups)、下载它，然后在新系统初始化期间[恢复](/home-assistant/common-tasks/general/#restoring-a-backup)它（使用异地备份的 Home Assistant Link（前身为 Home Assistant Cloud）订阅者可以[仅凭密码](/home-assistant/blog/2025/04/02/release-20254/#onboarding-with-a-home-assistant-link-backup)恢复）。现在每种 Home Assistant 安装方法都支持备份，而且无论架构差异如何，您都可以将任何方法的备份恢复到另一种方法上。在许多情况下，恢复成功后几乎不需要再做其他事情（[这让网上的折腾爱好者颇为失望](https://www.reddit.com/r/homeassistant/comments/1kdip17/are_you_kidding_me/)）。我们的文档中有一份完整的指南列表，介绍[如何在不同硬件上安装 Home Assistant](/home-assistant/installation/)。

在考虑迁移到其他安装方法之前，您始终可以选择保持现状。即使它不再受 Home Assistant 项目支持，也不意味着您不能像今天这样继续运行它。这个选择权在您手中。

| 需求                                       | 当前使用        | 迁移到                                                                     |
| ------------------------------------------ | --------------- | -------------------------------------------------------------------------- |
| 带附加组件的 Home Assistant                | Supervised      | Home Assistant OS                                                          |
| 不支持 Home Assistant OS 的系统            | Supervised      | Container（许多附加组件可以作为容器与 Home Assistant 一起运行）            |
| 完全控制宿主系统                           | Supervised      | 在虚拟机中运行 Home Assistant OS，或使用 Container（与附加组件容器一起）   |
| 轻量级方案                                 | Core            | Container |

对于 **Home Assistant Core** 用户，最接近的替代方案是 Home Assistant Container，它最常与 Docker 一起使用。如果您可以将一台设备专门用于 Home Assistant，推荐的安装方法是 Home Assistant OS，它提供类似家电的设置。

对于 **Home Assistant Supervised** 用户，我们建议迁移到 Home Assistant OS——它支持 Supervised 所支持的一切，包括附加组件。如果您想对操作系统有更多控制，也可以在虚拟机中运行 Home Assistant OS，例如使用 Proxmox，或者改走 Home Assistant Container 路线。

对于**被弃用的架构**，通常没有使用现有硬件的受支持迁移路径。因此，您需要寻找与 Home Assistant OS 或 Container 兼容的替代硬件。二手单板计算机和回收的小型办公主机是经济实惠且可持续的选择。在某些情况下，您的系统可能正在运行 32 位操作系统，但能够运行 64 位系统（Raspberry Pi 3 和 4 就是常见的例子，它们虽然能够运行 64 位，却常常运行 32 位操作系统）。在这种情况下，您需要安装一个支持 64 位的操作系统，并在该系统上恢复 Home Assistant。

## 常见问题

- "***如果 Home Assistant Core 用于开发，并且是开发者文档的一部分，为什么不直接提供给最终用户？***"\
  这不仅关乎技术上的可行性，还关乎在我们的论坛和聊天中帮助和支持人们解决他们的问题、故障和疑问。让这些选项对技术能力较弱的人开放会导致支持请求，而如果他们的初次体验很糟糕，也会给项目带来负面影响。用户可以自由地按照自己喜欢的方式继续运行他们的系统。

- "***不再支持 Core 或 Supervised——我还能使用它们吗？***"\
  即使不再受支持，您仍然可以使用它们。有许多用户以各种非官方方式运行 Home Assistant。这一变更只是意味着我们将从最终用户文档中移除它们，并且从官方角度不再推荐使用这些安装方法。

- "***关于这些内容的开发者文档会保留吗？***"\
  是的，会保留。关于在 Python 虚拟环境中直接运行 Home Assistant Core Python 应用的开发者文档将保留。这就是我们开发的方式。本提案只是关于移除最终用户文档和支持。

- "***我可以开始维护这些安装方法吗？***"\
  虽然维护这些方法需要投入精力，但社区可以自由地将文档和代码转移到新的独立项目中。我们的维护者将不再接受问题报告或提供最终用户文档，但这不应阻止任何对这些方法充满热情的人继续运行它们，或帮助他人这样做。

- "***我可以复现你们提供的任何安装方式吗？***"\
  当然可以！我们所有的流水线都是开源且透明的，您随时可以重新创建我们的任何流水线和发布产物，无论是自动化的还是手动的。

- "***这是让 Home Assistant 走向闭源/专有/商业化的第一步吗？***"\
  不，这是不可能的。Home Assistant 将永远保持开源。Home Assistant 由 [Open Home Foundation](https://www.openhomefoundation.org/) 拥有，这是一家经过审计和治理的瑞士非营利基金会，并且——根据法律——受其使命约束。这意味着它将永远是开源的，不能被买卖。
