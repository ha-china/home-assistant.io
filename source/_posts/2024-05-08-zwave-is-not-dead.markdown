---
layout: post
title: "Z-Wave 并未消亡"
description: "Z-Wave 依然蓬勃发展，这在一定程度上要归功于一个正在构建新开源资源的强大社区。"
date: 2024-05-08 00:00:01
date_formatted: "May 8, 2024"
author: Paulus Schoutsen
comments: true
categories: Z-Wave
og_image: /images/blog/2024-05-zwave-is-not-dead/art.jpg
---
<p class="img"><img src='/home-assistant/images/blog/2024-05-zwave-is-not-dead/art.jpg'/><i>Art by Clelia Rella</i></p>

**TL;DR：Z-Wave 依然充满活力，这在一定程度上要归功于一个正在构建新的开源资源的强大社区。为了在未来蓬勃发展，它必须采取进一步措施开放其技术。**

上周，Dominic、Uwe 和我（Paulus）参加了在德克萨斯州奥斯汀举行的 Z-Wave Alliance 成员会议。这是我们[成为成员](/home-assistant/blog/2024/02/15/nabu-casa-joins-z-wave-alliance/)以来的第一次会议，我们带着一个使命而来：向 Alliance 成员介绍开源社区为 Z-Wave 所做的工作，并寻找新的合作途径。

我们三人一同出席，各自代表 Open Home Foundation 中 Z-Wave 的不同方面：Dominic 是 Z-Wave JS 的创始人和维护者，该驱动为 Home Assistant 中的 Z-Wave 集成提供支持。Uwe 负责我们正在开发的 Home Assistant Z-Wave 加密狗的开发，而我此行是为了促成与其他 Z-Wave 成员的合作。非常感谢 [Home Assistant Link 订阅者](https://www.nabucasa.com/)（前身为 Home Assistant Cloud）——多亏了你们，我们才能在 Nabu Casa 全职从事这项工作。

### 关于 Z-Wave 的一点背景

要在 Home Assistant 中使用 Z-Wave，用户需要购买经过 Z-Wave 认证的 USB 加密狗，并将其与经过 Z-Wave 认证的设备配合使用。Home Assistant 随后通过 Dominic 开发的 Z-Wave JS 连接到加密狗，一切就绪。Z-Wave JS 完全是在 Z-Wave Alliance 之外开发的，基于已发布的 Z-Wave 规范版本。

Z-Wave 并非一直如此开放——Z-Wave 曾由一家公司独有，该公司后来被 Silicon Labs 收购。SiLabs 决定是时候做出改变了，将 Z-Wave Alliance 转变为一个由成员控制的标准开发组织（SDO），并将 Z-Wave 变成一个开放的标准。

就目前而言，Z-Wave 仍有部分内容尚未开放，包括运行在 Z-Wave 加密狗上的固件。我可能已经提过_好几次了_，包括在我的主题演讲中，我们应该更加开放。让每个人都能帮助修复错误、提高代码质量和改进诊断，这是一件好事。

<!--more-->

## 开场主题演讲

我们加入 Z-Wave Alliance 时谈成的条件之一，就是允许我们进行一场开场主题演讲，介绍我们一直在做的工作。在过去的 8 年里，Home Assistant 一直在独立地做自己的 Z-Wave 事情。我们通过[合作伙伴计划](https://partner.home-assistant.io/)与 Z-Wave 设备制造商保持联系，但从未与 Alliance 建立正式关系。我们决定是时候改变这一点了。

我们于上个月发布了 [Open Home Foundation](https://www.openhomefoundation.org/blog/announcing-the-open-home-foundation/)，这是一个为智能家居——以及生活在其中的每个人——争取隐私、选择权和可持续性的非营利组织。像 Z-Wave 这样的开放智能家居标准是其中的重要基石。使用 Z-Wave，你的数据留在家里，因为通信完全在本地进行。这是一个旨在为消费者提供选择权的标准，由于不依赖云端，即使制造商停止支持——或者坦率地说不再关心——设备也能长期继续工作。

如果你关注科技新闻，现在可能会想：那 Matter 呢？对于 OHF，我们相信选择权，包括在标准层面。每个标准都建立在不同的技术之上，各有优缺点。Z-Wave 的优势在于它无需 Wi-Fi 即可工作，而且其 sub-GHz 频段不那么拥挤，信号可以传播得更远。

<p class="img"><img src='/home-assistant/images/blog/2024-05-zwave-is-not-dead/paulus-z-wave.jpeg'/>Paulus Schoutsen 在演讲</p>

在我对 Alliance 的主题演讲中，我介绍了我们在 Home Assistant、Z-Wave JS 和 Open Home Foundation 方面所做的工作。根据[我们的自愿加入分析数据](https://analytics.home-assistant.io)，9.7% 的用户使用 Z-Wave。这也意味着 90.3% 的安装实例距离能够使用 Z-Wave 只差一个 Z-Wave 加密狗。Z-Wave JS 有自愿加入的统计数据，显示平均每个网络有 17 台 Z-Wave 设备。**来算笔账：**

<p align="center"><b>
100 万活跃的 Home Assistant 安装实例<br>
x<br>
9.7% 使用 Z-Wave<br>
x<br>
17 台 Z-Wave 设备<br>
=<br>
170 万台正在使用的 Z-Wave 设备</b></p>

说到智能家居标准，所有大型智能家居平台都全力押注 Matter，跳过或遗忘了 Z-Wave——除了 Home Assistant。我们一直将 Z-Wave 列入我们的集成列表中，并且是该标准的积极推广者。

这就是我向 Alliance 介绍我们对 Z-Wave 的目标的地方：我们希望 Z-Wave 成为一个成功的面向消费者的品牌。Z-Wave 在美国生产安防产品（如 Ring）的公司中非常受欢迎。然而，消费者并不知道自己在使用 Z-Wave，因为它只是一个实现细节。这阻碍了 Z-Wave 成为一个丰富的生态系统。

对我们来说，成功意味着有许多制造商生产 Z-Wave 设备，并且用户在每个产品类别中都有丰富的选择。

<p class="img"><img src='/home-assistant/images/blog/2024-05-zwave-is-not-dead/keynote.png'/></p>

Z-Wave JS 是一个基于已发布的 Z-Wave 规范从零开始构建的独立驱动程序。Dominic 在这方面付出了大量努力，他的工作凝聚了一个热衷于开发最佳开放 Z-Wave 驱动程序的社区。我们的社区有许多高级用户，他们测试 Z-Wave JS，确保其可扩展，并能兼容新旧设备。

我们正在努力让 Z-Wave JS 获得认证，以促使公司考虑采用它。这方面有好消息——已经有一家公司放弃了他们使用了 20 年的 Z-Wave 协议栈，转而采用 Z-Wave JS。让我们争取让更多公司加入！

我们为 Z-Wave 的成功所做的努力不止于开发开源的 Z-Wave 驱动程序和智能家居平台。我们还创建了 Z-Wave JS Firmware Update 服务，为 Z-Wave 设备提供更新。目前我们正与 8 家不同的制造商合作，为 187 台设备提供固件。在主题演讲中，我告诉听众，我们希望帮助更多制造商向其用户提供更新。

<p class="img"><img src='/home-assistant/images/blog/2024-05-zwave-is-not-dead/firmware.png'/>向 Z-Wave JS Firmware Update 服务贡献固件的公司。</p>

最后，我在演讲结束时敦促 Alliance 更加开放：我们都希望 Z-Wave 成功。如果它更加开放，用户就更容易采用。这将带来更多的工具、更多的应用、更多的方方面面。反过来，这将带来一个更大的 Z-Wave 生态系统，让我们所有人都能在其中蓬勃发展。有些人是为了销售，而在我们的案例中，是为了推动重视隐私、选择权和可持续性的产品。

我们加入这个 Alliance 都是为了让我们的设备协同工作。让我们不要在谁能最好地控制 Z-Wave 灯泡上竞争。

开源万岁！

## 测试我们的 Z-Wave 加密狗原型

我们团队在 Z-Wave Summit 的首站之一是参加 [DrZWave](https://drzwave.blog/) 在科罗拉多河畔进行的距离测试。这是检验我们的 Z-Wave 加密狗原型性能的绝佳机会。当其他人两侧都使用巨大的天线来测试尽可能远的距离时，我们特意选择了[天线极小的终端设备](https://www.silabs.com/development-tools/wireless/efr32xg28-explorer-kit?tab=overview)，以重现更贴近现实的场景。毕竟，现实中许多设备没有空间容纳大型外置天线，而我们希望为使用现有网络的用户提供尽可能好的体验。此外，我们同时测试了经典 Z-Wave 和 Z-Wave Long Range，因为大多数现有设备仍在使用经典 Z-Wave。

桥梁上和水边不允许使用自行车和滑板车，所以 Uwe 那天得到了一些锻炼，口袋里装着终端设备，沿河来回走了好几英里。Dominic 使用 [Z-Wave JS UI](https://github.com/zwave-js/zwave-js-ui) 和一个简单的脚本进行距离测试，该脚本向终端设备发送开/关命令使其闪烁。由于加密的存在，哪怕只有一个比特损坏，也会通过闪烁模式的中断和终端设备响应的缺失而显现出来。

在照片中几乎看不出来，但我们到达了远处背景中桥后面的那座桥。我们同时使用了经典 Z-Wave 和 Z-Wave Long Range，不过经典 Z-Wave 在那个距离上不太可靠。那是 0.7 英里（1.13 公里）的**视距！**如果另一端使用更好的天线，或使用欧盟频段（允许更高的发射功率），肯定还能达到更远的距离。

<p class="img"><img src='/home-assistant/images/blog/2024-05-zwave-is-not-dead/drzwave.jpeg'/>左：Dominic，略有时差，拿着我们的加密狗原型（绿色）。右：DrZWave，拿着控制器参考设计（紫色）。背景：Uwe，在 0.7 英里之外。</p>

## Unplug fest

之后，大家进入室内参加 unplug fest，终端设备和控制器/网关的制造商可以在这里互相连接，测试彼此的互操作性。下面是一个 HomeSeer 原型的例子，它在 Z-Wave JS 中已经得到了很好的支持：

<p class="img"><img src='/home-assistant/images/blog/2024-05-zwave-is-not-dead/unplug.jpeg'/></p>

由于还有一些剩余时间，我们趁机用我们的原型和参考设计进行了更多距离测试，这次是在室内，信号要穿过多层混凝土。根据终端设备的不同，我们能够穿透 2 到 8 层楼。

## Z-Wave JS 无处不在

除了为 Home Assistant 中的 Z-Wave 集成提供支持外，Z-Wave JS 还是一个出色的开发工具。Z-Wave JS 在设计时就考虑了诊断功能，有助于了解控制器和设备正在做什么，以及它们的行为是否符合预期。

虽然我们此行的目的是向人们介绍 Z-Wave JS，但我们了解到，许多来自知名公司的工程师已经在使用它进行开发——甚至在他们的演示中！

<p class="img"><img src='/home-assistant/images/blog/2024-05-zwave-is-not-dead/slide.png'/></p>

他们用它来重现问题、进行负载测试、编写脚本来自动化某些任务，以及运行自己的测试套件。这包括使用 CLI 工具更新固件，例如调查不同 Z-Wave SDK 版本之间的变化。Javascript API 让执行任意操作以及自动化那些使用基于 UI 的应用程序难以或无法完成的事情变得轻而易举。

另一个有价值的开发工具是 Zniffer，这是一种特殊的 Z-Wave 控制器，可以捕获并解码所有 Z-Wave 无线流量。与大多数现有工具一样，它需要使用 Windows。在峰会之前，Dominic 已经开始为 Z-Wave JS 添加对 Zniffer 设备的支持。虽然这仍是一项进行中的工作，但人们已经将其用于开发目的，并告诉我们他们期待它正式发布。

## 结论

Z-Wave 是一项强大的技术，拥有庞大的安装基数，并且在某些使用场景中，它相比其他连接标准具有真正的优势。与 Alliance 成员会面后，我可以看出他们对未来充满热情，但推动 Z-Wave 下一章的将是社区。进一步开放 Z-Wave 将同时赋能厂商和社区——并帮助构建一个服务于其中每个人的开放之家，提供更大的隐私、选择权和可持续性。
