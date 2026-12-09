---
title: "Android Companion 2022.2：本地推送通知！"
description: "本地推送通知、应用内更新日志以及更多！"
date: 2022-02-11 00:00:00
date_formatted: "February 11, 2022"
comments: true
author: Daniel Shokouhi
categories: Release-Notes
og_image: /images/blog/2022-02-android/Companion.png
---
![Companion 截图](/home-assistant/images/blog/2022-02-android/Companion.png)

大家好！又到了 Android 新版本发布的时候，我们非常高兴能推出这个版本。本次更新为应用的所有版本带来了大量改动，包括 Wear OS 和 Quest 设备。

## 不向后兼容的更改

本月是一个相当大的版本，包含许多改动。其中一些改动在您更新应用后就会立刻显现，所以我们先来介绍这些。

### 本地推送通知

我们要介绍的第一项重大改动是[本地推送通知]。在此版本之前，所有通知都通过 Google 路由。现在，如果您设置了远程访问，通知可以直接从您的 Home Assistant 服务器发送。这些通知不计入速率限制，并且每次都会立即显示在设备上。

<!--more-->

那么破坏性的改动是什么呢？应用需要通过 WebSocket 与您的 Home Assistant 服务器建立并保持持续连接。为此，我们必须创建一个常驻通知，这可能会让一些用户感到不适。

常驻通知让 Android 知道应用有重要的持续运行任务，我们不希望后台进程被停止。这个通知的用途与我们的 Sensor Worker 完全相同，后者允许应用在后台继续发送传感器更新。与 Sensor Worker 一样，我们的 WebSocket 通知也有自己的通知渠道，让您可以自定义其外观。您可以随意最小化（或静音）此通知，以隐藏状态栏中的图标。

您也可以决定关闭该渠道。虽然没有任何东西阻止您关闭它，但如果您遇到连接问题，系统会要求您重新开启该渠道。

![WebSocket 设置截图](/home-assistant/images/blog/2022-02-android/websocket_setting.png)

常驻通知将包含一个可操作的按钮，可直接带您进入设置页面。在这里您可以调整持久连接的行为并修改通知渠道。只有在与服务器保持活动连接时，常驻通知才会存在。

如果您使用的是应用的[精简版]，默认持久连接将设置为"始终"，因为这是应用从服务器接收通知的唯一方式。否则，默认设置为"从不"，应用将继续从 Firebase 接收通知。如果您使用的是精简版，则需要 Home Assistant Core 2022.2 或更高版本才能使用此功能。

我们收到了用户的不同反馈：有些人没有注意到电池使用方面有太大变化，而另一些人则注意到了明显的差异。请根据您的使用情况和对该功能的需求自由调整设置。我们的一些开发者选择将选项保持为"始终"，并且没有注意到电池使用有太大变化。就我个人而言，我将其保持为"始终"，并且无需改变我的日常充电习惯就能享受此功能，您的体验可能会有所不同。

非常感谢 [JBassett] 发起这项功能，并努力解决所有报告的测试版问题！感谢 [jpelgrom]、[SkechyWolf] 和 [dshokouhi] 帮助完善用户体验。

### 传感器更改

此版本中其余不向后兼容的更改与应用所有版本提供的 2 个传感器有关。

-  [勿扰传感器] - 在运行 Android 5 或更低版本的设备上不再可用。该传感器此前提供给所有受支持的 Android 版本，现已更新为使用官方 Android API 而非未公开的 API。该 Android API 仅在运行 Android 6+ 的设备上可用。较旧的设备将不再在"管理传感器"界面中看到此传感器。
-  [最近使用的应用传感器] - 此传感器之前以应用标签作为其状态。我们意识到这并不总是唯一的，多个应用可能具有完全相同的名称。状态已更改为报告保证唯一的包 ID。应用名称现在作为属性提供。

## 应用内更新日志

此版本的下一个功能在更新后也会立刻显现，因为所有用户在更新后打开应用时都会看到更新日志。此更新日志仅在应用收到更新后显示。根据测试版发布计划，有些用户可能每月只看到一次，而另一些用户可能每周都会看到。更新日志也可以在 Companion App 下访问。

![更新日志截图](/home-assistant/images/blog/2022-02-android/changelog.png)

更新日志提示将由应用的贡献者维护，因为我们认为显示 GitHub 提交信息对用户并不友好。这使我们能够向所有用户突出上述不向后兼容的更改，让他们今后不再遇到意外。感谢 [dshokouhi] 添加此功能。

## Wear OS 更新

Wear OS 应用在每个版本中都在不断增长更多功能，本月我们带来了一些受欢迎的新增内容！

-  破坏性更改：本版本中 Wear OS 应用有一项破坏性更改，即从主屏幕隐藏非主要实体。如果您将它们添加为[收藏]，这些实体仍然可以访问，也可以在"所有实体"界面中找到。此更改是为了与 Home Assistant 前端自动生成的仪表盘的行为保持一致，感谢 [jpelgrom]。
-  [leroyboerefijn] 添加了一个新的磁贴，允许您在磁贴中渲染任何模板。您需要使用手机应用来设置模板磁贴，因为 Wear OS 键盘缺少模板所需的一些重要按键。您还可以在设置中设置磁贴的刷新间隔。

![模板磁贴截图](/home-assistant/images/blog/2022-02-android/template_tile.png)

-  登录手表时现在支持多因素认证，感谢 [jpelgrom]
-  添加了区域功能，允许您按所选区域查看实体，感谢 [jpelgrom]
-  快捷方式磁贴得到了增强，可以在图标周围显示实体的友好名称。如果您没有将实体图标更改为自定义图标，您会想要启用此功能。请在设置界面中查找并启用此功能，感谢 [leroyboerefijn]。
-  Wear OS 登录界面添加了一个新的"在手机上登录"按钮，这样您就不必在小屏幕上输入那些冗长的密码了。感谢 [jpelgrom]

![在手机上登录截图](/home-assistant/images/blog/2022-02-android/sign_in_on_phone.png)

-  [jpelgrom] 为 Wear OS 应用添加了 `button`、`cover`、`fan` 和 `input_button` 域

## 其他更改

-  [SkechyWolf] 为 Quest 设备添加了一个新的[使用中传感器]。这个新传感器仅在用户佩戴头显时才会开启。它比之前针对此用例提到的交互式传感器更精确一些。
-  [设备控制]已更新，添加了对 `button` 和 `input_button` 域的支持。`climate` 域针对支持的 HVAC 模式和正确的温度增量进行了增强。长按磁贴时弹出的"更多信息"弹窗现在更加可靠。感谢 [jpelgrom] 的这些改进。
-  [dshokouhi] 和 [jpelgrom] 合作从精简版中移除了更多 Google 服务依赖
-  [dshokouhi] 添加了一个新的设置页面，让用户可以轻松找到应用的通知渠道设置
-  [dshokouhi] 和 [jpelgrom] 更新了"管理小组件"页面，采用了基于 Jetpack Compose 的新设计。现在，如果设备支持，还可以从设置页面将小组件添加到主屏幕。

![添加小组件截图](/home-assistant/images/blog/2022-02-android/add_widget.png)

-  [dshokouhi] 添加了一个用于[更新传感器]的通知命令
-  [dshokouhi] 基于 Jetpack Compose 对"管理快捷方式"和"管理磁贴"页面进行了设计更新
-  [moritzgloeckl] 更新了 `command_activity` 和 `command_broadcast_intent` 的通知命令，以支持更多类型的 intent extras
-  [WiFi 状态传感器]现在可以在之前没有即时更新的设备上接收即时更新，感谢 [dshokouhi]
-  [JBassett] 现在可以直接从 GitHub 更新 Google Play 商店列表
-  Home Assistant 前端现在支持下载，感谢 [jpelgrom]
-  [jpelgrom] 为[快速设置]添加了 `button` 和 `input_button` 域支持

特别感谢所有其他为修复错误以及对代码库进行各种底层改进做出贡献的人。感谢 [NotWoods]、[joostlek] 和 [chriss158]。一如既往，请记得在 GitHub 上提交您的功能请求和错误报告。

## 更新日志

- 2022.2.0 - https://github.com/home-assistant/android/releases/tag/2022.2.0
- 2022.2.1 - https://github.com/home-assistant/android/releases/tag/2022.2.1


[dshokouhi]: https://github.com/dshokouhi
[JBassett]: https://github.com/JBassett
[SkechyWolf]: https://github.com/SkechyWolf
[jpelgrom]: https://github.com/jpelgrom
[NotWoods]: https://github.com/NotWoods
[joostlek]: https://github.com/joostlek
[chriss158]: https://github.com/chriss158
[leroyboerefijn]: https://github.com/leroyboerefijn
[moritzgloeckl]: https://github.com/moritzgloeckl
[announced]: https://blogs.windows.com/windows-insider/2021/10/20/introducing-android-apps-on-windows-11-to-windows-insiders/
[Last Used App]: https://companion.home-assistant.io/docs/core/sensors#last-used-app-sensor
[minimal version]: https://companion.home-assistant.io/docs/core/android-flavors
[Firebase]: https://companion.home-assistant.io/docs/notifications/notification-details
[Local Push Notifications]: https://companion.home-assistant.io/docs/notifications/notification-local
[Last Used App Sensor]: https://companion.home-assistant.io/docs/core/sensors#last-used-app-sensor
[Do Not Disturb Sensor]: https://companion.home-assistant.io/docs/core/sensors#do-not-disturb-sensor
[In Use sensor]: https://companion.home-assistant.io/docs/oculus-quest/#sensor-list
[Device controls]: https://companion.home-assistant.io/docs/integrations/android-power-menu
[quick settings]: https://companion.home-assistant.io/docs/integrations/android-quick-settings
[WiFi state sensor]: https://companion.home-assistant.io/docs/core/sensors#connection-type-sensor
[update sensors]: https://companion.home-assistant.io/docs/notifications/notification-commands#update-sensors
[favorite]: https://companion.home-assistant.io/docs/wear-os/#favorites
