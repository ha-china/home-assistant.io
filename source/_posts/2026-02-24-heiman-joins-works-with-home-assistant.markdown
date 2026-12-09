---
layout: post
title: "Heiman 加入 Works with Home Assistant"
description: "Heiman 为 Works with Home Assistant 带来价格实惠、支持本地控制的安全设备，其中包括首批 Matter 一氧化碳报警器。"
date: 2026-02-24 00:00:01
date_formatted: "February 24, 2026"
author: Miranda Bishop
comments: true
categories: Works-with-Home-Assistant
og_image: /images/blog/2026-02-heiman/art.webp
---
<img src="/home-assistant/images/blog/2026-02-heiman/art.webp" style="border: 0;box-shadow: none;" alt="Heiman joins Works with Home Assistant">

在精彩纷呈的 2025 年，我们迎来了 [12 家新的 Works with Home Assistant 合作伙伴](/home-assistant/blog/2025/12/09/wwha-2025-recap/)加入该计划，现在是时候向今年加入我们的第一位合作伙伴说一声"Hei"了：<a href="https://www.heimantech.com" target="_blank" rel="noopener">Heiman</a>。

Heiman 成立于 2005 年，专注于智能家居安防设备，为该计划带来了一系列令人印象深刻的以安全为核心的传感器和警报器：包括首批获得认证的 Matter 一氧化碳报警器，以及面向国际市场设计的烟雾报警器。<!--more-->

## 本地控制，安全无忧

如果你还不了解 Works with Home Assistant 计划，它的设计宗旨是帮助你识别那些与 Home Assistant 完美协作、*并且*支持 <a href="https://www.openhomefoundation.org/" target="_blank" rel="noopener">Open Home Foundation 关于隐私、选择和可持续性原则</a> 的设备。

这些价值观都围绕本地控制展开，而这对于家庭安全来说至关重要。你的烟雾和一氧化碳报警器必须在你最需要的时候正常工作，无论你的互联网连接或云服务状态如何（当然，如果你想在外出时查看设备状态，[Home Assistant Link](/home-assistant/cloud/)（前身为 Home Assistant Cloud）可提供安全的远程访问，而且你的订阅还能为包括本计划在内的诸多项目提供资金支持！）。

我们的内部团队对 Heiman 的设备进行了全面测试，以确保它们满足这一关键要求，我们很高兴地报告：它们做到了！而且 Heiman 更进一步，采用了 [Matter 开放连接标准](/home-assistant/integrations/matter/)……

## 为什么这很重要

Matter 的推出旨在成为一种以互操作性为核心的统一连接方式。Matter 设备不会被锁定在单一公司的生态系统中，而是可以在 Home Assistant 以及 Google Home 等其他平台上协同工作。

Heiman 的 Matter 设备通过 [Thread](/home-assistant/integrations/thread/) 工作，这带来了更多好处。Thread 是一种低功耗无线网状网络协议，能在你的整个家中建立有韧性的连接，非常适合需要可靠通信同时保持节能的电池供电传感器。这对于像 Heiman 这类需要节能又必须保持可靠通信的电池供电传感器来说再理想不过了。

那么，为什么这些对安全设备尤为重要呢？首先，要知道这些智能设备在必要时仍可作为"传统"设备使用，因此即使你决定重建 Thread 网络或进行一些调整，也始终有安全保障。如果你的传感器在本地集成，就意味着你可以自动化一些基本检查，例如每月测试一次报警器的提醒，或硬件故障的通知。如果你想更进一步，你的烟雾报警器可以触发应急照明，你的一氧化碳探测器可以关闭燃气壁炉，你的漏水传感器可以关闭水阀——所有这些都无需将你的私人数据发送到第三方服务器。而这正是 Heiman 致力于提供的完整、可互操作的生态系统。

<div class="alert">
<p>"我们的核心目标始终是让每个家庭都能享受安全、智能的生活体验。Home Assistant 作为全球领先的开源智能家居平台，拥有开放包容的生态理念，以及对多品牌、多协议设备的强大兼容性，这与我们产品研发的方向高度契合。我们深知，只有融入开放的生态系统，才能打破设备壁垒，为用户提供真正无缝的全屋智能解决方案。"</p>
<em style="text-align: right; display: block;">- Heiman 软件工程经理 Leo Xie</em>
</div>

## 与社区携手合作

Heiman 正在用行动证明他们对这些愿景的坚持。除了获得认证之外，他们还计划在 Home Assistant 社区中发挥积极作用：参与讨论、倾听真实反馈，并根据用户的实际需求持续优化产品。他们还分享自己在智能家居安防领域的技术专长，与开发者合作探索惠及所有人的创新安全场景。

## 设备

Heiman 对开放和社区的承诺也体现在我们认证的设备上，这些设备同时符合美国、欧洲、亚洲及其他地区的严格安全法规。在 Heiman 加入之前，该计划中只有一款 Zigbee 烟雾报警器。现在有了适用于多个地区的 Matter 选项，以及首批获得认证的一氧化碳报警器：更多选择，更广覆盖。

哪些设备已获得认证？

{% include integrations/device_list.html brand="heiman" %}

同样值得一提的是：Heiman 的全球布局使他们能够以亲民的价格提供优质设备。安全传感器和报警器不应成为奢侈品，而 Heiman 的做法意味着它们完全可以不必如此。

## 不用再猜了！

亲民的价格只是 Heiman 为用户扩展选择的方式之一。我们发现，他们同样践行着 Works with Home Assistant 计划背后的其他核心原则：本地控制保护隐私，开放标准确保可持续性。这也正是我们认证流程的全部意义所在：让你更容易识别真正践行这些价值观的制造商，免去打造开放之家过程中的猜测。有关所有 Works with Home Assistant 合作伙伴的完整详情，请查看我们的 <a href="https://works-with.home-assistant.io/certified-products/" target="_blank" rel="noopener">认证设备列表</a>。

欢迎加入该计划，Heiman！我们期待看到社区用这些设备创造出什么！

## 常见问题

**如果我有一个未列入 Works with Home Assistant 的设备，这是否意味着它不受支持？**

不是！这只意味着它尚未经过我们团队的测试安排，或者不符合该计划的要求。它可能运行得非常好，只是未来才会被加入测试安排。

**那么，Works with 计划的意义是什么？**

它突出展示了我们已知与 Home Assistant 协作良好的设备，以及那些对持续支持这些设备做出长期承诺的品牌。认证协议明确规定，品牌必须继续为计划中的设备提供支持。

**这些设备是如何测试的？**

此列表中的所有设备均使用标准的 Home Assistant Green 集线器进行测试，以 Home Assistant Connect ZBT-2 作为 Thread 边界路由器，并使用我们的 <a href="https://works-with.home-assistant.io/" target="_blank" rel="noopener">认证 Matter 集成</a>。

**你们会向该计划添加更多 Heiman 设备吗？**

为什么不呢！我们非常乐见与 Heiman 团队建立紧密的合作关系，共同推进即将发布的产品，或添加此处尚未列出的更多产品。我们也正在与他们洽谈一些令人兴奋的未来计划。
