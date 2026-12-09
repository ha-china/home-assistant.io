---
layout: post
title: "ubisys 加入 Works with Home Assistant"
description: "探索来自 ubisys 的认证 Zigbee 硬件，ubisys 是我们最新的 Works with Home Assistant 合作伙伴。为开关、能源和供暖提供可持续的改造解决方案。"
date: 2026-04-23 00:00:01
date_formatted: "April 23, 2026"
author: Miranda Bishop
comments: true
categories: Works-with-Home-Assistant
og_image: /images/blog/2026-04-ubisys/art.webp
---
<img src="/home-assistant/images/blog/2026-04-ubisys/art.webp" alt="ubisys joins Works with Home Assistant" style="border: 0;box-shadow: none;">

我们非常高兴地欢迎 <a href="https://www.ubisys.de/en/main-page/" target="_blank" rel="noopener">ubisys</a> 加入 Works with Home Assistant！这家德国公司二十多年来一直专注于智能家居自动化，提供一系列 Zigbee 设备，帮助您对住宅进行改造升级。如果"改造"让您联想到牛油果绿浴室 🥑 和浮雕天花板，别担心——它只是指升级您现有的设施，而不是全部拆除重来。这对您的家和地球 🌍 都更好。<!--more-->

## 今天在此，明天仍在

ubisys 于 2005 年在杜塞尔多夫成立，他们打造的设备经久耐用。他们为硬件提供五年保修和长期软件更新，这意味着您今天购买的设备不会在几年后就被淘汰——事实上，他们仍在为 2010 年设计的硬件推送功能更新！这种持久性与 <a href="https://www.openhomefoundation.org/" target="_blank" rel="noopener">Open Home Foundation 的可持续发展原则</a> 高度契合，也正是他们非常适合（改造）加入该计划的原因之一！Zigbee 则是另一个原因……

## 彻头彻尾的 Zigbee

如果您对 Zigbee 这个词感到困惑，请允许我解释：它是一种无线标准，让智能家居设备之间可以相互通信，无论它们由谁制造。与 WiFi 不同，它是一种网状网络，这意味着 Zigbee 设备之间可以相互"对话"，也可以与中央集线器（比如您的 Home Assistant 系统）通信，从而增强整个家庭的连接。它完全在本地运行，不依赖云端，并针对长电池续航进行了优化。

对于那些只需在后台默默完成工作的改造设备来说，这些特性至关重要，这也解释了为什么 ubisys 将 Zigbee 称为他们所打造一切产品的骨干。他们不仅使用这一标准，还参与塑造它：ubisys 是 <a href="https://csa-iot.org/" target="_blank" rel="noopener">Connectivity Standards Alliance</a>（负责维护和发展 Zigbee 的组织）的活跃成员，在最高级别的工作组和委员会中任职——帮助改进标准，造福整个社区。这种对开放标准的承诺贯穿于 ubisys 的一切工作中：

<div class="alert">
<p>"我们坚信，智能家居的未来在于开放性和强大的互操作性。这次合作证明了我们共同的愿景，也是深化我们与 Home Assistant 集成的重要一步——助力赋能智能家居领域最具活力、最紧密团结的社区。这个社区才是真正的创新引擎。通过获得这项认证，我们确保我们的设备比以往任何时候都更无缝地集成到 Home Assistant 强大的生态系统中，提供这个社区所期待并应得的可靠性和性能。我们期待着支持他们将构建的精彩定制方案。"</p>
<em style="text-align: right; display: block;">- Dr.-Ing Arasch Honarbacht，创始人兼工程负责人</em>
</div>

## 设备

Works with Home Assistant 计划中的每款设备在获得认证之前，都会经过我们内部团队的全面测试，所以当您看到徽章时，就知道它确实可用。不仅如此：每位合作伙伴还必须承诺提供长期支持和固件更新，并积极参与我们的社区——基于上述原因，我们相信 ubisys 都能做到！👆

这些是首批获得 Works with Home Assistant 认证、可安装在您现有墙面装置之后的 Zigbee 设备。它们共同涵盖开关和场景控制、能耗监测以及供暖功能：

{% include integrations/device_list.html brand="ubisys" %}

需要注意的是，执行器和控制单元涉及市电，因此_必须_由合格的电工安装：请查看 <a href="https://www.ubisys.de/en/support/manuals-catalogs/" target="_blank" rel="noopener">ubisys 网站</a> 获取指导。H1 则更简单，它只需夹在您现有的散热器阀门上，并使用 AA 电池供电。

## 准备好改造了吗？

要在 Home Assistant 中使用这些设备，您需要一个 [Zigbee 适配器](/home-assistant/connect/zbt-2)（一种让所有设备相互通信的 USB 加密狗），并启用 Home Assistant 内置的 [Zigbee Home Automation (ZHA)](/home-assistant/integrations/zha/) 集成，其余的事情就交给它处理。ZHA 由 Open Home Foundation 支持，有全职开发人员专门负责开发，并帮助认证新的 Works with Home Assistant Zigbee 设备。

如果您想支持这项工作，<a href="https://www.nabucasa.com/" target="_blank" rel="noopener">Home Assistant Link 订阅</a>（前身为 Home Assistant Cloud）可以帮助资助 ZHA 以及 Open Home Foundation 更广泛的使命——同时还能让您安全地远程访问您的智能家居。

我们希望 ubisys 加入该计划意味着更多 Home Assistant 用户可以升级他们的智能家居，而无需从头开始——随着我们的 <a href="https://works-with.home-assistant.io/certified-products/" target="_blank" rel="noopener">认证设备列表</a> 不断增长，按照您想要的方式构建智能家居的选择从未如此丰富。我们期待看到您的成果！👀

## 常见问题

**如果我有一款设备未列入 Works with Home Assistant，这是否意味着它不受支持？**

不是！这只意味着它尚未经过我们团队的测试流程，或者不符合该计划的要求。它可能运行得非常好，只是稍后才会加入测试流程，或者它可能通过我们目前未在该计划中测试的其他连接类型工作。

**那么，Works with 计划的意义是什么？**

它突出展示了我们已知与 Home Assistant 配合良好的设备，以及那些对持续支持这些设备做出长期承诺的品牌。认证协议规定，设备必须具备您在 Home Assistant 中所期望的功能，在无需云端的情况下本地运行，并且将长期保持这种状态。

**这些设备是如何测试的？**

此列表中的所有设备均使用标准的 [Home Assistant Green](/home-assistant/green/) 作为集线器，搭配 [Home Assistant Connect ZBT-2](/home-assistant/connect/zbt-2/)，并通过我们的 [Zigbee 集成](/home-assistant/integrations/zha/) ZHA 进行测试。如果您使用其他集线器/适配器设置/集成也没有问题，但我们针对这些进行测试，因为它们是我们团队在生态系统内进行认证的最有效方式。

**你们会向该计划添加更多 ubisys 设备吗？**

为什么不呢！我们非常高兴能与 ubisys 团队建立紧密的合作关系，共同推进即将发布的产品，或添加此处尚未列出的其他产品。

**我在哪里可以查看其他已认证的设备？**

您可以在我们的 <a href="https://works-with.home-assistant.io/certified-products/" target="_blank" rel="noopener">认证设备列表</a> 中找到所有 Works with Home Assistant 设备。所有收录的产品都经过我们团队的严格测试，由致力于长期支持的合作伙伴打造，并以隐私和本地控制为核心。我们还在列表中标注了它们的销售区域以及任何已知的限制，以便您在购买前做出充分知情的决定。
