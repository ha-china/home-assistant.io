---
title: "Update from the Field"
description: "A status update from Home Assistant HQ."
date: 2019-05-03 00:11:03
date_formatted: "May 3, 2019"
author: Paulus Schoutsen
author_twitter: balloob
categories: Announcements
---
TL;DR：
- Nabu Casa 已成为 Let's Encrypt 的赞助商，以支持安全家居的基础设施。
- Ubiquiti 已决定不再赞助 Home Assistant。我们好聚好散。Paulus 已从 Ubiquiti 离职，转而受雇于 Nabu Casa。
- 当前的开发目标是实现 Home Assistant 1.0。
- 我们正在与制造商建立关系：努力让我们的集成获得认证，并让制造商更容易为其自己的产品贡献/维护集成。

距离我们上次谈论征服世界的计划已经有一段时间了，现在是时候由 Home Assistant 总部带来一个简短的更新了。

去年，Ubiquiti Networks 聘请了我——Home Assistant 的创始人 Paulus Schoutsen——全职从事改进 Home Assistant 的工作。这确实帮助项目在迈向 1.0 的道路上实现了巨大的飞跃。在此期间，Home Assistant 增加了身份验证系统、设备和区域的概念、用于配置集成的用户界面，以及全新的 Lovelace UI，这里仅列举几项。

去年九月，在我们五周岁生日之际，我们推出了 Nabu Casa。Nabu Casa 是一家以帮助 Home Assistant 变得更好为宗旨而成立的公司。它通过提供 Home Assistant Link（前身为 Home Assistant Cloud）服务，并将收入用于支持 Home Assistant 项目来实现这一目标。借助 Home Assistant Link，用户只需单击一下即可为其 Home Assistant 安装实例启用安全的远程访问，并与 Google Assistant 和 Amazon Alexa 集成。

作为对 Home Assistant 持续支持的一部分，Nabu Casa 为 Home Assistant 提供基础设施，用于托管社区和部分构建系统。今年年初，我们聘请了 Hass.io 的创始人 Pascal Vizeli，全职从事 Home Assistant 的工作。而就在这个月，我们开始赞助 Let's Encrypt——这项服务为安全地远程访问 Home Assistant 提供免费的 SSL 安全证书。

<blockquote class="twitter-tweet" data-lang="en"><p lang="en" dir="ltr">非常感谢 <a href="https://twitter.com/NabuCasa?ref_src=twsrc%5Etfw">@NabuCasa</a> 团队对 Let&#39;s Encrypt 的支持！我们很高兴有你们加入，成为更安全 Web 的赞助者。 <a href="https://t.co/jUU7a2HU0K">pic.twitter.com/jUU7a2HU0K</a></p>&mdash; Let&#39;s Encrypt (@letsencrypt) <a href="https://twitter.com/letsencrypt/status/1123311810122256384?ref_src=twsrc%5Etfw">2019年4月30日</a>
</blockquote>

本月标志着 Ubiquiti 参与已满一年，同时也是他们参与的最后一个月份，因为他们的计划有所改变，他们决定结束参与。我们在友好的氛围中道别，我要感谢 Ubiquiti 给予的这个绝佳机会，它为 Home Assistant 项目带来了巨大的推动。今后，我的薪酬将由 Nabu Casa 支付，这样我就能继续从事 Home Assistant 的工作。

## 工作重点

在过去一年里，Home Assistant 社区一直致力于打造一个用户友好的 Home Assistant 版本，也就是 Home Assistant 1.0。

我们的目标是在今年发布 Home Assistant 1.0。在 Home Assistant 1.0 中，安装和基本功能都可以通过用户界面完成。高级选项则需要进入高级模式或通过 `configuration.yaml` 进行设置。更多详情请查看去年的[年度总结](/blog/2018/11/16/state-of-the-union/)。我们已经开始使用[这个项目看板](https://github.com/orgs/home-assistant/projects/1)来跟踪我们的进展。

在我们努力开发 Home Assistant 1.0 的同时，我们也已经开始着手 1.0 发布之后的下一个目标：为制造商和集成提供更好的方案。

我们已经开始与合作伙伴一起对我们的集成进行认证，并正在努力让制造商更容易改进或维护他们自己的集成。如果您是制造商并希望尽早加入，请通过 [partner@nabucasa.com](mailto:partner@nabucasa.com) 联系我们。我们计划很快发布有关这方面的更多信息。

## 最后

这是一个激动人心的时代，我对未来的发展充满期待。Home Assistant 在成长，我们的社区在成长，我们的影响力也在不断扩大。就在本周，出现了一篇[关于 Home Assistant 如何拯救生命的见证](https://news.ycombinator.com/item?id=19806159)，我们还发现西雅图的 [Living Computers Museum](https://livingcomputers.org/) 正在使用 Home Assistant 向人们介绍物联网知识：

<blockquote class="twitter-tweet" data-lang="en"><p lang="en" dir="ltr">酷！living computers museum 里有一个 <a href="https://twitter.com/home_assistant?ref_src=twsrc%5Etfw">@home_assistant</a> 展览 <a href="https://t.co/fAfYBu9CAQ">pic.twitter.com/fAfYBu9CAQ</a></p>&mdash; Stephen Vanterpool (@sjvanterpool) <a href="https://twitter.com/sjvanterpool/status/1124035433212649475?ref_src=twsrc%5Etfw">2019年5月2日</a>
</blockquote>
