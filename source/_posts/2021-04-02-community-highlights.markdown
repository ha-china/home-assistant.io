---
title: "Community Highlights: 15th edition"
description: "Get started with the banner card, have the volume of your media players automatically adjusted with a blueprint and a mega project in the field of Hydroponic"
date: 2021-04-02 00:00:00
date_formatted: "April 2, 2021"
author: Klaas Schoute
author_twitter: klaasnicolaas
categories: Community
og_image: /images/blog/2021-04-02-community-highlights/social.png
---
希望大家多少都躲过了四月一日的玩笑？🐸 Home Assistant 社区精选已经来到第 15 期！我们社区周围出现了一些有趣的东西，我们认为值得分享。

想为下一期分享一些内容吗？
请参阅[如何分享](#got-a-tip-for-the-next-edition)的信息。

./Klaas

## 本周蓝图

你可能遇到过这种情况（至少我遇到过）：你向 Google 或 Alexa 音箱提问，它却以非常低的音量回答。你当然想避免这种情况，因为现在你得再问一遍问题 🤨

{% my blueprint_import badge blueprint_url="https://community.home-assistant.io/t/set-day-or-night-volume-to-speaker/294217" %}

借助 [andreas1](https://community.home-assistant.io/u/andreas1) 的蓝图，你可以在设定的白天和夜间时间自动调整媒体播放器的音量。了解更多信息请访问[社区论坛][week_blueprint]，或者点击 my 按钮将这个自动化安装到你的实例中！

## Lovelace 仪表盘

也许我们应该把这个做成固定栏目，因为本周又出现了一个新的 Lovelace 仪表盘。这次是由 [JonathanGraft](https://www.reddit.com/user/JonathanGraft/) 制作的。去看看 Reddit 上的[原帖](https://www.reddit.com/r/homeassistant/comments/mi2501/saw_others_sharing_their_dashboards_here_are_some/)吧，那里有更多照片和分享的 YAML 代码。

<div style="margin:0 auto; text-align:center">
    <a href="https://www.reddit.com/r/homeassistant/comments/mi2501/saw_others_sharing_their_dashboards_here_are_some/" target="_blank">
        <img
            src='/images/blog/2021-04-02-community-highlights/dashboard.png'
            alt="Lovelace dashboard"
            style='border: 0;box-shadow: none;width:90%;'
        />
    </a>
</div>

## Banner Card

<object type="image/svg+xml" data="https://gh-card.dev/repos/nervetattoo/banner-card.svg?link_target=_blank"></object>

你在仪表盘中放的东西越多，它就可能变得越混乱。例如，你可以为一些卡片设置主题，让它们更醒目、更容易找到，而 [nervetattoo](https://github.com/nervetattoo) 的 [banner-card](https://github.com/nervetattoo/banner-card) 或许正是一个方便的补充。

<div style="margin:0 auto; text-align:center">
    <a href="https://github.com/nervetattoo/banner-card" target="_blank">
        <img
            src='/images/blog/2021-04-02-community-highlights/banner-card.png'
            alt="How the banner-card will looks like"
            style='border: 0;box-shadow: none;width:80%;'
        />
    </a>
</div><br>

小提示：如果 CSS 样式不完全符合你的要求，你可以使用 thomasloven 的 [card-mod](https://github.com/thomasloven/lovelace-card-mod) 来进行调整 😉

## 自动化水培系统

本周我们还发现了一些非常令人印象深刻的东西，[edward_snowedin](https://www.reddit.com/user/edward_snowedin/) 在我们的 [subreddit][reddit] 页面上分享了他的水培装置。这是一个完全自动化的系统，通过 Home Assistant 和 [ESPHome][esphome] 进行控制。

<div style="margin:0 auto; text-align:center">
    <a href="https://www.reddit.com/r/Hydroponics/comments/mgrmwk/esponics_my_attempt_at_automating_hydroponic/" target="_blank">
        <img
            src='/images/blog/2021-04-02-community-highlights/botanist.jpg'
            alt="The hydroponic installation"
            style='border: 0;box-shadow: none;width:90%;'
        />
    </a>
</div><br>

好奇所有细节是如何实现的吗？你可以在[这里](https://www.reddit.com/r/Hydroponics/comments/mgrmwk/esponics_my_attempt_at_automating_hydroponic/gsuomae/)找到大量信息，以及所用零件的清单。

## 有下一期的建议吗？

你是否见过（或制作过）使用 Home Assistant 实现的精彩、有趣、独特、惊人、鼓舞人心、不寻常或搞笑的东西？

[点击这里向我们发送你的社区精选建议](/suggest-community-highlight)。

另外，别忘了通过社交媒体与我们分享你的作品：

- 发推！记得提及 [@home_assistant][twitter]
- 在我们的 [Facebook 群组][facebook-group]上分享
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
[esphome]: https://esphome.io
[week_blueprint]: https://community.home-assistant.io/t/set-day-or-night-volume-to-speaker/294217
