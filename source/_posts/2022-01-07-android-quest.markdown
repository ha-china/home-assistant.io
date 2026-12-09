---
title: "Oculus Quest 遇见智能家居！"
description: "根据你使用 Quest 的方式，实现家居自动化！"
date: 2022-01-07 00:00:00
date_formatted: "January 07, 2022"
comments: true
author: Daniel Shokouhi
categories: Release-Notes
og_image: /images/blog/2022-01-android/quest_sensors.png
---
![Android 应用截图](/home-assistant/images/blog/2022-01-android/quest_sensors.png)

大家好！我们希望大家在新年和假期里与家人度过了一段美好时光！刚过去的这个假期里出现了不少很酷的玩具。对我们来说，酷的玩具意味着更多可以折腾的东西。今年最受欢迎的礼物之一无疑是 Oculus Quest，说实话，它怎么会不受欢迎呢？

自然而然地，在开发 Android 应用的过程中，我们中有人好奇这款应用在这样的设备上表现如何？嗯，它实际上运行得相当不错，而且你今天就可以开始基于你的使用情况构建自动化了！

<a href="https://sidequestvr.com/app/6427/home-assistant" style="display:inline-block"><img width="200" class="download-badge" alt="Get it on SideQuest" src="https://sidequestvr.com/assets/images/branding/Get-it-on-SIDEQUEST.png" style='box-shadow:none;border:0'></a>


## Home Assistant 中的 Oculus Quest 数据

Home Assistant Companion for Quest 让你可以在 Home Assistant 中访问超过 40 个关于头显的数据点。例如，我们的[交互传感器]会在屏幕亮起时立即更新，这意味着你正佩戴着头显。这让你可以确保灯光足够亮，以便玩 VR。

有没有玩到头显没电，然后干等着它充电？使用电池传感器，你可以在头显充满电、准备好开始下一局时收到通知。

玩游戏时在后台播放音乐？可以根据 Quest 麦克风是否静音来自动化你的媒体播放器音量。

这不仅仅是关于自动化。你可以在 Quest 上（以 2D 方式）打开 Home Assistant 界面，查看是谁按了门铃。如果你的门铃支持对讲，你甚至可以回话！

我们才刚刚起步。一如既往，我们的用户非常擅长发现我们甚至没有考虑到的独特用例。所以，赶紧用 Sidequest [设置好你的设备]，[安装应用]，今天就开始自动化吧！

![Quest 上的应用截图](/home-assistant/images/blog/2022-01-android/app_on_quest.png)

<!--more-->

## 你好，Sidequest！

等等，Sidequest 是什么？Sidequest 是 Oculus Quest 的第三方应用商店。

用 VR 术语来说，我们的应用是一个"2D 应用"。官方 Oculus Quest 商店直到最近才开始允许 2D 应用上架，而我们仍在开发一个符合其要求的版本。所以在等待期间，我们想先发布一些东西，以便获得关于你如何使用它来自动化的反馈。

Sidequest 上的应用是 Home Assistant Companion Android 应用的[精简版本]。虽然 Quest 运行的是 Android，但它没有 Google 服务。这意味着没有小部件、没有快捷方式，也不支持标准通知。

## Android 的 2022.1 版本发布

我们不能只发这样一篇帖子而无视前几天刚发布的手机应用新版本，对吧？！虽然 2022.1 版本可能不像 2021.12 那样内容满满，但我们仍然有一些不错的功能要介绍。

-  由 [zmarties] 添加了一个新传感器，用于判断你设备的[工作配置文件]是否处于活动状态。该传感器会在检测到状态变化时立即更新，让你可以基于配置文件的活动状态创建独特的自动化。
-  [dshokouhi] 添加了一个新传感器，让你可以查看[最近使用的应用]是什么。将这个新传感器与 Quest 结合使用，你就可以根据当前正在玩的游戏创建特定的自动化！

![最近使用的应用截图](/home-assistant/images/blog/2022-01-android/last_used_app.png)

-  [jpelgrom] 一直在改进我们的 WebSocket 实现，最终将区域引入了应用。设备控制是第一个获得区域支持的功能，因此你可以轻松地从区域中添加实体。区域名称也会显示在设备控制按钮本身上。请留意应用其他部分即将推出的更多区域支持，这将使查找实体变得更加容易。
-  [JBassett] 也在 WebSocket 实现上取得了更多进展，带来了更好的错误处理，以防止应用崩溃并产生大量不必要的错误。
-  对于 Wear OS 应用，[SkechyWolf] 添加了对返回键的支持，使其能够正常工作并退出应用。

非常感谢我们所有的贡献者和用户带来的出色功能以及宝贵的反馈和错误报告。我们期待在 2022 年进一步改进 Android 应用！一如既往，请记得在 GitHub 上提交你的功能请求和错误报告。

## 更新日志

- 2022.1.1 - https://github.com/home-assistant/android/releases/tag/2022.1.1


[zmarties]: https://github.com/zmarties
[dshokouhi]: https://github.com/dshokouhi
[JBassett]: https://github.com/JBassett
[SkechyWolf]: https://github.com/SkechyWolf
[jpelgrom]: https://github.com/jpelgrom
[set up with Sidequest]: https://sidequestvr.com/setup-howto
[install the app]: https://sidequestvr.com/app/6427/home-assistant
[work profile]: https://companion.home-assistant.io/docs/core/sensors#work-profile-sensor
[Last Used App]: https://companion.home-assistant.io/docs/core/sensors#last-used-app-sensor
[minimal version]: https://companion.home-assistant.io/docs/core/android-flavors
[interactive sensor]: https://companion.home-assistant.io/docs/core/sensors#interactive-sensor
[good lighting]: https://support.oculus.com/articles/headsets-and-accessories/using-your-headset/turn-off-tracking/
