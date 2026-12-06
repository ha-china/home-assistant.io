---
title: "Community Highlights: 16th edition"
description: "Google Home custom integration so you can read timers and alarms, get started with the tempometer gauge card and a lot of new inspiration for your own Lovelace dashboard."
date: 2021-04-09 00:00:00
date_formatted: "April 9, 2021"
author: Klaas Schoute
author_twitter: klaasnicolaas
categories: Community
og_image: /images/blog/2021-04-09-community-highlights/social.png
---
你觉得上周三的[发布版本][release]怎么样？这次加入了很多很酷的功能！本周社区也分享了许多优秀的项目，我们为你精选了其中最好的。下面就是第 16 期 Home Assistant 社区精选！

想在下一期中分享一些内容吗？请参阅[分享方法](#got-a-tip-for-the-next-edition)。

./Klaas

## 本周蓝图

你正要出门，哎呀！发现有一盏灯还亮着 💡 如果这时你能收到一条通知，并附带关闭灯光的选项，而无需先打开 Home Assistant 应用，会怎么样呢？

<div style="margin:0 auto; text-align:center">
    <a href="https://community.home-assistant.io/t/actionable-notifications-for-android/256773" target="_blank">
        <img
            src='/images/blog/2021-04-09-community-highlights/notify.jpeg'
            alt="Actionable notification demo"
            style='border: 0;box-shadow: none;width:70%;margin-bottom:10px;'
        />
    </a>
</div>

借助 [vorion](https://community.home-assistant.io/u/vorion) 的蓝图，你可以轻松上手创建自己的可操作通知，快来试试吧。更多详情请阅读[社区论坛][week_blueprint]，或者点击 my 按钮将这个自动化安装到你的实例中！

{% my blueprint_import badge blueprint_url="https://community.home-assistant.io/t/actionable-notifications-for-android/256773" %}

## Google Home

很久以前，可以在 Home Assistant 中读取 Google Home 上的闹钟和计时器，但由于 API 的变更，这已经无法实现了。

<object type="image/svg+xml" data="https://gh-card.dev/repos/leikoilja/ha-google-home.svg?link_target=_blank"></object>

不过，多亏 [leikoilja](https://github.com/leikoilja) 推出的新[自定义集成](https://github.com/leikoilja/ha-google-home)，现在可以集成你在 Google Home 设备上设置的闹钟或计时器了。例如，你可以根据设定的闹钟在早上自动开灯。

## Tempometer Gauge Card

<div style="margin:0 auto; text-align:center">
    <a href="https://github.com/SNoof85/lovelace-tempometer-gauge-card" target="_blank">
        <img
            src='/images/blog/2021-04-09-community-highlights/gauge.png'
            alt="Tempometer Gauge card"
            style='border: 0;box-shadow: none;width:70%;margin-bottom:10px;'
        />
    </a>
</div>

你在寻找一张卡片来为现有的仪表盘卡片增添亮点吗？那就试试由 [SNoof85](https://github.com/SNoof85) 制作的 [tempometer gauge card](https://github.com/SNoof85/lovelace-tempometer-gauge-card) 吧。

<object type="image/svg+xml" data="https://gh-card.dev/repos/SNoof85/lovelace-tempometer-gauge-card.svg?link_target=_blank"></object>

## Lovelace 仪表盘

本周还带来一个 Lovelace 仪表盘，这次是 [agneevX](https://github.com/agneevX) 的。这个仪表盘的亮点在于它遵循移动优先的设计原则，也就是说，先为最小的屏幕（手机）设计仪表盘，然后逐步完善它在更大屏幕（桌面）上的显示效果。

<div style="margin:0 auto; text-align:center">
    <a href="https://github.com/agneevX/my-ha-setup" target="_blank">
        <img
            src='/images/blog/2021-04-09-community-highlights/dashboard.png'
            alt="Lovelace dashboard"
            style='border: 0;box-shadow: none;width:90%;margin-bottom:10px;'
        />
    </a>
</div>

你可以在 Github 上的[这个仓库](https://github.com/agneevX/my-ha-setup)中找到他的全部代码。

## 有下一期的建议吗？

你是否见过（或制作过）使用 Home Assistant 实现的精彩、有趣、独特、惊艳、富有启发、与众不同或搞笑的作品？

[点击这里向我们发送你的社区精选建议](/suggest-community-highlight)。

另外，别忘了通过社交媒体与我们分享你的作品：

- 发推分享！记得提及 [@home_assistant][twitter]
- 在我们的 [Facebook 群组][facebook-group]中分享
- 发布到我们的 [subreddit][reddit]
- 在 Instagram 上标记 [@homeassistant][instagram]
- 或者通过聊天，在 Discord 的 [#lounge][chat] 中给我们留言

下期再见！

[chat]: https://www.home-assistant.io/join-chat
[facebook-group]: https://www.facebook.com/groups/HomeAssistant
[instagram]: https://www.instagram.com/homeassistant
[reddit]: https://www.reddit.com/r/homeassistant
[twitter]: https://www.twitter.com/home_assistant
[blueprints]: https://community.home-assistant.io/c/blueprints-exchange
[release]: https://www.home-assistant.io/blog/2021/04/07/release-20214/
[week_blueprint]: https://community.home-assistant.io/t/actionable-notifications-for-android/256773
