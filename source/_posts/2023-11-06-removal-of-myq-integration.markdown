---
layout: post
title: "Removal of MyQ integration"
description: "Why the MyQ integration will be removed in Home Assistant 2023.12"
date: 2023-11-06 00:00:00
date_formatted: "November 6, 2023"
author: Paulus Schoutsen
comments: true
categories: Public-Service-Announcement
---
**简而言之：** MyQ 集成将于 2023 年 12 月 6 日发布的 2023.12 版本中从 Home Assistant 中移除。MyQ 的所有者 Chamberlain Group 已发表公开声明，表示将继续阻止第三方应用（如 MyQ 集成）的访问。对于当前的 MyQ 用户，我们推荐 [ratgdo]，这是一种物理连接到您的 MyQ 车库门开启器并允许您在本地控制它的设备。

如果您拥有 Chamberlain 或 Liftmaster 的车库门开启器，您可能对 MyQ 很熟悉。它是 Chamberlain Group 旗下的一个基于云的智能家居品牌，以其智能车库设备而闻名。MyQ 目前也是 Home Assistant 用户问题最多的集成之一。过去几个月里，MyQ 车库门开启器集成一直处于[不断修复](https://community.home-assistant.io/t/the-current-state-of-myq-from-the-codeowner/630623)的状态——集成坏了、修好、然后又坏。这是 MyQ 采取行动阻止第三方访问的直接结果。

<!--more-->
上个月，Chamberlain Group 的 CTO Dan Phillips 就此事发表了[声明](https://chamberlaingroup.com/press/a-message-about-our-decision-to-prevent-unauthorized-usage-of-myq)：

> Chamberlain Group 最近决定阻止通过第三方应用对我们 myQ 生态系统的未授权使用。做出这一决定是为了让我们能够继续为超过 1000 万的用户以及信任我们的授权合作伙伴提供最佳体验。我们理解这会影响一小部分用户，但最终这将提升 myQ 的性能和可靠性，使我们所有的用户受益。

这个_"未授权使用"_似乎指的是 2017 年 2 月加入 Home Assistant 的 MyQ 集成。我们已通过多种方式联系 Chamberlain Group，希望能达成某种共识，但尚未收到官方回复。我们只能假设这意味着 Chamberlain Group 已做出决定，将强制客户只使用 MyQ 应用或其授权合作伙伴的应用。

您可能会想，Home Assistant 能否成为授权合作伙伴。在他们的合作伙伴计划中，合作公司需要向 Chamberlain Group 付费，以获得让 MyQ 用户控制自己车库门的特权。我们愿意与 Chamberlain Group 合作，但由于 Home Assistant 是一个开源项目，我们无法支付合作费用。这不仅在经济上不可行，也违背了我们的价值观。MyQ 用户应该能够以任何他们想要的方式访问他们付费购买的设备以及他们拥有的数据，而不需要第三方支付额外费用。

因此，引用 MyQ 集成的维护者 [Lash-L](https://github.com/Lash-L) 的话：

> 我们正在与 MyQ 玩一场猫捉老鼠的游戏，而现在看起来猫占了上风。

一旦一家公司决定对其客户采取敌对态度，我们唯一能赢的方式就是完全不玩他们的游戏。不要购买以这种方式对待客户的公司提供的产品或服务。告诉您的朋友不要与以这种方式对待客户的公司打交道。购买可以在本地工作、不会因为管理层想要额外收入来源就停止运行的产品。

由于 Chamberlain Group 持续阻止第三方访问，我们无法继续绕过他们的限制，因此 MyQ 集成将于 2023 年 12 月 6 日发布的 2023.12 版本中从 Home Assistant 中移除。我们对事态发展到这一步感到非常失望，并真诚希望 Chamberlain Group 愿意重新考虑其立场。如果 Chamberlain Group 能为了客户的利益与我们合作，我们非常乐意欢迎这个集成回归。

就目前而言，如果您是 MyQ 用户，恐怕您就属于 Chamberlain Group 拒绝服务的"一小部分用户"。我们建议购买 [ratgdo]。

Ratgdo 是一个完全本地化、基于 ESPHome 的解决方案，兼容 MyQ 的 security+ 协议，只需连接三根线即可安装在现有的 MyQ 系统上。它提供与 MyQ 相同的车库门控制功能，甚至还增加了 MyQ 所没有的功能，例如运动事件、控制灯光以及锁定有线遥控器。

[ratgdo]: https://paulwieland.github.io/ratgdo/
