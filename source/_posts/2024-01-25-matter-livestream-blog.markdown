---
layout: post
title: "Matter 现状"
description: "一起回顾我们于 2024 年 1 月 10 日（星期三）播出的 Matter 现状直播的全部精彩亮点。"
date: 2024-01-25 00:00:01
date_formatted: "January 25, 2024"
author: Marcel van der Veldt
comments: true
categories: Matter
og_image: /images/blog/2024-01-matter/matter.png
---
在两周前的 State of Matter 直播中，我们解释了什么是 Matter、它与 Thread 的关系，以及如何将它与您可能已经熟悉的现有协议（如 Zigbee 或 Z-Wave）进行比较。

在这篇博文中，我们为您提炼了直播的精华内容。我们还在相关部分链接到了我们更新的 [Matter](/home-assistant/integrations/matter/) 和 [Thread](/home-assistant/integrations/thread/) 文档。

您可以在这里观看完整的直播：

<lite-youtube videoid="rEugjMk-4II" videotitle="State of Matter"></lite-youtube>

我们还会在这篇博文中，在对应的标题下突出展示直播的各个片段，这样您就可以直接观看您感兴趣的部分！

<!--more-->

## 为什么我们相信 Matter

<lite-youtube videoid="rEugjMk-4II" videoStartAt="213" videotitle="State of Matter"></lite-youtube>

我们相信 Matter：它是开源的，最重要的是，它默认完全本地化。Matter 将使我们能够通过一个标准化的协议控制各种设备，从灯具、扫地机器人到电视，以及许多其他 IP 连接设备。这是朝着更可持续、更省心的智能家居产品迈出的一大步。因此，Nabu Casa 使用从 Home Assistant Link（前身为 Home Assistant Cloud）订阅者那里获得的收入（谢谢大家！）来雇佣致力于实现 Matter 的开发者。我们甚至以参与成员的身份加入了连接标准联盟（CSA）——Matter 标准背后的组织——以便在标准制定过程中占据前排位置，并捍卫[开放之家价值观](/home-assistant/blog/2021/12/23/the-open-home/)。

Matter 一年前才刚刚推出，而像 Zigbee 这样的标准已有二十年的历史，因此在设定期望时考虑到这一点很重要。如果您已经在现有的本地标准（如 Zigbee 或 Z-Wave）上投入了大量资金，那么在现阶段，Matter 可能不是您的最佳选择。我们认为没有理由把这些现有的智能家居设备扔掉，尤其是当它们仍然运行良好时——毕竟，可持续性是我们的[开放之家价值观](/home-assistant/blog/2021/12/23/the-open-home/)之一。但如果您是智能家居领域的新手，正在寻找采用本地、无云标准、即使多年后仍能正常工作的设备，那么请关注 Matter。该标准正在快速发展，每年有两次重大更新，发布新的设备类型以及对现有设备的增强功能。

在这第一年之后，目前 Matter 设备的选择仍然有些有限，但许多公司一直在利用这段时间进行开发，我们预计很快会有更多设备发布。每个月都有越来越多的公司[加入 CSA](https://csa-iot.org/members/) 并采用该标准。我们认为 Matter 将会长期存在，并将被广泛采用。

## 揭开 Matter 的神秘面纱

<lite-youtube videoid="rEugjMk-4II" videoStartAt="525" videotitle="State of Matter"></lite-youtube>

要真正理解我们所说的 Matter 是什么，我们建议您阅读我们[更新的 Matter 文档](/home-assistant/integrations/matter/)，或观看直播中的这一章节。

<p><img src='/home-assistant/images/blog/2024-01-matter/matter-diagram.png' class='no-shadow' /></p>

在这一片段中，我们的产品经理 JLo 使用您在上面看到的图表，以通俗易懂、直观的方式解释了 Matter。看完这个视频后，您就不用再为 Thread、边界路由器、桥接器或其他 Matter 术语而困惑了。

## Home Assistant 中 Matter 的现状

在过去的一年里，我们一直在为在 Home Assistant 中支持 Matter 设备打好基础。我们的实现基于官方的 Matter SDK，我们计划让它获得 CSA 的官方认证，以证明它可以与所有带有 Matter 标志的产品无缝配合使用。但我们还没有做到这一点；这就是为什么我们仍然在集成列表中将 Matter 标记为 Beta。在我们的实现获得认证之前，这一点不会改变。

我们仍在修复 bug、编写文档、添加缺失的功能，并进行大量的故障排查。在这条路上我们并不孤单，因为许多制造商也需要这第一年来熟悉新标准，导致一些不稳定的早期设备进入市场。我们还不得不调整 Home Assistant Operating System，使其能够与 Matter、Thread 及其 IPv6 要求良好配合。

这是一段坎坷的——有时甚至令人沮丧的——旅程，但一切都在慢慢步入正轨。厂商已经修复了其 Matter 设备固件中的 bug，各种新设备正在商店中涌现，Matter 1.1 和 1.2 更新为该标准带来了大量的稳定性修复。

从我们的角度来看，Matter 在启动仅仅几年后就已经达到这样的状态，实在令人惊叹。您可以清楚地看到，从小到大众多公司相信 Matter 并共同努力改进它所展现出的巨大力量。

### 在 Home Assistant 中开始使用 Matter

<lite-youtube videoid="rEugjMk-4II" videoStartAt="2652" videotitle="State of Matter"></lite-youtube>

如果您想在 Home Assistant 中开始使用 Matter，阅读[文档](/home-assistant/integrations/matter/)或观看直播中涵盖所有内容的这一章节是非常重要的。

Matter 有一些您应该了解的注意事项，而且由于我们仍处于 Beta 阶段，并非一切都像我们期望的那样完善。

如果您遵循文档中的要求/建议，您会看到目前有四种场景在 Home Assistant 中是稳定且运行良好的：

- 使用基于 WiFi 的 Matter 设备，如 TP-Link（Matter）智能插头。
- 使用 Matter 桥接器，如 Aqara M2 或 SwitchBot Hub 2。
- 使用基于 Thread 的 Matter 设备；如果您有一部 Apple iPhone 和一台或多台可被 Home Assistant 用作 Thread 边界路由器的 Apple 设备：HomePod gen2、HomePod Mini、Apple TV 4K（带以太网）。
- 使用基于 Thread 的 Matter 设备；如果您有一部 Android 手机和一台或多台可被 Home Assistant 用作 Thread 边界路由器的 Google 设备：
Google Nest Hub v2、Google Nest Hub Max、Google Nest WiFi Pro

这里*非常*重要的是要注意，对于基于 Thread 的设备，目前推荐的设置使用与您手机类型相匹配的 Apple 或 Google 边界路由器。请不要担心——这并不意味着您必须将设备添加到它们的生态系统中。Home Assistant 只是使用它们来访问 Thread 无线电网络。Home Assistant Matter 控制器与您的 Matter 设备之间的通信是完全加密且安全的。

使用 Home Assistant 本身作为 Thread 边界路由器（例如，使用 Home Assistant Yellow 或 Home Assistant SkyConnect 中的 Thread 无线电）目前仍在开发中，仅推荐给技术经验较丰富的用户。目前，由于一个 bug，它只能在您使用 Android 手机时进行设置。对于 iOS/Apple 生态系统的用户，尚无法将 Home Assistant SkyConnect 或 Home Assistant Yellow 设置为 Thread 边界路由器。我们建议 iOS 用户在他们的 Thread 设备附近放置例如 HomePod Mini 或其他 Apple 边界路由器，以获得所需的 Thread 覆盖范围。或者，您可以继续使用基于 WiFi 的 Matter 设备。

### 重要提示

您*不*需要任何额外的硬件或无线电来使用 Matter 设备。任何运行 Home Assistant Operating System 的设备，无论是 Home Assistant Green、Raspberry Pi 还是任何其他安装方式，都已经是功能齐全的 Matter 控制器。您可以开箱即用地连接基于 WiFi 的 Matter 设备。只有当您计划使用基于 Thread 的 Matter 设备时，才需要以 Thread 边界路由器形式提供的额外硬件。

### 我们的无忧 Matter 体验建议：

- 阅读 Matter 的[文档](/home-assistant/integrations/matter/)。
- 最容易上手的设备是基于 WiFi 的 Matter 设备和 Matter 桥接器。请注意，许多拥有 Matter 桥接器的品牌在 Home Assistant 中也有出色的原生集成，这些集成可能提供 Matter 标准中尚未提供的功能。
- 您需要运行 Home Assistant Operating System。不支持其他安装类型。
- 您需要一个标准（扁平）网络。带有 VLAN、mDNS 响应器等的企业级网络设置会打破 Matter 对网络的预期，不受支持。保持简单，它就能正常工作。
- 在您的家用路由器和 Home Assistant Operating System 上启用 IPv6。您不需要从互联网服务提供商那里获得 IPv6，因为 Matter 设备是在本地运行的。但您确实需要确保它在您的家庭网络上已启用。
- 如果您计划使用基于 Thread 的 Matter 设备，您需要在家中拥有一台或多台 [Thread 边界路由器](/home-assistant/integrations/thread/)。Home Assistant 也可以与来自 Google 或 Apple 的第三方 Thread 边界路由器配合使用，而无需将您的设备添加到它们的生态系统中。
- 始终检查设备包装，确保它带有 Matter 标志。Thread 也用于其他标准，因此包装上带有 Thread 标志的设备不一定是 Matter 设备。
- 请注意，Matter 仍处于早期阶段，因此并非您习惯的每个高级功能目前都已在该标准中实现。

- 使用最新版本的 Home Assistant 和 Home Assistant Companion 应用，因为我们正在持续改进 Matter 支持并修复 bug。使用最新版本可能会决定您能否将设备添加到 Home Assistant。

### 支持

如果您遇到问题，请加入我们的 [Discord 服务器](/home-assistant/join-chat/)，我们在那里有一个专门的 Matter 频道。我们的开发人员和许多经验非常丰富的社区成员都在那里活跃，帮助您解决 Matter 设置问题。只有在遇到真正的 bug 时，才请在我们的 GitHub issue 跟踪器上打开一个 issue。

## Home Assistant 中 Matter 的未来

<lite-youtube videoid="rEugjMk-4II" videoStartAt="4450" videotitle="State of Matter"></lite-youtube>

在不久的将来，我们将专注于改善引导和管理 Matter 设备的用户体验。尤其是向 Home Assistant 添加新的 Matter 设备应该尽可能轻松无压力。

<p><img src='/home-assistant/images/blog/2024-01-matter/matter-roadmap.png' class='no-shadow' /></p>

这是我们目前关注的重点：
- 将设备从 Home Assistant "共享"到另一个 Matter 控制器的功能。
- 在 Home Assistant 界面中显示设备的基本信息和诊断信息，并添加一些故障排查选项，例如强制进行完整的 interview。

这是我们接下来将关注的重点：
- 一个更简单的添加 Matter 设备的流程（该过程称为 commissioning），我们将一步步引导用户，从设备开箱到能够在 Home Assistant 中控制它。目前，我们专注于前面提到的稳定场景。这意味着我们正在改进 companion 应用中的 commissioning 流程，依靠您手机中内置的 Matter 功能，并（如有必要）使用由您手机厂商（Google 或 Apple）管理的 Thread 网络。
- 更好地处理控制器之间的设备共享（该功能称为 multi-admin）。添加全新的 Matter 设备（commissioning）与共享已被 Matter 控制器控制的设备（multi-admin）不属于同一个流程。这一差异由 Matter 标准及其安全特性决定；当前控制器（管理员）必须允许设备加入另一个控制器。如今这一点经常被误解，我们正在努力创建一个更好的流程，引导用户为其设备选择正确的路径。
- 我们希望在当前平台中实现一些缺失的功能，例如灯光过渡和场景。

这是我们长期想要实现的目标：
- 能够使用 Home Assistant SkyConnect 或 Home Assistant Yellow 作为 Thread 边界路由器来连接基于 Thread 的 Matter 设备，而无需使用 Apple 或 Google 边界路由器。

除此之外，随着新设备类型被添加到规范中或现有设备类型得到扩展，我们将持续专注于扩展对新设备的支持。在某些情况下，制造商甚至会亲自为 Home Assistant 做贡献，以确保支持新的设备类型。

我们还在持续保持 Matter 集成的质量达到 Home Assistant 的标准，并修复用户面临的影响最大的问题。例如，现在我们正在确保断电的 Matter 设备在 Home Assistant 中得到更好的处理。

## 使用 Home Assistant Yellow 或 Home Assistant SkyConnect

<lite-youtube videoid="rEugjMk-4II" videoStartAt="5209" videotitle="State of Matter"></lite-youtube>

正如我们在前面谈论推荐场景时提到的，将 Home Assistant Yellow 或 Home Assistant SkyConnect 用于 Thread 仍在开发中，仅推荐给技术经验丰富的用户。

这就是为什么我们目前对 Home Assistant Yellow 和 Home Assistant SkyConnect 的建议是使用 Zigbee 固件来驱动您的 Zigbee 网络。这是一个稳定的解决方案，自这些产品推出以来一直可靠运行，并提供出色的体验。

随着我们继续在 Home Assistant 中开发 Matter，我们现在专注于确保 Thread 体验能够迎头赶上并成为一等公民，使您无需第三方 Thread 边界路由器即可轻松在 Home Assistant 中连接基于 Thread 的设备。Thread 固件在底层已经完全可用，但我们仍有一些工作要做，以使在 Home Assistant 中使用基于 Thread 的设备的体验感觉良好。正如我们在关于 Home Assistant 中 Matter 未来的章节中提到的，我们预计在未来几个月内在这方面取得重大进展。一旦体验得到改善，我们将推荐使用此 Thread 固件来驱动您的 Thread 网络，作为使用来自 Apple 或 Google 的第三方 Thread 边界路由器的替代方案。

还有第三种实验性的固件选项，支持多协议，它允许这些产品中的 Silicon Labs 芯片用一个无线电同时连接 Zigbee 和 Thread 网络。我们在发布 Home Assistant Yellow 和 Home Assistant SkyConnect 时宣布了发布支持多协议固件的意向，该固件自 2022 年 12 月起已可用。它集成了 Silicon Labs SDK，该 SDK 增加了对多协议的支持。在多协议固件的进一步开发和测试过程中，我们得出结论：虽然 Silicon Labs 的多协议可以工作，但它存在技术限制。这些限制意味着与使用专用的 Zigbee 和 Thread 无线电相比，用户将无法获得最佳体验。这就是为什么我们不推荐使用此固件，它将保持为 Home Assistant Yellow 和 Home Assistant SkyConnect 的实验性功能。如果您目前安装了多协议固件但没有主动使用它连接 Thread 设备，我们建议您[禁用多协议](https://skyconnect.home-assistant.io/procedures/disable-multiprotocol/)。

对于对体验满意的多协议固件现有用户来说，没有任何变化。实验性的多协议固件将保持可用，但我们不会向新用户推荐它。相反，我们将专注于确保专用的 Zigbee 和 Thread 固件为用户提供最佳体验。

## 感谢

在实现 Matter 的第一年之后，我们非常高兴技术基础已经处于良好状态。我们现在可以迈出下一步，确保整个 Matter 体验尽可能完美！感谢所有与我们一同走过这段旅程的用户，感谢他们提供了宝贵的反馈和 bug 报告，并分享了他们的经验，让我们知道如何让 Home Assistant 中的 Matter 变得更好。也感谢所有观看直播的观众，以及所有在直播前和直播期间提问的人；你们的意见帮助我们把这些直播做到最好。如果您一路读到了这里——感谢您的阅读！

如果您还有更多问题，或者在 Home Assistant 中使用 Matter 时遇到问题，请加入我们的 [Discord 服务器](/home-assistant/join-chat/)！我们在那里有一个专门的 Matter 频道，我们的开发人员和许多经验丰富的社区成员可以为您提供帮助。
