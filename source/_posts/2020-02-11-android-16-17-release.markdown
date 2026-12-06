---
layout: post
title: "Home Assistant Companion for Android 1.6 and 1.7"
description: "Today we're releasing a big update for our Android companion app including actionable notifications, requesting location updates, sensors and more"
date: 2020-02-11 00:00:00
date_formatted: "February 11, 2020"
author: Robbie Trencheny
author_twitter: robbie
comments: true
categories: Release-Notes
og_image: /images/blog/2020-02-android-16-17-release/garage.png
---
在过去的一周里，我们为 Home Assistant Companion for Android 发布了一些非常棒的新功能和改进。我想借此机会介绍一下我们在 1.6 和 1.7 版本中引入的一些新内容。

## 可操作的通知

现在您可以动态定义要附加到通知的操作按钮。当您点击其中一个按钮时，会向 Home Assistant 触发一个事件，以便您根据所选择的按钮采取相应的操作。

下面是一个示例，在车库门打开 30 分钟后询问用户是否要关闭车库门：

```yaml
automation:
  - alias: "Notify apps when the garage door opens"
    trigger:
      platform: state
      entity_id: cover.garage_door
      from: "closed"
      to: "open"
      for: ‘0:30:00’
    action:
      service: notify.mobile_app_robbies_pixel_5
      data:
        message: "The garage has been left open"
        data:
          image: https://www.home-assistant.io/images/merchandise/shirt-frontpage.png
          actions:
            - action: "close_garage" # The key you are sending for the event
              title: "Close Garage Door" # The button title

  - alias: "Close the garage when notification action is tapped"
    trigger:
      platform: event
      event_type: mobile_app_notification_action
      event_data:
        action: close_garage
    action:
      service: cover.close_cover
      target:
        entity_id: cover.garage_door
```

添加这些自动化之后，只要您的车库门保持打开 30 分钟，您的设备就会收到如下所示的通知：

![显示打开的车库门的通知](/images/blog/2020-02-android-16-17-release/garage.png)

当您按下"关闭车库"按钮时……您的车库门就会关闭！

我们计划在接下来的几个版本中继续扩展通知功能，以逐步对齐 iOS 应用中已有的功能。这包括向 Home Assistant 回传文本以及紧急警报等功能。

## 通过通知请求位置更新

您现在可以发送一条仅包含消息 `request_location_update` 的通知，一旦它到达您的设备，设备就会在 Home Assistant 中更新其当前位置。不过请谨慎使用此功能，因为它可能会消耗大量电量。

## 传感器

1.7 版本的新功能中，我们为应用添加了首批传感器。目前，您可以看到以下新传感器：

- 电池电量百分比
- 电池状态
- 当前 Wi-Fi 网络信息

我们计划在不久的将来继续扩展传感器，添加诸如蜂窝网络状态等更多内容。

## 文档

感谢几位热心的志愿者和一次冲刺，[我们的文档网站焕然一新](https://companion.home-assistant.io/)。它使用了最新版本的 [Docusaurus](https://docusaurus.io/)，这意味着它不仅换了新外观，还支持深色模式。看起来舒服多了！

除了工具更新之外，我们还开始记录 Android 和 iOS 之间的差异。请留意 Android 和 Apple 的标志，以标明哪些功能在哪个平台上可用。

随着时间的推移，我们计划在功能以及与 Home Assistant 交互的方式方面，尽可能让 Android 和 iOS 保持一致。让两个平台能够以相同的方式使用，这样同时使用两个平台或在不同平台之间切换的用户无需任何修改即可使用。

## 结语

除了上述亮点之外，我们还修复了数量可观的错误。感谢 [JBassett](https://github.com/JBassett)、[KBerstene](https://github.com/KBerstene)、[quthla](https://github.com/quthla) 和 [neopilou](https://github.com/neopilou) 为以上所有工作付出的努力。

享受新版本吧！如果您喜欢这个应用，别忘了给它评分，这将帮助其他用户发现这个应用。

<a href="https://play.google.com/store/apps/details?id=io.homeassistant.companion.android"><img alt="Get it on Google Play" src="https://play.google.com/intl/en_gb/badges/static/images/badges/en_badge_web_generic.png" width="155" style='border: 0;box-shadow: none;'></a>
