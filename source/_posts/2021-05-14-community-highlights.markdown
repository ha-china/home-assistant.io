---
title: "Community Highlights: 21st edition"
description: "Mute your media player when you are on the phone, get started with telemetry data from your car and switch a light via Minecraft"
date: 2021-05-14 00:00:00
date_formatted: "May 14, 2021"
author: Klaas Schoute
author_twitter: klaasnicolaas
categories: Community
og_image: /images/blog/2021-05-14-community-highlights/social.png
---
Home Assistant 社区精选第 21 期！我们的社区里出现了一些有趣的东西，我们认为值得分享。

你想为下一期分享一些内容吗？
请参阅[如何分享](#got-a-tip-for-the-next-edition)的信息。

./Klaas <br>
*Home Assistant Energy 实习生*

## 本周蓝图
------

想象一下，你正在听音乐，突然接到一个电话，当然你首先想把音乐调小一点以便听清对方说话，如果我们用蓝图把这件事自动化会怎样！

本周的蓝图来自 [JackPoint](https://community.home-assistant.io/u/JackPoint)，当你接到电话且在家时，它会让你的媒体播放器静音。试试吧！在[社区论坛][week_blueprint]上了解更多信息，或者点击 My 按钮将这个自动化安装到你的实例中！

{% my blueprint_import badge blueprint_url="https://gist.github.com/JackPoint/2375dd5d15f0b4c52161207170c14f60" %}

如果你不想让媒体播放器静音，而是想暂停或执行其他操作？可以在[蓝图交换区][blueprints]找到更多变体！

## 汽车遥测
------

在前几期中，我们展示过 [Make_Itt_Work](https://www.reddit.com/user/Make_Itt_Work/) 的仪表盘，其中包含他汽车的遥测数据。当然问题是他是怎么做到的？！现在这个问题有了答案，一个包含所有细节的视频已经上线。

<div style="margin:0 auto; text-align:center">
    <iframe width="560" height="315" src="https://www.youtube.com/embed/ZggbvMXGOxg" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
</div>

## 淋浴时长
------

<div style="margin:0 auto; text-align:center">
    <a href="https://github.com/farstreet/shower" target="_blank">
        <img
            src='/images/blog/2021-05-14-community-highlights/shower.png'
            alt="Shower illustration"
            style='border: 0;box-shadow: none;width:60%;margin-bottom:15px;'
        />
    </a>
</div>

我们已经谈了很多关于节约能源的内容，但高效用水同样重要。借助 [farstreet](https://github.com/farstreet) 的这个[项目](https://github.com/farstreet/shower)，它由一些硬件和一个自动化组成，你可以记录自己淋浴的时间，并通过 LED 灯指示你在水下待了多久。

洗完澡了？然后你可以通过媒体播放器听到你的淋浴时长。

<a href="https://github.com/farstreet/shower"><img style="border: 0;" src="https://gh-card.dev/repos/farstreet/shower.svg"></a>

## 我的世界助手
------

这一项对 Minecraft 玩家来说尤其有趣，[Andy](https://gitlab.com/klikini) 成功地通过 Minecraft 中的红石块切换了 Home Assistant 中的一盏灯！在 Reddit 帖子中，你可以找到关于这个项目的更多信息，以及让你自己上手的代码。

<div style="margin:0 auto; text-align:center">
    <iframe id="reddit-embed" src="https://www.redditmedia.com/r/homeassistant/comments/nb4p5v/mine_assistant/?ref_source=embed&amp;ref=share&amp;embed=true" sandbox="allow-scripts allow-same-origin allow-popups" style="border: none;" height="418" width="640" scrolling="no"></iframe>
</div>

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
[week_blueprint]: https://community.home-assistant.io/t/mute-media-player-when-on-phone-only-when-home/255221
