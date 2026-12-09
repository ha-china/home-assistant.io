---
title: "控制我的圣诞树数据统计"
description: "我用 Home Assistant 做了一棵可公开控制的圣诞树，效果非常棒！"
date: 2017-01-03 18:00:00 +0000
date_formatted: "January 3, 2017"
author: Ben
author_twitter: bruhautomation
categories: Community
og_image: /images/blog/2017-01-bruh-christmas/christmas-tree.gif
---

大家好，新年快乐！

我不是 Paulus。我叫 Ben，是 [BRUH Automation YouTube 频道][bruh] 的创建者。如果你看过我的任何视频，就会知道我热爱家庭自动化和 Home Assistant。

我想分享我最近一个项目的一些令人兴奋的数据——[控制我的圣诞树！](https://github.com/bruhautomation/BRUH-Christmas-Tree-2016) 在这个项目中，我在 Raspberry Pi 2 上搭建了一个 Home Assistant 实例，并通过 DuckDNS 公开访问。Paulus 非常热心地帮我禁用了几个可能被利用来关闭 Home Assistant 实例的开发者服务。

我向 Home Assistant 实例中添加了三个设备——一个 Wemo Insight、一个 Sonoff 开关（运行 MQTT 固件），以及一个自制的 MQTT 数字 LED 灯带。在添加了一些 3D 打印的星球大战装饰品之后，圣诞树就准备就绪了！

<p class='img'>
  <img src='/home-assistant/images/blog/2017-01-bruh-christmas/christmas-tree.gif'>
  运行中的圣诞树。
</p>

<!--more-->
在我的圣诞树搭建期间，来自 88 个国家的 7,366 位访客连接到了我的 Home Assistant 实例。这产生了估计 100,000 次对 Home Assistant 实例中开关的点击——部分要归功于一些连续 6-8 小时使用宏操作的朋友。

<p class='img'>
  <img src='/home-assistant/images/blog/2017-01-bruh-christmas/stats.png'>
  视频的观看次数。
</p>

让我非常兴奋的是，Home Assistant 一次都没有崩溃。事实上，它甚至没有卡顿，也不需要重启。Wemo Insight 和 Sonoff 继电器也非常可靠。我只遇到了一次 Sonoff 故障和两次 Wemo Insight 故障，都是通过断电重启解决的。数字 LED 灯带的表现也相当不错，除了一个松动的接头外，只卡住了两次。

我要向 Home Assistant 的开发者们致以衷心的感谢，感谢他们为让 Home Assistant 运行得如此出色而付出的辛勤努力。这个项目证明了你们为把 Home Assistant 打造成最优秀的家庭自动化平台之一所付出的努力。谢谢你们！

我期待着继续用 Home Assistant 展开我的家庭自动化之旅，并且迫不及待地想迎接明年圣诞节的更大更酷的圣诞树。:)

祝大家 2017 年一切顺利！

干杯！-Ben

[bruh]: https://www.youtube.com/channel/UCLecVrux63S6aYiErxdiy4w
