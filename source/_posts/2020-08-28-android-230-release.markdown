---
title: "Home Assistant Android 伴侣应用：新功能"
description: "Home Assistant Android 伴侣应用 2.3.0 版本的新功能"
date: 2020-08-28 00:00:00
date_formatted: "August 28, 2020"
comments: true
author: Daniel Shokouhi
categories: Release-Notes
og_image: /images/blog/2020-08-28-android-230-release/Companion.png
---
嘿，大家好！距离我们上次更新移动应用的消息已经很久了，是时候给大家带来更多更新了！这次我们将重点介绍 Android 应用的新功能。期间发布了几个版本，所以我们将涵盖直到刚刚发布到 Google Play 商店的 2.3.0 版本为止的所有新内容。

## 管理传感器

从 2.2.0 版本开始，在应用配置（App Configuration）下新增了一个管理传感器（Manage Sensors）界面。用户现在可以禁用不想要的传感器，同时继续接收他们关心的传感器的更新。这包括关闭地理编码传感器，同时保持位置追踪开启。顺便说一下，以前位于应用配置中的两个位置开关现在也移到了这个新界面中。你还可以看到最近发送到 Home Assistant 实例的实时数据，以及属性和其他传感器详情。

<p class='img'>
<img src='/home-assistant/images/blog/2020-08-28-android-230-release/manage_sensors.png' alt='Screenshot of Manage Sensors'></a>
管理传感器界面截图。
</p>

<p class='img'>
<img src='/home-assistant/images/blog/2020-08-28-android-230-release/sensor_management.png' alt='Screenshot of Sensor Management'></a>
传感器管理界面截图。
</p>

## 新传感器

自上次交流以来，我们添加了相当多的传感器，以下是新增内容。其中一些传感器会在特定状态变化时更新 Home Assistant 实例中的状态。下面列出的所有传感器也会在正常的 15 分钟更新间隔内更新。要了解每个传感器的更多详细信息，请查看[文档](https://companion.home-assistant.io/docs/core/sensors)。

仅适用于 Google Play 商店版本：

- 活动

适用于所有用户：

- 音频
- 蓝牙
- 请勿打扰
- 上次重启
- 光线
- 电话
- 气压
- 接近
- 下一个闹钟
- SIM 1 和 2
- 步数
- 存储

## 传感器增强

除了上述所有新传感器之外，我们还对现有传感器进行了一些改进。电池状态传感器现在将电池健康状况作为属性包含在内，并且在插入电源几秒后会发出第二次更新调用，以便更快地更新状态。WiFi 连接传感器也进行了更新，当检测到任何网络变化时，状态和某些属性会随之更新。这一状态变化还意味着，如果你有多个接入点，你将能够实时看到设备的切换。

## NFC

应用现在支持读取和写入 NFC 标签，因此你可以基于扫描标签来构建自动化。此功能需要 Home Assistant Core 0.114+。请注意，某些手机需要先解锁才能读取标签。有关其工作原理的更多详细信息，请参阅[文档](https://companion.home-assistant.io/docs/integrations/universal-links)。

<p class='img'>
<img src='/home-assistant/images/blog/2020-08-28-android-230-release/nfc.png' alt='Screenshot of NFC'></a>
NFC 界面截图。
</p>

## 模板小部件

我们添加了一个新小部件，让用户可以完全掌控创建包含几乎任何所需数据的模板小部件！用户在构建模板时可以实时看到模板的渲染效果。我个人建议先在桌面上构建模板，因为在手机或平板上操作会感觉有些繁琐。此小部件每 15 分钟更新一次，或在被点击时更新。

<p class='img'>
<img src='/home-assistant/images/blog/2020-08-28-android-230-release/template_widget.png' alt='Screenshot of the Template Widget'></a>
模板小部件截图。
</p>


## 主题

你现在可以独立于设备主题来设置应用的主题。这对于喜欢设备使用深色主题、但 Home Assistant 使用浅色主题的用户非常有用。除了这一变化之外，我们还对主题进行了其他一些修复。

<p class='img'>
<img src='/home-assistant/images/blog/2020-08-28-android-230-release/app_theme.png' alt='Screenshot of App Theme selection'></a>
应用主题选择截图。
</p>

## 其他改进

- 新增了对 H265 视频的支持
- 实体状态小部件得到增强，支持多个属性和自定义分隔符
- 小部件整体得到增强，支持 material 图标
- 通知现在可以使用 `:smiley:`，就像在 Discord 中那样
- 各方面的诸多修复

特别感谢 [chriss158](https://github.com/chriss158)、[colincachia](https://github.com/colincachia)、[David-Development](https://github.com/David-Development)、[JBassett](https://github.com/JBassett)、[klejejs](https://github.com/klejejs)、[noam148](https://github.com/noam148)、[skynetua](https://github.com/skynetua) 和 [uvjustin](https://github.com/uvjustin) 的所有贡献。请继续[提交](https://github.com/home-assistant/android/issues/new/choose)错误报告和功能请求，我们很快会再聊！
