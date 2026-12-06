---
layout: post
title: "Sensereo joins Works with Home Assistant"
description: "Sensereo joins Works with Home Assistant, bringing smoke and CO alarms that are locally controlled, cloud-free, and built to work when you need them most."
date: 2026-05-28 00:00:01
date_formatted: "May 28, 2026"
author: Miranda Bishop
comments: true
categories: Works-with-Home-Assistant
og_image: /images/blog/2026-05-sensereo/art.webp
---
<img src="/images/blog/2026-05-sensereo/art.webp" alt="Sensereo joins Works with Home Assistant" style="border: 0;box-shadow: none;">

本月我们迎来 <a href="https://sensereo.com/" target="_blank" rel="noopener">Sensereo</a> 加入 Works with Home Assistant 计划，仿佛已经*嗅到了空气中的变化* 🎉。作为环境传感领域的专家，Sensereo 将基于 Matter 的烟雾和一氧化碳（CO）报警器带入 Home Assistant 生态系统——这意味着有更多方式让您的家保持开放、安全和安心。<!--more-->

## 源于一个燃眉之问……

如果烟雾报警器响了，而您却不在现场听到，会发生什么？这是一个令人不安的问题，也正是这个问题促使 Roy Chen 于 2024 年创立了 Sensereo。怀着打造既可靠又坚韧的安全设备的信念，Sensereo 推出了基于 [Matter](/integrations/matter/) 的 <a href="https://sensereo.com/product/ms-1/" target="_blank" rel="noopener">MS-1 烟雾报警器</a> 和 <a href="https://sensereo.com/msc-1/" target="_blank" rel="noopener">MSC-1 烟雾与一氧化碳报警器</a>，正如他们所说："每个家庭都值得拥有一套在最关键时刻不会陷入沉默的系统。"

## 这才是真正的*感知*

为不熟悉的读者介绍一下：Matter 是一项开放标准，让来自不同品牌的智能家居设备能够协同工作，无论它们出自谁手——没有锁定，没有封闭的生态系统。这正是 <a href="https://www.openhomefoundation.org/" target="_blank" rel="noopener">Open Home Foundation</a> 致力于倡导的那种开放、可互操作的技术。Thread 也遵循同样的理念：它是一种节能的无线网状网络，可将设备直接相互连接，并能在出现中断时自动重新路由。而对于像 Sensereo 这样的电池供电报警器来说，Thread 的低功耗设计意味着这些全天候值守的设备更少需要更换电池。

说到安全，有一点很重要：即使您的 Thread 网络因任何原因中断，Sensereo 的烟雾和 CO 报警器仍会像"普通"报警器一样继续工作——无需智能家居。

这种安心感是 Sensereo 产品理念的核心。今年早些时候我们在 CES 2026 上与该团队进行了交流，可以告诉大家，这仅仅是开始。空气质量传感器等更多产品已在路上，所有这些都朝着同一个愿景迈进：为家庭打造一套环境智能系统，帮助用户理解并响应周围环境。

<div class="alert">
<p>"加入 Home Assistant 生态系统对我们来说是水到渠成的一步，因为它提供了一个开放、由用户驱动的平台，让这些能力真正汇聚在一起。我们不仅期待贡献现有的消防安全产品，也期待推出未来的传感设备，拓展人们与生活空间互动和管理的方式。"</p>
<em style="text-align: right; display: block;">- Roy Chen，Sensereo 创始人</em>
</div>

## 设备

我们大多数人都希望烟雾报警器"该响就响"，Sensereo 显然深有同感，因为他们把这句话印在了 MS-1 的包装上。而且正如我们乐于见到的那样，包装采用了可持续设计——在您打开包装之前，就已体现出公司对 Open Home Foundation 三大核心原则之一的承诺。

<p class='img'><img src="/images/blog/2026-05-sensereo/image2.webp" alt="Sensereo MSC-1 smoke and carbon monoxide detector with a digital display, mounted on a wall in a modern living room.">
Sensereo MSC-1 烟雾与一氧化碳探测器
</p>

MSC-1 更进一步，内置了一个精巧的数字显示屏，可实时显示一氧化碳浓度。由于 CO 无色无味，能够一目了然地准确查看浓度，让您在情况*演变成紧急事件之前*就发现上升并采取行动——而不是等到报警响起之后。

借助本地集成，这种主动式的感知还能延伸得更远——让您能够围绕家中的*人*来构建自动化，而不仅仅是围绕设备。例如，烟雾检测事件可以为听障家庭成员闪烁智能灯泡，或向照护者发送单独的警报。您的报警器尽职尽责——周围的设备也同样如此。正是这种体贴入微的设计让我们看到，Sensereo 的加入是出于所有正确的理由。

{% include integrations/device_list.html brand="sensereo" %}

与 Works with Home Assistant 计划的所有合作伙伴一样，Sensereo 承诺提供长期支持和固件更新，并与他们所帮助保护的社区保持紧密联系 💪。一如既往，MS-1 和 MSC-1 已经由我们的内部团队经过严格测试和认证，满足本地控制、隐私和长期可持续性等核心要求。该计划由 <a href="https://www.openhomefoundation.org/" target="_blank" rel="noopener">Open Home Foundation</a> 运营，其资金来自 [Home Assistant Link](/cloud/)（前身为 Home Assistant Cloud）订阅者的支持。随着像 Sensereo 这样的新伙伴不断加入并扩展该计划，我们能够为 Home Assistant 用户提供更多的选择、支持和安心保障。

## 安心呼吸

没有虚张声势——只有可靠的家庭安全设备，以及一个真正理解这个社区的团队。Sensereo 对构建开放、本地控制技术的承诺，正是 Works with Home Assistant 计划的基石，也是我们对他们的加入如此兴奋的原因。快来看看我们的 <a href="https://works-with.home-assistant.io/certified-products/" target="_blank" rel="noopener">认证设备列表</a>，了解更多设备吧！

## 常见问题

问：如果我有一个未列入"Works with Home Assistant"的设备，这是否意味着它不受支持？

答：不！这只是意味着它尚未经过我们团队的测试安排，或者不符合该计划的要求。它可能运行得非常好，只是会在之后被加入测试安排；也可能它使用的是我们目前在计划中尚未测试的其他连接类型。

问：那么，Works with 计划的意义是什么？

答：它突出展示了我们已知能与 Home Assistant 良好协作的设备，以及那些对持续支持这些设备做出长期承诺的品牌。认证协议规定，设备必须具备您在 Home Assistant 中所期望的功能，能够在无需云端的情况下本地运行，并且长期保持如此。

问：这些设备是如何测试的？

答：此列表中的所有设备均使用标准的 Home Assistant Green 主机进行测试，以 Home Assistant Connect ZBT-2 作为 Thread 边界路由器，并使用我们的[认证 Matter](/integrations/matter/) 集成。如果您使用的是其他主机／边界路由器配置／集成，也没有问题，但我们以这些设备为测试基准，因为这是我们团队在生态系统内进行认证的最有效方式。

问：你们会向该计划添加更多 Sensereo 设备吗？

答：为什么不呢！我们非常高兴能与 Sensereo 团队建立紧密的合作关系，共同推进即将发布的产品，或添加此处尚未列出的更多产品。
