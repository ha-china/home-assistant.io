---
title: "Community Highlights: 20th edition"
description: "New inspiration for your own Lovelace dashboard, get started with a browser extension and try the pulse meter component in the latest ESPHome release"
date: 2021-05-07 00:00:00
date_formatted: "May 7, 2021"
author: Klaas Schoute
author_twitter: klaasnicolaas
categories: Community
og_image: /images/blog/2021-05-07-community-highlights/social.png
---
该死！我们已经到了 Home Assistant 社区精选的第 20 期！我们社区周围出现了一些有趣的东西，我们认为值得分享。

你想为下一期分享一些内容吗？
有关[如何分享](#got-a-tip-for-the-next-edition)的信息。

./Klaas <br>
*Home Assistant Energy 实习生*

## 本周蓝图
------

<div style="margin:0 auto; text-align:center">
    <a href="https://community.home-assistant.io/t/deconz-simple-alarm-control-panel-blueprint/305397" target="_blank">
        <img
            src='/images/blog/2021-05-07-community-highlights/keypad.jpg'
            alt="Zigbee alarm Keypad"
            style='border: 0;box-shadow: none;width:60%;margin-bottom:15px;'
        />
    </a>
</div>

最近 Home Assistant 支持了在 deCONZ 中使用警报键盘，它可以与警报控制面板实体以及 `deconz_alarm_event` 配合使用。

因此，本周的蓝图来自 [Robban](https://community.home-assistant.io/u/Robban)，借助它，你可以使用物理（Zigbee）键盘来开启或关闭你的警报。

请记住：deCONZ rest 插件中的支持仍处于 **alpha** 阶段。

试试看吧！在[社区论坛][week_blueprint]上了解更多信息，或者点击 My 按钮将此自动化安装到你的实例中！

{% my blueprint_import badge blueprint_url="https://community.home-assistant.io/t/deconz-simple-alarm-control-panel-blueprint/305397" %}

## Lovelace 仪表盘
------

本周我们同样有一个新的 Lovelace 仪表盘，带来必要的灵感 💡 这次是 [StreetInevitable5427](https://www.reddit.com/user/StreetInevitable5427/) 的作品，一个漂亮的 Neon UI，看起来非常时尚，你会想把它挂在墙上 🖼️

<div style="margin:0 auto; text-align:center">
    <a href="https://www.reddit.com/r/homeassistant/comments/n4xnp3/i_made_neon_ui_for_my_tablet_does_it_have" target="_blank">
        <img
            src='/images/blog/2021-05-07-community-highlights/dashboard.jpg'
            alt="Preview of the dashboard"
            style='border: 0;box-shadow: none;width:80%;margin-bottom:15px;'
        />
    </a>
</div>

也可以看看 Reddit 上的[原帖][dashboard]。你想让你的仪表盘出现在社区精选中吗？把它发布到 [Reddit][reddit] 上，也许我会为下一期挑选它。

## 浏览器扩展
------

<div style="margin:0 auto; text-align:center">
    <a href="https://github.com/bokub/home-assistant-extension" target="_blank">
        <img
            src='/images/blog/2021-05-07-community-highlights/browser.png'
            alt="Home Assistant Browser Extension"
            style='border: 0;box-shadow: none;width:90%;margin-bottom:15px;'
        />
    </a>
</div>

新鲜出炉，我们在[社区论坛](https://community.home-assistant.io/t/home-assistant-browser-extension/305992)上发现了一些非常酷的东西。

[bokub](https://github.com/bokub) 为 [Chrome](https://chrome.google.com/webstore/detail/home-assistant/hpoiflhmfklhfcfpibmdmpeonphmdbda)
和 [Firefox](https://addons.mozilla.org/nl/firefox/addon/home-assistant/) 制作了浏览器扩展，借助它们，你可以在浏览器中显示 Lovelace 仪表盘，从而快速切换灯光等。

<a href="https://github.com/bokub/home-assistant-extension"><img style="border: 0;" src="https://gh-card.dev/repos/bokub/home-assistant-extension.svg"></a>

## ESPHome 1.17
------

<div style="margin:0 auto; text-align:center">
    <a href="https://esphome.io/changelog/v1.17.0.html" target="_blank">
        <img
            src='/images/blog/2021-05-07-community-highlights/esphome.png'
            alt="ESPHome changelog"
            style='border: 0;box-shadow: none;width:90%;margin-bottom:15px;'
        />
    </a>
</div>

本周 [ESPHome][esphome] 也发布了新版本！🥳

我特别想指出的是新的 [pulse_meter](https://esphome.io/components/sensor/pulse_meter.html)
组件，它非常适合你想通过智能电表上的脉冲 LED 测量所有能耗的情况，或者当你想读取用水量时。

<blockquote class="twitter-tweet"><p lang="en" dir="ltr">The pulse meter component is also what I've used for the hardware I've been working on. I've made a range of improvements since the last time I shared it. Now including a status LED so it's easy to check if it's working. <a href="https://t.co/GwaVZS0HQj">pic.twitter.com/GwaVZS0HQj</a></p>&mdash; Klaas Schoute (@klaasnicolaas) <a href="https://twitter.com/klaasnicolaas/status/1389683162683518979?ref_src=twsrc%5Etfw">May 4, 2021</a></blockquote>

通过结合测量一个时间段内的脉冲数量以及每个脉冲之间的时间，你可以获得更加准确的读数！

## 有下一期的建议吗？
------

你是否见过（或制作过）使用 Home Assistant 实现的令人惊叹、有趣、独特、精彩、鼓舞人心、不寻常或有趣的东西？

[点击这里向我们发送你的社区精选建议](/suggest-community-highlight)。

另外，别忘了通过社交媒体与我们分享你的作品：

- 发推吧！一定要提及 [@home_assistant][twitter]
- 在我们的 [Facebook 群组][facebook-group]上分享
- 发布到我们的 [subreddit][reddit]
- 在 Instagram 上标记 [@homeassistant][instagram]
- 或者通过聊天，在 Discord 的 [#lounge][chat] 给我们留言

下期再见！

[chat]: https://www.home-assistant.io/join-chat
[facebook-group]: https://www.facebook.com/groups/HomeAssistant
[instagram]: https://www.instagram.com/homeassistant
[reddit]: https://www.reddit.com/r/homeassistant
[twitter]: https://www.twitter.com/home_assistant
[blueprints]: https://community.home-assistant.io/c/blueprints-exchange
[community]: https://community.home-assistant.io
[esphome]: https://esphome.io
[week_blueprint]: https://community.home-assistant.io/t/deconz-simple-alarm-control-panel-blueprint/305397
[dashboard]: https://www.reddit.com/r/homeassistant/comments/n4xnp3/i_made_neon_ui_for_my_tablet_does_it_have
