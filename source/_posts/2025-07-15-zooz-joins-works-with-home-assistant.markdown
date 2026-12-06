---
layout: post
title: "Zooz joins Works with Home Assistant"
description: "With a big selection of Z-Wave devices, which support Long-Range in select regions, opening up a lot of new options for your smart home."
date: 2025-07-15 00:00:01
date_formatted: "July 15, 2025"
author: Miranda Bishop
comments: true
categories: Works-with-Home-Assistant
og_image: /images/blog/2025-07-zooz/art.jpg
---
<img src='/images/blog/2025-07-zooz/art.jpg' style='border: 0;box-shadow: none;' alt="Zooz joins Works with Home Assistant">

我们的 [Works with Home Assistant](https://works-with.home-assistant.io/) 计划再次扩展，这次我们很高兴地宣布 Zooz 加入了我们！我们测试了许多不同类型的新设备，确保它们能在 Home Assistant 中提供最佳体验。除了智能家居的经典必备产品外，它们还带来了一些非常出色的防水保护设备，帮助守护您的家园。

这些将是一段时间以来首批加入该计划的认证 [Z-Wave](/integrations/zwave_js/) 设备，也是 Home Assistant 社区和 Zooz 对这一智能家居协议所展望的激动人心未来的一部分。<!--more-->

## Zooz 深耕细作

Zooz 起初并不是制造商，而是智能设备的零售商。他们对客户支持如此专注，以至于很快意识到自己可以比市场上现有的制造商做得更好，于是转而打造自己的产品。他们专注于 Z-Wave，看重其互操作性和安全性，并为这些设备提供易于理解的安装指南。他们的网站上还有丰富的知识库，以及响应非常迅速的支持团队。

作为 Z-Wave 专家，他们是 Z-Wave Alliance 的成员（[Paulus 也是该组织的成员](/blog/2024/09/24/we-are-joining-the-z-wave-alliance-board/)，代表开源社区发声）。虽然 Zooz 总部位于美国，但他们的许多产品在全球范围内都有销售。

## 有 Zooz 才行

Zooz 真心融入了 Home Assistant 社区。他们的品牌与合作伙伴支持副总裁 Agnes 最近做客 Home Assistant 播客，与团队分享了他们的创业历程。她还参加了我们在布鲁克林举办的社区日（Community Day）活动，该活动由我们自己的产品负责人 [Madelena](https://github.com/madelena) 主持。看到制造商走出公司、与我们的社区成员建立联系，真是令人欣喜。

<lite-youtube videoid="dobq10nGoS0" videotitle="The evolution of Zooz with Agnes Lorenz | Home Assistant Podcast"></lite-youtube>

<div class="alert">
    <p>"十多年来，Zooz 一直为智能家居社区提供高质量的硬件，而我们最大的收获是：深思熟虑的集成对客户至关重要。我们认识到我们的设备是生态系统的一部分，这正是我们如此兴奋能与 Home Assistant 合作的原因——我们非常尊重这个致力于让产品无缝协同工作的平台。我尤其欣赏 Home Assistant 对 Z-Wave Long Range 的快速支持，以及借助 Home Assistant Green 等硬件，在全新系统上设置 Z-Wave 是多么简单。我们期待与 Home Assistant 社区建立联系，共同学习，并根据你们的反馈打造新设备。"</p>
<em style="text-align: right; display: block;">- Zooz 品牌与合作伙伴支持副总裁 Agnes Lorenz。</em>
</div>

## 设备

如果您还不知道，Works with Home Assistant 与其他认证计划的不同之处在于，产品会经过严格的内部测试，确保开箱即用、无缝运行。加入的任何公司还承诺提供长期支持和固件更新，同时在 Home Assistant 社区中发挥积极作用。Works with Home Assistant 由 [Open Home Foundation](https://www.openhomefoundation.org/) 运营，[Home Assistant Link](/cloud/)（前身为 Home Assistant Cloud）订阅者的支持为这项工作提供了资金。

Zooz 有大批设备获得了认证，这是我们为一次计划发布所认证过的设备数量最多的一次之一。感谢基金会团队和 Zooz，为我们的社区带来了如此丰富多样的新设备。

{% include integrations/device_list.html brand="zooz" %}

## 频率与固件

如果您位于北美，所有新设备都将标配 Z-Wave Long Range（ZWLR）。如果您位于其他地区，例如欧洲，Long Range 暂时还不会启用。原因是，尽管 Z-Wave Long Range 协议在北美已经推出一段时间，但由于认证耗时较长，直到 2025 年 4 月才在欧洲发布。Zooz 的北美 700 系列和欧洲 800 系列 Z-Wave 的好处在于，ZWLR 可以通过无线（OTA）固件更新启用，因此希望每个人都能很快参与到 Z-Wave Long Range 的变革中来。请密切关注即将公布的一个不算太神秘的 Home Assistant Z-Wave 硬件消息……

Z-Wave Long Range 开启了全新的可能性，让智能家居更加灵活。也许您有一个很大的后院，或者一个形状狭长、其他协议难以充分覆盖的住宅。又或者您的设备距离太远，其他协议无法企及。一个常见的例子是，当您车道尽头的邮箱被打开或关闭时，希望收到通知。

许多认证设备可以在户外使用，或者可以购买配件使其防水。说点个人经历：大约一年前，恶劣天气过后，我们的车库发生了漏水。其他协议无法覆盖到那么远，我们无法收到任何通知。我迫不及待地想要一种简单的方式，能在更远的距离上收到通知，避免那些令人头疼的清理工作。

在社交媒体或我们的论坛上读到智能家居设备及时发挥作用、化险为夷的故事总是令人欣慰，比如收到那条至关重要的通知，或者用 Zooz 的阀门执行器切断供水。

<lite-youtube videoid="7k8Vm-CVhmg" videotitle="Video of the valve actuator"></lite-youtube>

与我们支持的其他开放标准一样，Z-Wave 在本地运行，上面列出的所有设备都可以在本地工作，无需任何额外的云连接或应用程序。请记住，如果您还需要远程访问，以确保外出时不会错过任何关键通知，一个简单的设置方法是订阅 [Home Assistant Link](/cloud/)。这不仅可以帮助您远程监控您的智能家居，还能支持 Home Assistant 的开发。

## 常见问题

**问：如果我有一个未列在"Works with Home Assistant"下的设备，这是否意味着它不受支持？**

答：不！这只意味着它尚未经过我们团队的测试计划，或者不符合该计划的要求。它可能运行得非常好，只是会在稍后加入测试计划，或者它可能通过我们目前在该计划中不测试的其他连接类型工作。

**问：那么，Works with 计划的意义是什么？**

答：它突出展示了我们确认能与 Home Assistant 良好协作的设备，以及那些为持续支持这些设备做出长期承诺的品牌。认证协议规定，设备必须在 Home Assistant 中具备预期的功能，在无需云端的情况下本地运行，并且长期保持如此。

**问：这些设备是如何测试的？**

答：此列表中的所有设备均使用标准的 HA Green Hub 和我们的 Z-Wave 集成进行测试。如果您使用的是其他集线器集成也没有问题，但我们针对这些进行测试，因为它们是我们团队在生态系统内进行认证的最有效方式。

**问：你们会向该计划添加更多 Zooz 设备吗？**

答：当然会！我们非常高兴能与 Zooz 团队建立紧密的合作关系，共同推进即将发布的产品，或添加此处尚未列出的更多产品。
