---
layout: post
title: "Eve 加入 Works with Home Assistant 认证计划"
description: "他们已有多款 Matter-over-Thread 设备通过认证，其中包括一款很棒的室外天气传感器和智能供暖设备。"
date: 2025-04-29 00:00:01
date_formatted: "April 29, 2025"
author: Miranda Bishop
comments: true
categories: Works-with-Home-Assistant
og_image: /images/blog/2025-04-eve/art.jpg
---
<img src='/home-assistant/images/blog/2025-04-eve/art.jpg' style='border: 0;box-shadow: none;' alt="Eve and Home Assistant collaboration banner">

我们非常高兴地宣布，[Eve](https://www.evehome.com/en) 已加入 [Works with Home Assistant](https://works-with.home-assistant.io/) 计划！Eve 站在 Matter 标准的前沿，拥有一些出色的 Matter 设备，专注于家庭本地控制和隐私保护。他们为该计划带来了多种设备，其中还包括几款"首次"产品！

## 开放家居新时代的黎明

Eve 总部位于德国，是 ABB 旗下公司，以制造高品质智能家居设备而闻名。他们是 Matter 的早期倡导者，因为 Matter 与其本地化和隐私控制的理念高度契合。用他们自己的话说：*"没有 Eve 云端，无需注册，也没有追踪，因此您的数据不会被泄露。Eve 设备与智能手机或集线器之间具备本地智能和直接通信，完全不依赖云端。"*<!--more-->

Eve 已有多款设备获得 Works with Home Assistant 认证，所有这些设备都通过 Matter 直接连接到 Home Assistant。如果您还不了解，Matter 是一个开放的智能家居标准，允许设备直接连接到 Home Assistant 实现本地控制，将您的智能家居数据保留在家中。顺便一提，Home Assistant 现已获得 [Matter 认证](/home-assistant/blog/2025/03/10/matter-certification/)！

<p class="img"><img src='/home-assistant/images/blog/2025-04-eve/eve-weather.jpg' alt="Eve Weather"/>专为户外天气感应、Matter 和一块很酷的分段式 LCD 显示屏而打造——我必须入手</p>

Matter 可以通过以太网和 Wi-Fi 网络连接设备，但也可以使用 [Thread](/home-assistant/integrations/thread/)，而今天获得认证的每一款 Eve 设备都使用了 Thread。Thread 设备可以使用 [Connect ZBT-1](/home-assistant/connectzbt1) 等设备直接连接到 Home Assistant，也可以通过您可能已经拥有的其他[智能家居生态系统](/home-assistant/connectivity/thread/#google)的现有集线器（Thread 边界路由器）连接到 Home Assistant。Thread 的设计以高效为核心，非常适合低功耗或电池供电的设备。此外，即使您的智能家居膨胀到一百台设备（或更多 😅），也不会让您的 Wi-Fi 路由器不堪重负，因为 Thread 是独立运行的。

Eve 不仅仅是 Matter 的拥护者，他们还在积极塑造这一标准。他们的团队深度参与 Matter 和连接标准联盟（CSA）的开发工作，我们也很高兴在最近于芝加哥举行的 CSA 会议上与他们进行了交流。他们的投入如此之深，以至于 Eve 将其技术授权给其他制造商，帮助他们拥抱 Matter。事实上，同为 Works with Home Assistant 合作伙伴的 [Motionblinds](/home-assistant/blog/2025/03/27/motionblinds-joins-wwha/) 就使用了 Eve 的技术，并在其认证电机上自豪地展示"Powered by Eve"字样。

<div class="alert">
    <p>"Eve 和 Home Assistant 是本地优先、以隐私为核心的智能家居的完美组合。Eve 设备具备 Matter、Thread 且完全不连接云端，再结合 Home Assistant 强大的本地自动化能力，现在每个人都能以智能家居本该有的方式享受它：由您掌控。" <em style="text-align: right; display: block;">——Eve Systems 首席执行官 Jerome Gackel</em>
</div>

## 认证设备

您可能不知道，Works with Home Assistant 与其他认证计划不同，产品会在内部经过严格测试，以确保它们开箱即用、与 Home Assistant 无缝协作。加入该计划的公司还承诺提供长期支持和固件更新，同时在 Home Assistant 社区中发挥积极作用。Works with Home Assistant 由 [Open Home Foundation](https://www.openhomefoundation.org/) 运营，[Home Assistant Link](/home-assistant/cloud/)（前身为 Home Assistant Cloud）订阅者的支持为这项工作提供了资金。

Eve 已认证以下支持 Matter-over-Thread 的设备：

{% include integrations/device_list.html brand="eve" %}

## 您所需的一切，Eve 全都有

Eve 加入 Works with Home Assistant 计划令人欣喜，因为多年来我们一直是他们专注于隐私和本地控制的拥趸。他们今天认证的设备清单非常全面，我敢说，仅凭他们的设备就能打造一个相当完善的智能家居。其中甚至有几款是该计划的"首次"产品，包括他们的智能暖气阀、户外天气传感器、户外插座和防水运动传感器。Eve 正在持续将其完整的智能家居产品线过渡到 Matter，因此如果您发现某款设备尚不兼容 Matter——请持续关注。

### 关于 Works with Home Assistant 的常见问题

- ***如果我有一款未列在"Works with Home Assistant"下的设备，这是否意味着它不受支持？*** 不！这只意味着它尚未经过我们团队的测试，可能是因为该品牌尚未提交测试，也可能是因为该设备不符合计划的要求（例如，它不是终端设备，或需要云端连接）。它的体验可能与认证设备有所不同，但如果您已经使用该设备一段时间且没有问题，一切都不会改变。我们的社区非常擅长在集成页面上列出他们确认可用的设备，因此如果您不确定，这总是值得再次确认的。我们以后可能会对其进行测试，但提交什么进行测试由品牌决定，所以请告诉他们您想要什么。

- ***那么，Works with 计划的意义是什么？*** 它突出展示了我们已知与 Home Assistant 配合良好的设备，以及那些对持续支持这些设备做出长期承诺的品牌。认证协议规定，设备必须在 Home Assistant 中具备完整功能，无需云端连接即可本地运行，并将长期保持这种状态。如果您已经拥有其中一款设备，恭喜您！您可以放心，制造商已长期致力于提供 Home Assistant 支持。

- ***这些设备是如何测试的？*** 此列表中的所有设备均使用标准的 Home Assistant Green 进行测试，以 Connect ZBT-1 作为 Thread 边界路由器的无线电，并使用我们的[认证 Matter 集成](/home-assistant/integrations/matter/)。如果您有其他适合您的硬件配置，那也很好。上述硬件只是我们团队用来确保测试一致性的配置。

- ***你们会向该计划添加更多 Eve 设备吗？*** 我们始终乐于添加更多设备。我们很高兴能与 Eve 团队紧密合作，并期待继续为该计划带来酷炫的新设备。如果您希望看到某些产品获得认证，请随时告诉我们！
