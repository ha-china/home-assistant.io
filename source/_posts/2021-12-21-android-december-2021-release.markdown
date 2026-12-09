---
title: "Android 2021.12: Wear OS Beta!"
description: "Wear OS Beta、即时更新小组件及更多内容！"
date: 2021-12-20 00:00:00
date_formatted: "December 20, 2021"
comments: true
author: Daniel Shokouhi
categories: Release-Notes
og_image: /images/blog/2021-12-21-android-december-2021/Companion.png
---
![Android 应用截图](/home-assistant/images/blog/2021-12-21-android-december-2021/Companion.png)

大家好！2021 年 12 月的 Android 版本发布时间到了。距离上一次 Android 发布已经有一段时间了，因为团队一直忙于开发许多全新且令人兴奋的功能。首先我们想宣布，现在有了 Wear OS 应用，你可以在 Play Store 中与今天的手机应用一同找到它！

<a href="https://play.google.com/store/apps/details?id=io.homeassistant.companion.android&amp;pcampaignid=pcampaignidMKT-Other-global-all-co-prtnr-py-PartBadge-Mar2515-1&amp;pcampaignid=pcampaignidMKT-Other-global-all-co-prtnr-py-PartBadge-Mar2515-1" style="display:inline-block"><img width="200" class="download-badge" alt="Get it on Google Play" src="https://play.google.com/intl/en_us/badges/static/images/badges/en_badge_web_generic.png" style='box-shadow:none;border:0'></a>

## Wear OS Beta

过去几个月里，Android 仓库迎来了许多新贡献者，他们带来了非常出色的工作成果。现在 Play Store 中已经发布了 Wear OS Beta 应用！非常感谢 [leroyboerefijn]、[dshokouhi]、[JBassett]、[Kisty]、[apo-mak]、[SkechyWolf] 和 [HunterX86] 的辛勤付出！我们做了大量工作来在手机和手表之间共享代码库，因为我们希望手表也能拥有独立的使用体验，以防你不在手机附近。该应用将在未来几个月内保持 Beta 状态，但我们认为它目前的状态已经可以供大家使用了。我们决定暂时保留 Beta 标签的原因是还有更多工作要做，而且一些正在使用的底层库尚未发布稳定版本。

![手腕上 Wear OS 的截图](/home-assistant/images/blog/2021-12-21-android-december-2021/wear.jpg)

从今天起，你可以直接在手表上登录该应用，也可以打开手机应用，前往"应用配置"，使用新增的 Wear OS 设置部分进行登录！登录后，在我们准备你的实体时会看到一个简短的加载画面。为了避免一些加载延迟，我们提供了"收藏"功能，允许你将最常用的实体添加到应用顶部，以便快速便捷地访问。你可以在手表应用的设置界面中添加/移除这些实体，也可以在手机应用中添加/移除并调整它们的顺序。我们强烈建议设置你的收藏实体，因为它们在加载过程中也可用。

<p class='img'>
<img src='/home-assistant/images/blog/2021-12-21-android-december-2021/wear_home.png' alt='Screenshot of Wear OS Home Screen'>
Wear OS 主屏幕截图
</p>

Wear OS 应用还提供了一个磁贴（tile），让你无需打开应用即可更快地执行或切换设备。你可以在应用的设置部分选择最多 7 个实体进行切换或执行。我们建议使用自定义 MDI 图标来轻松区分你的实体，因为默认图标会让你难以分辨并排放置的两个灯。

<p class='img'>
<img src='/home-assistant/images/blog/2021-12-21-android-december-2021/wear_tile.png' alt='Screenshot of Wear OS Tile'>
Wear OS 磁贴截图
</p>

我们还添加了对传感器的初步支持！登录后，默认的电池传感器将注册到你的 Home Assistant 服务器中。应用会等待网络连接后再提供更新，因此你不必担心它会持续保持连接。很快我们将考虑添加一个界面来启用/禁用传感器，同时评估所有现有的手机传感器并尽可能添加更多传感器！

需要注意的一点是，为了确保某些功能按预期工作，手机和手表必须保持相同的版本。欢迎[加入 Beta 测试]，通过发现漏洞和提交功能请求来帮助开发！请留意 Wear OS 应用的未来更新！

<p class='img'>
<img src='/home-assistant/images/blog/2021-12-21-android-december-2021/phone_wear.png' alt='Screenshot of Wear OS Settings in Phone app'>
手机应用中 Wear OS 设置的截图
</p>

## Websockets 与即时小组件更新

本次发布中，两个应用都加入了一个非常重大的内部功能，那就是引入了 websockets！Websockets 是 Home Assistant 提供的众多 API 之一。借助这个新 API，应用现在可以做一些很酷的事情，比如注册实体更新以实现即时小组件！之前的版本依赖 Home Assistant REST API 来执行诸如获取实体状态或调用服务之类的操作。现在有了 websockets，应用不再需要按需轮询服务器请求实体更新，而是可以持续接收实体更新流。这使我们能够让你的小组件保持最新的状态或模板，也让我们能够保持 Android 电源菜单的实时更新。Wear OS 应用也从中受益，主屏幕可以实现即时更新。

<p class='img'>
<img src='/home-assistant/images/blog/2021-12-21-android-december-2021/instant_updates.gif' alt='GIF of instant updates'>
即时更新的 GIF
</p>

在 websockets 方面还有很多工作要做，但好消息是基础已经打好，更多开发者可以前来使用这个 API。我们已经看到了一些关注和 PR，因此我预计这个功能会随着时间不断改进！非常感谢 [JBassett] 完成了这项工作！


## 主题与界面更新

在本次发布中，我们对应用的整体主题进行了大量修改，以更好地契合 Home Assistant 前端主题的设计。状态栏和导航栏现在会与你选择的主题保持一致。整体加载体验也得到了一些改进，更接近浏览器的加载体验。感谢 [LasseRosenow] 在这方面的辛勤付出！

随着 [Jetpack Compose] 的发布，我们决定开始将所有界面元素迁移到 Compose。如果你熟悉 Android 开发，你会记得界面总是用 XML 构建，然后在 activity/fragment 中引用。现在有了 Compose，不再需要 XML，构建强大的界面变得轻而易举。我们发现这些新库非常易于使用，它还让我们得以改进内部架构，为新的和即将推出的功能提供便利。

在手机应用中，整个引导流程已用 Compose 重写，包括一个全新的欢迎界面，帮助初次使用的用户了解 Home Assistant 的核心内容。通知历史中的通知详情页面也进行了 Compose 更新。Wear OS 主屏幕实际上也是用 Compose 构建的，包括手机应用中新增的设置界面。

<p class='img'>
<img src='/home-assistant/images/blog/2021-12-21-android-december-2021/welcome.png' alt='Screenshot of welcome screen'>
欢迎界面截图
</p>

## 其他变更

自上次更新以来变更太多，无法列出所有其他酷炫的新功能，但以下是一些值得欢迎的改进列表：

-  由 [dshokouhi] 添加的用于报告[高精度模式]状态的新传感器
-  由 [dshokouhi] 添加的用于更改[状态栏图标]以及为任意通知[仅提醒一次]的新通知参数
-  由 [dshokouhi] 和 [skynetua] 添加的保持屏幕常亮和自动播放视频的新 [WebView] 设置
-  由 [skynetua] 添加的保持屏幕常亮的新[通知命令]
-  由 [mvn23] 更新的通知命令，支持在 extras 中接受 URL 编码
-  由 [Alfiegerner] 和 [amadeo-alex] 改进的 [BLE Transmitter] 功率输出和广播模式
-  由 [dshokouhi] 将快速设置磁贴上限从 5 个增加到 12 个
-  由 [dshokouhi] 添加的对 Android 12 的支持
-  由 [jannis3005] 更新的媒体播放器小组件设计

<p class='img'>
<img src='/home-assistant/images/blog/2021-12-21-android-december-2021/media_player.png' alt='Screenshot of Media Player Widget'>
媒体播放器小组件截图
</p>

-  由 [duncf] 添加的对基于 cookie 的身份验证的支持
-  新增始终优先尝试内部 URL 的设置。这对喜欢关闭位置功能的人很有帮助，由 [dshokouhi] 提供
-  由 [dshokouhi] 添加的对传感器中实体类别和状态类别的支持


非常感谢所有参与其中的人。请继续提交漏洞报告和功能请求！请务必观看 State of the Open Home 演讲，了解 2022 年的展望以及上述部分功能的现场演示！

<lite-youtube videoid="6ZMXE5PXPqU" videotitle="State of the Open Home 2021" videoStartAt="9291" posterquality="maxresdefault"></lite-youtube>

## 更新日志

- 2021.5.1 - https://github.com/home-assistant/android/releases/tag/2021.5.1
- 2021.6.2 - https://github.com/home-assistant/android/releases/tag/2021.6.2
- 2021.9.0 - https://github.com/home-assistant/android/releases/tag/2021.9.0
- 2021.10.0 - https://github.com/home-assistant/android/releases/tag/2021.10.0
- 2021.12.0 - https://github.com/home-assistant/android/releases/tag/2021.12.0
- 2021.12.1 - https://github.com/home-assistant/android/releases/tag/2021.12.1

[leroyboerefijn]: https://github.com/leroyboerefijn
[dshokouhi]: https://github.com/dshokouhi
[JBassett]: https://github.com/JBassett
[Kisty]: https://github.com/Kisty
[apo-mak]: https://github.com/apo-mak
[SkechyWolf]: https://github.com/SkechyWolf
[HunterX86]: https://github.com/HunterX86
[LasseRosenow]: https://github.com/LasseRosenow
[jannis3005]: https://github.com/jannis3005
[mvn23]: https://github.com/mvn23
[Alfiegerner]: https://github.com/Alfiegerner
[amadeo-alex]: https://github.com/amadeo-alex
[duncf]: https://github.com/duncf
[skynetua]: https://github.com/skynetua
[High Accuracy Mode]: https://companion.home-assistant.io/docs/core/sensors#high-accuracy-mode
[Status Bar Icon]: https://companion.home-assistant.io/docs/notifications/notifications-basic#notification-status-bar-icon
[alert once]: https://companion.home-assistant.io/docs/notifications/notifications-basic#alert-once
[WebView]: https://companion.home-assistant.io/docs/integrations/android-webview
[notification command]: https://companion.home-assistant.io/docs/notifications/notification-commands
[BLE Transmitter]: https://companion.home-assistant.io/docs/core/sensors#bluetooth-sensors
[Jetpack Compose]: https://android-developers.googleblog.com/2021/07/jetpack-compose-announcement.html
[join the beta]: https://play.google.com/apps/testing/io.homeassistant.companion.android
