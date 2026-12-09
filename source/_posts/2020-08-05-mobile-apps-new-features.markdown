---
title: "Home Assistant 伴侣应用：新功能与即将推出的功能"
description: "伴侣应用的新功能及正在开发中的内容"
date: 2020-08-05 00:00:00
date_formatted: "August 5, 2020"
comments: true
author:
  - Daniel Shokouhi
  - Tom Brien
author_twitter: tbrien88
categories: Release-Notes
og_image: /images/blog/2020-08-05-mobile-apps-new-features/Companion-new-upcoming.png
---
大家好，距离上次向大家介绍 Home Assistant Android 和 iOS 伴侣应用的众多精彩功能已经有一段时间了，现在正好来弥补一下，因为有许多令人兴奋的更新。不过在开始之前，iOS 用户请花点时间阅读[这篇博客文章](/home-assistant/blog/2020/07/28/ios-app-migration)，其中包含关于即将到来的一项小改动的重要信息。

## 关于隐私的说明

目前我们使用 Google 的 Firebase 通知服务向您的设备发送通知，同时也用于跟踪崩溃。我们这样做是因为简单：由于 iOS 上通知的工作方式，我们不能使用任意服务器来发送通知，实际上可选的范围相当窄。使用 Firebase 让我们得以保持低成本，Nabu Casa 随后承担了这些费用，因此人们可以免费使用它。然而，许多人对此感到不安，更希望使用不依赖 Google 服务器的应用。我们听到了大家的声音，正在积极考虑迁移到其他服务提供商。虽然这项工作尚未完成，但我们想告诉大家，这正在积极开发中，希望很快就会有更多消息。

## Android 精简版应用

与此相关，我们很高兴地宣布，现在提供一种安装 Android 应用精简版的方式，完全不依赖 Google。这个版本的应用没有位置跟踪或通知功能。我们希望通过提供这个版本，能吸引更多开发者有兴趣为整个应用做出贡献。从 2.1.0 版本开始，您可以在 GitHub 上的[发布](https://github.com/home-assistant/android/releases)页面找到 APK。

## 新功能（大致）

简短的回答是：很多！Android 和 iOS 应用由不同的团队开发，因此虽然功能相似，但并不完全相同，也不遵循共同的路线图。接下来是 Android 的变化，[点击这里跳转到 iOS 的更新](#ios)。

### Android

#### 通知改进

在过去的几个版本中，Android 通知通过新功能和修复得到了极大改进。

从 1.8.0 开始，我们增强了图片通知，不仅支持相对路径（即存储在您的 [`www`](/home-assistant/integrations/http#hosting-files) 文件夹中），还可以使用 [Camera Proxy API](https://developers.home-assistant.io/docs/api/rest/#get-apicamera_proxycameraentity_id) 请求快照。所有身份验证都由应用处理，因此您无需担心。您还可以使用 [click action](https://companion.home-assistant.io/docs/notifications/notifications-basic/#notification-click-actio) 和 [actionable notifications](https://companion.home-assistant.io/docs/notifications/actionable-notifications#building-automations-for-notification-actions) 导航到特定的 lovelace 视图。

从 1.9.0 开始，您现在可以即时创建和删除[通知渠道](https://companion.home-assistant.io/docs/notifications/notifications-basic#notification-channels)。这很有用，您可以创建能够覆盖勿扰设置的渠道，专门用于闹钟等通知，而洗衣完成的通知则可以继续不打扰您。

在 1.10.0 中，我们进一步增强了通知，增加了许多新选项。用户现在可以更改消息的 [LED 颜色](https://companion.home-assistant.io/docs/notifications/notifications-basic#notification-led-color)、[振动模式](https://companion.home-assistant.io/docs/notifications/notifications-basic#notification-vibration-pattern)和[重要性](https://companion.home-assistant.io/docs/notifications/notifications-basic#notification-channel-importance)。这些选项也可以与渠道一起使用，帮助设置默认值，让您进一步区分通知。您现在可以[分组](https://companion.home-assistant.io/docs/notifications/notifications-basic#thread-id-grouping-notifications)通知，帮助整理下拉通知栏。我们还引入了[持久通知](https://companion.home-assistant.io/docs/notifications/notifications-basic#persistent-notification)，这样重要的通知就不能简单地一划而过，您可以将其与 [`sticky`](https://companion.home-assistant.io/docs/notifications/notifications-basic#sticky-notification) 属性配合使用，使通知不会消失。`message` 现在支持 [HTML 格式](https://companion.home-assistant.io/docs/notifications/notifications-basic#notification-message-html-formatting)，因此您可以突出显示重要部分。用户还可以像图片一样提供[图标](https://companion.home-assistant.io/docs/notifications/notifications-basic#notification-icon)。对于不重要的通知，您可以设置[超时](https://companion.home-assistant.io/docs/notifications/notifications-basic#notification-timeout)，在 x 秒后通知会自动消失。

```yaml
automation:
  - alias: "Alarm triggered"
    trigger:
      platform: state
      entity_id: alarm_control_panel.home
      to: triggered
    action:
      service: notify.mobile_app_pixel_4_xl
      data:
        message: "Front alarm <b>triggered</b>"     # some HTML formatting to highlight the alert
        data:
          channel: Alarm             # creates a new channel called Alarm that you can manage from your device
          importance: high           # set the channel importance to high
          ledColor: red              # make the LED flash red for this notification
          vibrationPattern: "100,30,100,30,100,30,200,30,200,30,200,30,100,30,100,30,100"     # SOS vibration pattern
          persistent: true           # set to persistent
          sticky: true               # make sure it doesn't dismiss if selected
          clickAction: /lovelace/alarm    # navigate user to the lovelace alarm view
          icon: /local/alarm.jpg     # relative path to the icon
          color: red                 # set the color of the notification to red
          group: alarm               # the group name to group together notifications
          tag: alarm                 # tag is required in order to remove the persistent notification
```


在上面的自动化示例中，将创建一个名为 `Alarm` 的新渠道，其中包含振动、LED 和重要性的默认设置。此通知还将是持久的，并作为带有标签的分组的一部分，同时带有图标以及其他更改。


#### 传感器

从 1.8.0 开始，我们引入了新的[地理编码传感器](https://companion.home-assistant.io/docs/core/sensors#geocoded-location-sensor)，帮助将您的 GPS 位置转换为实际的街道地址。

<p class='img'>
<img src='/home-assistant/images/blog/2020-08-05-mobile-apps-new-features/geocoded_sensor.png' alt='Screenshot of the Geocoded Sensor'></a>
地理编码传感器的截图。
</p>

电池电量传感器在 1.9.0 中被拆分，新增了[电池状态传感器](https://companion.home-assistant.io/docs/core/sensors#battery-sensors)，让您可以看到设备何时正在 `charging`、`not_charging`、`discharging` 和 `full`。您还可以区分它是 `wireless`、`ac` 还是 `usb`。现在，插入和拔出电源时状态会立即更新，从而实现更快速的自动化。


#### 生物识别

生物识别功能在 1.9.0 中引入，允许用户在不使用应用时锁定应用。启动应用时，您会看到如下所示的锁屏，要求使用指纹或面部来解锁应用。您可以通过访问应用内的应用配置界面来设置此功能。

<p class='img'>
<img src='/home-assistant/images/blog/2020-08-05-mobile-apps-new-features/biometric_unlock.png' alt='Screenshot of Biometric Unlock'></a>
生物识别解锁的截图。
</p>


#### 其他改进

我们还一直在努力改进应用的其他方面：

- 现在有 2 种[小组件](https://companion.home-assistant.io/docs/integrations/android-widgets)可供设置，实体状态是最新添加的。实体状态小组件将显示所选实体的状态和任意属性。它每 30 分钟更新一次，或在点击时更新。服务调用小组件也得到了增强，允许您从有效且可用的服务列表中进行选择，并可以添加该服务可能需要的额外数据字段。
- 在应用配置中，家庭网络 WiFi SSID 选项现在允许用户选择多个 SSID。
- 我们在 WebView 中添加了 Cookie 管理器，允许您保存在[网页卡片](/home-assistant/dashboards/iframe/)中可能使用的网站的 Cookie。
- 添加了更具描述性的 SSL 错误消息，帮助用户解决设置应用时可能遇到的本地问题。
- 设备 ID 现在会随可操作通知的事件数据一起发送。

### iOS

首先，我们要向 Zac（[@zacwest](https://github.com/zacwest)）问好，他加入了 iOS 团队，并在过去几个月中贡献了大量代码。事实上，Zac 在此期间重写了应用的许多底层代码，因此虽然外观看起来几乎一样，但幕后几乎是一个全新的应用！iOS 应用中现在包含的一些功能有：

#### 稳定性

让应用可靠并消除错误是一个重点。您不必再频繁下拉刷新，传感器更新更可靠，编辑动作和通知等内容也不会意外删除它们。

无论是晚上回家时开灯，还是向某人发送您下班离开以及行程需要多长时间的通知，我们知道这是许多人最常使用应用的方式，我们也知道性能并非 100%，而且最近 iOS 版本的变化似乎影响了这一点。为了解决这些问题，我们进行了大量更改（不幸的是，Apple 的 CoreLocation 框架有点像个黑盒子），我们现在在将位置数据发送到 Home Assistant 之前进行合理性检查，检查精度是否可接受，或者一分钟前的更新是否具有更好的精度。当精度不佳时，我们也会尝试获取新的更新。虽然我们仍然使用重大位置变化（例如切换基站）来将应用从后台唤醒，但我们现在会自动丢弃它们提供的数据，并尝试获取精度更高的 GPS 位置。

#### 更强大的通知

通知是与应用交互的更强大的方式之一，现在它们变得更加强大。当您启用了 `stream` 集成时，[摄像头通知](https://companion.home-assistant.io/docs/notifications/dynamic-content)现在将通过 HTTP Live Streaming（HLS）而不是较旧的 MJPEG 标准进行流式传输，为您提供更实时的体验；摄像头通知还会以正确的宽高比显示；您可以为通知的每个动作添加应启动的 URL；相对 URL（如 `/lovelace-tacos/0`）现在将在应用内打开，而不会把您踢到 Safari。

<p class='img'>
<img src='/home-assistant/images/blog/2020-08-05-mobile-apps-new-features/ios-notification-examples.png' alt='Screenshot of new notification example triggers and service calls'></a>
通知的示例触发器和服务调用的截图。
</p>

#### 使用应用时更频繁的传感器更新

许多人要求更频繁地更新传感器。我们的问题是，当应用在后台时，作为 iOS 节省电池工作的一部分，它处于休眠状态。但是，当您正在使用应用时，它应该能够频繁发送数据。您现在可以在打开应用时设置所需的传感器更新频率。可以慢到每小时一次，也可以快到每 20 秒一次！希望这对使用 iPad 作为壁挂式信息亭的人来说是一个巨大的改进。

#### 不再有重复的集成

以前，当您删除并重新安装应用时，您会在 Home Assistant 中得到一个新的 `..._2` 集成，以及一组新的传感器，如 `sensor.freds_iphone_2`。这很麻烦！尤其是对我们出色的 beta 测试人员来说，他们经常在一天内多次经历应用的引导流程以检查错误（谢谢你们！）。现在，应用会向 Home Assistant 注册其唯一 ID，这意味着在大多数情况下，当您重新安装或重新设置应用时，它应该会直接选择并使用旧的集成和实体。

#### 易用性

另一个改进方向是让事情变得更容易一些。您现在可以在应用内配置通知类别和动作时看到示例触发器和服务调用；主题颜色选择应该始终能够生效；您可以调整页面的缩放比例，或在应用保持打开时传感器更新的频率等等！您一定想深入了解[发布说明](https://github.com/home-assistant/iOS/releases)，或者在应用的设置中探索一番。

#### 展望 iOS 14

iOS 14 将带来小组件，毫无疑问这里有巨大的潜力。一个很好的类比是把它们想象成 Apple Watch 的表盘复杂功能；相对静态的显示，可以用多种数据进行更新。随着小组件在未来几个月的开发，我们很希望了解您有兴趣在这里看到哪些信息和显示内容。请在[这个帖子](https://community.home-assistant.io/t/what-kind-of-ios-14-big-sur-widgets-would-you-like-to-see)中告诉我们您的任何想法。

iOS 14 还引入了[本地推送连接](https://developer.apple.com/documentation/networkextension/local_push_connectivity)，它增加了对本地网络上推送通知的支持，无需经过云端。与严重警报一样，这需要 Apple 的明确批准，但我们对于改善您的船只和房车使用体验充满希望！

## 就到这里，差不多

哇，感谢您一路读到这里！您所读到的一切，如果没有一个非常敬业的志愿者团队是不可能实现的。除了上面的亮点之外，我们还修复了大量错误，并在各个方面进行了其他改进。感谢 Android 方面的 [JBassett](https://github.com/JBassett)、[KBerstene](https://github.com/KBerstene)、[chriss158](https://github.com/chriss158)、[timmmeeeh](https://github.com/timmmeeeh)、[timmoo001](https://github.com/timmoo001)、[craftykoala](https://github.com/craftykoala)、[jeroenseegers](https://github.com/jeroenseegers)、[yoxjames](https://github.com/yoxjames) 和 [neopilou](https://github.com/neopilou)，以及 iOS 方面的 [robbiet480](https://www.github.com/robbiet480) 和 [zacwest](https://www.github.com/zacwest)。

最后两件事：首先提醒您，您可以在[它们的专属网站](https://companion.home-assistant.io)上找到我们应用的完整文档。其次，既然您是那种会读完整篇博客文章的人（再次干得漂亮！），您可能正是我们应用的完美 beta 测试人员，如果您认为自己可以帮忙，可以在[这里](https://play.google.com/apps/testing/io.homeassistant.companion.android)注册 Android 应用，或在[这里](https://companion.home-assistant.io/app/ios/beta)注册 iOS 应用。
