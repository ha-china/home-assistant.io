---
title: "[更新：决定已撤销！] Philips Hue 屏蔽第三方灯具"
description: "Philips 已发布固件更新，阻止任何第三方灯具的配对。"
date: 2015-12-12 10:44:00 -0800
date_formatted: "December 12, 2015"
author: Paulus Schoutsen
author_twitter: balloob
categories: Public-Service-Announcement
---
**12 月 16 日更新**：好消息！Philips 已决定[撤销这一决定][philips-reverse]，并正在开发软件更新以重新允许第三方灯泡。

<p class='img'>
<img src='/home-assistant/images/blog/2015-12-philips-hue-3rd-party/philips-hue-reversed-faq.png'>
Philips Hue 常见问题中关于撤销该决定的相关条目。
</p>

*原文：*

<!--more-->
Philips Hue 是最早让智能灯具被主流大众接受的品牌之一。其基于 Zigbee 的桥接器非常稳定，从不崩溃，API 出色，而且也能与其他 Zigbee 灯泡配合使用。它们价格略贵，但这个平台物有所值——直到现在。

昨天，[/r/homeautomation][reddit-hue] 上的一个帖子称，Philips Hue 现在会屏蔽除自家灯泡以及"Friends of Hue"灯泡之外的所有灯泡。我已在 Philips Hue 常见问题中确认了这一点（12 月 14 日更新：他们已删除这些条目——[此处为镜像][philips-hue-faq-mirror]）：

<p class='img'>
<img src='/home-assistant/images/blog/2015-12-philips-hue-3rd-party/philips-hue-faq.png'>
Philips Hue 常见问题中关于第三方灯泡的相关条目。
</p>

这意味着在你将 Hue 桥接器更新到最新版本之后：

 - 目前为止，你仍然可以使用已配对的现有第三方灯泡
 - 你无法再配对新的第三方灯泡
 - 如果由于某种原因你必须重新配对现有的第三方灯泡，那你就没办法了
 - 重置你的集线器将强制重新配对你的所有灯泡

如果你拥有 Philips Hue 集线器并且正在使用第三方灯泡，请务必不要升级你的集线器，以保证仍能配对新的第三方灯泡。但也要意识到，你正坐在一颗定时炸弹上。

我曾读到（但无法证实）重置集线器会强制进行软件升级。所以也要当心这一点。

我将不再建议人们购买 Philips Hue 生态系统。

[philips-reverse]: http://www.developers.meethue.com/documentation/friends-hue-update
[reddit-hue]: https://www.reddit.com/r/homeautomation/comments/3wet8h/fyi_the_hue_hub_is_now_blocking_third_party/
[philips-hue-faq-mirror]: /images/blog/2015-12-philips-hue-3rd-party/mirror.png
