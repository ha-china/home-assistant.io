---
title: "Home Assistant 来到你的车上！"
description: "今天我们正式推出适用于 Android Auto 的 Home Assistant，让你能够控制家中的设备，并导航到任何有位置信息的地点。"
date: 2023-01-20 00:00:00
date_formatted: "January 20, 2023"
comments: true
author: Daniel Shokouhi
categories: Release-Notes
og_image: /images/blog/2023-01-20-android-auto/Companion.png
---
![Companion 截图](/home-assistant/images/blog/2023-01-20-android-auto/Companion.png)

大家好，今天我们想宣布 [Android Auto] 的开发工作已经开始。去年 12 月，Google [发布了] Android Auto 的更新，并终于开始接受 IoT 应用进入 Play 商店。正如你们所猜到的，团队希望立即添加相关功能。快来看看团队已经开始添加的即将推出的新功能吧！

<i>这些功能目前已在[我们的 Beta 渠道]中提供，并将在未来两周内发布到稳定版。</i>

<lite-youtube videoid="Ngnd6vHb2VU" videotitle="Home Assistant Android Auto"></lite-youtube>

![车内截图](/home-assistant/images/blog/2023-01-20-android-auto/android_auto_garage.jpg)

从车载主机启动应用后，你就可以轻松访问车库门、灯光、门锁甚至场景等设备。

![域截图](/home-assistant/images/blog/2023-01-20-android-auto/android_auto_domains.png)

点击某个类别即可查看其实体及状态（实时更新！）。此外还有简单的触控操作，例如出门前打开车库门。

![实体控制截图](/home-assistant/images/blog/2023-01-20-android-auto/android_auto_entity_control.png)

除了选择域之外，你还可以导航到 Home Assistant 中任何具有位置的对象，例如人员、设备或传感器。

![导航截图](/home-assistant/images/blog/2023-01-20-android-auto/android_auto_navigation.png)

我们还添加了一个新的[二进制传感器]，让你可以在身处车内并连接到车载主机时进行自动化。它还有一个额外的属性用于表示连接类型。

![传感器截图](/home-assistant/images/blog/2023-01-20-android-auto/android_auto_sensor.png)


非常感谢 [Jbassett] 和 [jpelgrom] 对新 Android Auto 应用做出的贡献。我们期待这一全新体验能够持续改进。


[JBassett]: https://github.com/JBassett
[jpelgrom]: https://github.com/jpelgrom
[released]: https://developer.android.com/docs/quality-guidelines/car-app-quality?category=iot#dec-22
[Android Auto]: https://www.android.com/auto
[GitHub]: https://github.com/home-assistant/android
[binary sensor]: https://companion.home-assistant.io/docs/core/sensors#android-auto
[our beta channel]: https://play.google.com/apps/testing/io.homeassistant.companion.android
