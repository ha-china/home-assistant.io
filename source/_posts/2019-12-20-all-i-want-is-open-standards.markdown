---
layout: post
title: "Celebrate the holidays with open standards"
description: "A lot of news dropped around open standards. Time for a quick round up."
date: 2019-12-20 0:43:02
date_formatted: "December 20, 2019"
author: Paulus Schoutsen
author_twitter: balloob
comments: true
categories: Technology
---
这一周非常忙碌，围绕 IoT 标准发布了许多公告，因此我想快速总结一下这些公告，以及它们可能对 Home Assistant 用户产生的影响。

## 新的 IoT 标准公布

由于已经有一段时间了，业界又宣布了一项创建名为 [Project Matter](https://buildwithmatter.com)（正式名称为："Connected Home over IP"）的新 IoT 标准的举措。我认为这个标准有几个值得关注的亮点：

该标准将免收专利费。这一点意义重大，因为这意味着企业可以轻松地构建产品。以 Homekit 为例，它是一个优秀的基于 IP 的本地标准。但 Homekit 有严格的授权和专利费要求，这阻碍了它的广泛普及。

新标准的规范将与该标准的开源实现同步编写。一旦全部完成，我们就能将这个实现集成到 Home Assistant 中。

最后，Apple、Google 和 Amazon 都在认真参与，甚至贡献了各自的 IoT 标准来帮助启动这一规范。这大大提高了他们也将该标准集成到自己产品中的可能性。由于他们的产品无处不在，这意味着更多公司可能会采用该标准，从而使其得到广泛普及。

但别抱太大期望。制定标准需要时间。他们的目标是在 2020 年底发布草案。而这仅仅是规范本身，并不包括使用它构建的任何设备。如果（这是一个很大的"如果"）一切顺利，预计这个标准要到 2022 年才能进入你的家中。

<!--more-->

## Z-Wave 将成为开放标准

Silicon Labs 和 Z-Wave Alliance 已宣布计划在 2020 年下半年[开放 Z-Wave](https://news.silabs.com/2019-12-19-Silicon-Labs-and-Z-Wave-Alliance-Expand-Smart-Home-Ecosystem-by-Opening-Z-Wave-to-Silicon-and-Stack-Suppliers)。除其他事项外，这将允许其他公司制造 Z-Wave 无线电设备，从而可能带来更广泛的普及和更便宜的设备。

## 开源 HomeKit 配件开发工具包

作为 Connected Home over IP 公告的一部分，Apple 发布了其配件开发工具包（ADK）的[开源版本](https://github.com/apple/HomeKitADK)。ADK 允许设备被 HomeKit 控制器（如 Home Assistant，当然还有 iOS 设备）控制。该规范早已开放，Home Assistant 通过 [Homekit 集成](/integrations/homekit/)实现了它。开放 ADK 仍然很有帮助，因为它提供了一个参考实现，可以了解该规范应该如何运作。

## 附赠：deCONZ hass.io 附加组件获得 Ingress 支持

这其实关系不大，但也有一点关联。deCONZ 是与 Conbee Zigbee 棒配合使用的 Zigbee 控制器软件。它是一个白金级 Home Assistant 集成，我们一直在与 deCONZ 和 Conbee 背后的公司 [Phoscon](https://phoscon.de) 合作，为 Hass.io 附加组件添加 Ingress 支持。

<blockquote class="twitter-tweet"><p lang="en" dir="ltr">等等……我刚刚是不是为 <a href="https://twitter.com/home_assistant?ref_src=twsrc%5Etfw">@home_assistant</a> 发布了支持 Ingress 的 deCONZ 附加组件 4.0？ 🎉<br><br>感谢 <a href="https://twitter.com/phosconde?ref_src=twsrc%5Etfw">@phosconde</a> 解决了 deCONZ 2.05.72 中的最后几个问题，才让这一切成为可能！ <a href="https://t.co/t9aVNdLJEg">pic.twitter.com/t9aVNdLJEg</a></p>&mdash; Franck Nijhof (@Frenck) <a href="https://twitter.com/Frenck/status/1207770759273353231?ref_src=twsrc%5Etfw">December 19, 2019</a>
</blockquote>
