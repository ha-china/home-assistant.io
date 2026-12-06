---
title: "Community Highlights: 19th edition"
description: "Schedule your vacuum cleaning robot with a blueprint, show the robot status with a card and get started with open source text-to-speech systems"
date: 2021-04-30 00:00:00
date_formatted: "April 30, 2021"
author: Klaas Schoute
author_twitter: klaasnicolaas
categories: Community
og_image: /images/blog/2021-04-30-community-highlights/social.png
---
第19期 Home Assistant 社区精选！我们的社区里出现了一些有趣的东西，我们认为值得分享。

很惊喜地看到分享[实习进展][internship]之后有这么多反响，我们看到了很多很酷的东西，当然如果你有任何想法，仍然可以分享！❤️

你想为下一期分享一些内容吗？
请参阅[如何分享](#got-a-tip-for-the-next-edition)的信息。

./Klaas

## 本周蓝图
------

<div style="margin:0 auto; text-align:center">
    <a href="https://community.home-assistant.io/t/vacuum-schedule/256590" target="_blank">
        <img
            src='/images/blog/2021-04-30-community-highlights/blueprint.png'
            alt="Setting up the Blueprint"
            style='border: 0;box-shadow: none;width:70%;margin-bottom:15px;'
        />
    </a>
</div>

本周的蓝图来自 [delphiki](https://community.home-assistant.io/u/delphiki)，借助它你可以规划扫地机器人应该在哪几天、什么时间开始清扫。试试吧！在[社区论坛][week_blueprint]上了解更多信息，或者点击 My 按钮将这个自动化安装到你的实例中！

{% my blueprint_import badge blueprint_url="https://community.home-assistant.io/t/vacuum-schedule/256590" %}

## Lovelace 仪表盘
------

本周我们同样带来了一个新的 Lovelace 仪表盘，提供必要的灵感💡 这次是 [Make_Itt_Work](https://www.reddit.com/user/Make_Itt_Work/) 的仪表盘，他还将自己汽车的遥测数据处理进了仪表盘。现在我们当然非常好奇这是如何实现的？😄

<div style="margin:0 auto; text-align:center">
    <a href="https://www.reddit.com/r/homeassistant/comments/n1ci34/latest_dashboard_check_out_my_car_telemetry_card/" target="_blank">
        <img
            src='/images/blog/2021-04-30-community-highlights/dashboard.jpg'
            alt="Preview of the dashboard"
            style='border: 0;box-shadow: none;width:80%;margin-bottom:15px;'
        />
    </a>
</div>

也请看看 Reddit 上的[原帖][dashboard]。你想让自己的仪表盘出现在社区精选中吗？把它发布到 [Reddit][reddit] 上，也许我会为下一期挑选它。

## Vacuum Card
------

<div style="margin:0 auto; text-align:center">
    <a href="https://github.com/denysdovhan/vacuum-card" target="_blank">
        <img
            src='/images/blog/2021-04-30-community-highlights/vacuum.png'
            alt="The vacuum card"
            style='border: 0;box-shadow: none;width:70%;margin-bottom:15px;'
        />
    </a>
</div>

除了可以自动化设置扫地机器人何时启动之外，你可能还想在 Lovelace 中显示机器人的状态。那么试试来自 [denysdovhan](https://github.com/denysdovhan) 的 [vacuum card](https://github.com/denysdovhan/vacuum-card)，借助它你可以以漂亮的方式展示这些信息，并且支持目前市面上常见的型号。

<a href="https://github.com/denysdovhan/vacuum-card"><img style="border: 0;" src="https://gh-card.dev/repos/denysdovhan/vacuum-card.svg"></a>

## OpenTTS 2.0
------

{% my supervisor_add_addon_repository badge repository_url="https://github.com/synesthesiam/hassio-addons" %}

也许这个名字对你来说还比较陌生，但 [OpenTTS](https://github.com/synesthesiam/hassio-addons) 是一个附加组件，让你可以使用多种开源的文本转语音系统。这样你最终可以让文本在例如 Google Home 音箱上朗读出来。[synesthesiam](https://github.com/synesthesiam) 最近发布了 OpenTTS 的新版本，你可以将其作为附加组件安装到 Home Assistant 中。

<a href="https://github.com/synesthesiam/hassio-addons"><img style="border: 0;" src="https://gh-card.dev/repos/synesthesiam/hassio-addons.svg"></a>

试试吧！

## 有下一期的建议吗？
------

你是否见过（或制作过）使用 Home Assistant 实现的精彩、有趣、独特、惊人、鼓舞人心、不寻常或搞笑的东西？

[点击这里向我们发送你的社区精选建议](/suggest-community-highlight)。

另外，别忘了通过社交媒体与我们分享你的作品：

- 发推！记得提及 [@home_assistant][twitter]
- 在我们的 [Facebook 群组][facebook-group]上分享
- 发布到我们的 [subreddit][reddit]
- 在 Instagram 上标记 [@homeassistant][instagram]
- 或者通过聊天，在 [#lounge at Discord][chat] 给我们留言

下期再见！

[chat]: https://www.home-assistant.io/join-chat
[facebook-group]: https://www.facebook.com/groups/HomeAssistant
[instagram]: https://www.instagram.com/homeassistant
[reddit]: https://www.reddit.com/r/homeassistant
[twitter]: https://www.twitter.com/home_assistant
[blueprints]: https://community.home-assistant.io/c/blueprints-exchange
[community]: https://community.home-assistant.io
[dashboard]: https://www.reddit.com/r/homeassistant/comments/n1ci34/latest_dashboard_check_out_my_car_telemetry_card/
[internship]: https://www.home-assistant.io/blog/2021/04/23/community-highlights/#home-assistant-energy
[week_blueprint]: https://community.home-assistant.io/t/vacuum-schedule/256590
