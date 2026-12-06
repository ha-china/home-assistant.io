---
title: "Community Highlights: 18th edition"
description: "Pause a movie with a blueprint, get started with the EV Charger Card and an update from the internship regarding Home Assistant Energy!"
date: 2021-04-23 00:00:00
date_formatted: "April 23, 2021"
author: Klaas Schoute
author_twitter: klaasnicolaas
categories: Community
og_image: /images/blog/2021-04-23-community-highlights/social.png
---
第18期 Home Assistant 社区精选！我们的社区里出现了一些有趣的东西，我们认为值得分享。

你想为下一期分享一些内容吗？
请参阅[如何分享](#got-a-tip-for-the-next-edition)的信息。

./Klaas

## 本周蓝图
------

你可能遇到过这种情况：看电影时需要去洗手间，却忘了暂停电影！如果你能用一个蓝图将这个过程自动化呢？

{% my blueprint_import badge blueprint_url="https://community.home-assistant.io/t/pause-movie-when-light-is-switched-on/289882" %}

借助 [jfedor](https://community.home-assistant.io/u/jfedor) 制作的蓝图，你可以通过打开一盏灯来暂停媒体播放器，如果在一定时间内关闭它，媒体播放器就会继续播放。请在[社区论坛][week_blueprint]上了解更多信息，或者点击 my 按钮将这个自动化安装到你的实例中！

## Lovelace 仪表盘
------

本周我们同样带来一个新的 Lovelace 仪表盘，为你提供必要的灵感 😄 这次是 [Crixle](https://www.reddit.com/user/Crixle/) 的作品，这是他在过去5个月里的成果。这个设计或许非常适合用在挂在墙上的平板电脑上。也请看看 Reddit 上的[原帖](https://www.reddit.com/r/homeassistant/comments/mufpxw/complete_newbie_5_months_ago_and_this_is_what_my/)。

<div style="margin:0 auto; text-align:center">
    <a href="https://www.reddit.com/r/homeassistant/comments/mufpxw/complete_newbie_5_months_ago_and_this_is_what_my/" target="_blank">
        <img
            src='/images/blog/2021-04-23-community-highlights/dashboard.png'
            alt="Preview from battery state card"
            style='border: 0;box-shadow: none;width:100%;margin-bottom:15px;'
        />
    </a>
</div>

你也希望你的仪表盘出现在社区精选中吗？把它发布到 [Reddit][reddit] 上，也许我会为下一期挑选它。

## EV Charger 卡片
------

<div style="margin:0 auto; text-align:center">
    <a href="https://www.reddit.com/r/homeassistant/comments/mufpxw/complete_newbie_5_months_ago_and_this_is_what_my/" target="_blank">
        <img
            src='/images/blog/2021-04-23-community-highlights/charger-card.png'
            alt="Preview of the EV Charger Card"
            style='border: 0;box-shadow: none;width:60%;margin-bottom:15px;'
        />
    </a>
</div>

想在 Lovelace 中以美观的方式展示你的电动汽车充电状态吗？那就试试由 [tmjo](https://github.com/tmjo) 制作的 [EV Charger 卡片](https://github.com/tmjo/charger-card)吧。

<a href="https://github.com/tmjo/charger-card"><img style="border: 0;" src="https://gh-card.dev/repos/tmjo/charger-card.svg"></a>

## Home Assistant Energy
------
__*实习进展*__

我在 [Nabu Casa][nabu_casa] 实习已经11周了，我的工作重点是研究如何使用 Home Assistant 来洞察你的能源数据，以及如何优化你的能耗。是时候简要总结一下目前的进展了。

我们目前正在尝试设计一个开箱即用的 Lovelace 仪表盘，将你所有的能源数据汇集在一起。你可以在下面看到第一版纸质原型草图，如果你对这个主题有任何建议，请通过 [Twitter 帖子](https://twitter.com/klaasnicolaas/status/1384584214402719746)与我分享！

<div style="margin:0 auto; text-align:center">
    <img
        src='/images/blog/2021-04-23-community-highlights/sketch.png'
        alt="Sketches that are made for Home Assistant Energy"
        style='border: 0;box-shadow: none;width:90%;margin-bottom:15px;'
    />
</div>

此外，我还在开发一个模拟脉冲电表，使用 [ESPHome][esphome]，可以用来读取电表上的脉冲 LED。还有适用于 Blitzwolf 等品牌电源插座的 YAML 配置。

更多信息也可以在下面的 Twitter 帖子中找到。

<blockquote class="twitter-tweet"><p lang="en" dir="ltr">I&#39;m doing an internship at <a href="https://twitter.com/NabuCasa?ref_src=twsrc%5Etfw">@NabuCasa</a> with the goal to discover how <a href="https://twitter.com/home_assistant?ref_src=twsrc%5Etfw">@home_assistant</a> can be used to gain insight in your energy usage and help optimize it.<br><br>I will be using this thread to show some of the things that I have done so far. <a href="https://t.co/0lLJxt15Nn">pic.twitter.com/0lLJxt15Nn</a></p>&mdash; Klaas Schoute (@klaasnicolaas) <a href="https://twitter.com/klaasnicolaas/status/1384584214402719746?ref_src=twsrc%5Etfw">April 20, 2021</a></blockquote>

## 有下一期的建议吗？

你是否见过（或制作过）使用 Home Assistant 实现的精彩、有趣、独特、惊人、鼓舞人心、不寻常或搞笑的东西？

[点击这里向我们发送你的社区精选建议](/suggest-community-highlight)。

另外，别忘了通过社交媒体与我们分享你的作品：

- 发推！记得提及 [@home_assistant][twitter]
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
[community]: https://community.home-assistant.io
[nabu_casa]: https://www.nabucasa.com
[esphome]: https://esphome.io
[week_blueprint]: https://community.home-assistant.io/t/pause-movie-when-light-is-switched-on/289882
