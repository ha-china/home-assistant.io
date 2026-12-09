---
layout: post
title: "Heatit 加入 Works with Home Assistant"
description: "探索其 Z-Wave 供暖与安全解决方案，让您的家保持温暖，并实现本地控制。"
date: 2026-03-24 00:00:01
date_formatted: "March 24, 2026"
author: Miranda Bishop
comments: true
categories: Works-with-Home-Assistant
og_image: /images/blog/2026-03-heatit/art.webp
---
<img src="/home-assistant/images/blog/2026-03-heatit/art.webp" style="border: 0;box-shadow: none;" alt="Heatit joins Works with Home Assistant">

我们非常高兴（嗯哼）以"Works with Home Assistant"的热烈欢迎迎接 <a href="https://heatit.com/" target="_blank" rel="noopener">Heatit</a>！顾名思义，Heatit 的一切都是为了让您和您的家保持温暖。他们专注于智能气候和供暖控制，这或许与他们位于挪威有关——那里的冬季气温可能低至 -20°C 以下，能源管理是人们选择 [Home Assistant](/home-assistant/) 的重要原因之一。<!--more-->

## 家是温暖所在

Heatit 前身为 Thermofloor，30 多年来一直致力于打造能够应对恶劣环境的恒温器和控制器，在斯堪的纳维亚和北欧树立了坚实的声誉，因此对于气候较温和的地区来说，它们当然也足够坚固耐用。但他们并不止步于供暖：产品线还延伸到家庭安全领域，其中 Heatit Z-Smoke 2 是我们认证的首款 Z-Wave 烟雾探测器。

事实上，Heatit 所有通过认证的设备都通过 Z-Wave 连接，这正是它们能与 Home Assistant 完美集成的原因。至关重要的是，无论网络状态如何，Z-Smoke 2 始终都能正常工作。智能功能在您需要时随时可用，但基本功能从不依赖它们。

## Z-Wave，以及更多

如果您之前没听说过 Z-Wave，这里简单介绍一下：它是专为智能家居打造的低功耗无线协议。与 WiFi 不同，它运行在专用频段上，干扰更少，通信更可靠。它还是一种网状网络，由市电供电的设备相互传递信号，从而增强连接。电池供电的设备也能从中受益，因为网状网络有助于延长其电池续航。

对于供暖和安全设备来说，这些优势非常重要。长电池续航意味着恒温器或烟雾探测器无需频繁维护也能持续工作。可靠的覆盖范围意味着即使隔着厚墙或在大房子里，您的设备也能保持连接。而且由于一切都在本地运行，您的供暖系统响应迅速：无需经过第三方服务器，没有不必要的延迟。

## 与社区建立联系

Heatit 也非常重视产品之外的影响力，可持续发展和减少环境影响是其公司理念的核心，这与 <a href="https://www.openhomefoundation.org/" target="_blank" rel="noopener">Open Home Foundation 的原则</a>——隐私、选择和可持续发展——不谋而合。此外，对 Heatit 来说，加入该计划最令人兴奋的一点是有机会与我们社区中充满热情、知识渊博的成员（没错，就是您！）建立联系。

<div class="alert">
<p>"我们很高兴加入 Home Assistant 计划，因为这里有强大的社区，并且大家共同关注开放、本地优先的智能家居解决方案。这次合作让我们能够与爱好者和专业人士更紧密地合作，交付灵活、可靠、经久耐用的产品。"</p>
<em style="text-align: right; display: block;">- Heatit 首席执行官 Pål Aksel Forberg</em>
</div>

## 设备

Works with Home Assistant 不仅仅是一个徽章：每款通过认证的产品都经过我们内部团队的严格测试，确保其开箱即用即可与 Home Assistant 无缝协作。加入该计划的品牌还承诺提供长期支持和固件更新，并成为我们社区中积极正面的一员。以下是通过认证的 Heatit 产品：

{% include integrations/device_list.html brand="heatit" %}

这些设备专业打造、经久耐用，涵盖了智能供暖系统的两个方面：恒温器负责实际的温度控制，而墙壁控制器则为您提供一种无需掏出手机即可管理一切的物理方式。

## 如何开始使用

值得注意的是，在许多地区，嵌入式设备需要由合格的电工进行安装，因此如果您对电气操作没有把握，建议查看 Heatit 的网站获取指导并寻找当地的安装人员。独立设备的设置则更为简单，并且支持 SmartStart，只需扫描二维码即可将其添加到您的 Z-Wave 网络中。

要在 Home Assistant 中使用 Z-Wave，您需要一个 [Z-Wave 适配器](/home-assistant/docs/z-wave/controllers/)和 [Z-Wave 集成](/home-assistant/integrations/zwave_js/)。这将帮助一切在本地运行，保护您的数据隐私并让您的智能家居保持响应。当然，如果您想在回家前调高暖气，或在外出时查看家中情况，[Home Assistant Link](/home-assistant/cloud/)（前身为 Home Assistant Cloud）可为您提供安全的远程访问，而且订阅还能帮助资助 Open Home Foundation 的工作，包括 Works with Home Assistant 计划！

## 温暖收尾

我们希望这只是 Heatit 参与该计划的开端，我们期待看到未来的发展，无论是这些设备还是接下来的新产品。与此同时，这里已有足够多的内容供您入门使用。是时候调高暖气了。

## 常见问题

**如果我有一款未列入 Works with Home Assistant 的设备，这是否意味着它不受支持？**

不是！这只是意味着它尚未与我们的团队进行测试排期，或者不符合该计划的要求。它可能运行良好，只是未来才会加入测试排期，也可能通过我们目前在该计划中未测试的其他连接类型工作。

**那么，Works with 计划的意义是什么？**

它突出展示了我们已知能与 Home Assistant 良好协作的设备，以及承诺长期为这些设备提供支持的品牌。认证协议规定，设备必须在 Home Assistant 中具备完整功能，无需云端即可在本地运行，并且长期保持如此。

**这些设备是如何测试的？**

此列表中的所有设备均使用标准的 <a href="https://www.home-assistant.io/green/" target="_blank" rel="noopener">Home Assistant Green</a> 进行测试，以 Home Assistant Connect ZWA-2 作为 Z-Wave 适配器，并使用我们的 [Z-Wave 集成](/home-assistant/integrations/zwave_js/)。如果您使用其他集线器或配置，也没有问题，但我们针对这些设备进行测试，因为它们是我们团队在生态系统内进行认证的最有效方式。

**你们会向该计划添加更多 Heatit 设备吗？**

为什么不呢！我们非常高兴能与 Heatit 团队建立紧密的合作关系，共同推进即将发布的产品，或添加此处尚未列出的其他产品。他们还一直在努力将其 WiFi 产品进一步集成到 Home Assistant 中，我们期待看到他们的进展。
