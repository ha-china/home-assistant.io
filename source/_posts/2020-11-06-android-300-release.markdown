---
title: "Home Assistant Companion Android 应用 3.0.0 版本发布"
description: "Home Assistant Companion Android 应用 3.0.0 的新功能"
date: 2020-11-06 00:00:00
date_formatted: "November 6, 2020"
comments: true
author: Daniel Shokouhi
categories: Release-Notes
og_image: /images/blog/2020-11-06-android-300-release/Companion.png
---
大家好，距离上次交流已经有一段时间了。我们带来了全新的 Home Assistant Companion for Android 版本，非常期待它能尽快到达大家手中，并将在接下来一两天内陆续在 Google Play 商店推出。

在进入发布详情之前，我想提一下，本月是 Home Companion 应用在 Google Play 商店上架的[一周年纪念](https://youtu.be/tc17q1Zn0Xs?t=3487)！想想整个应用从最初的 alpha 状态发展到今天发布版本所提供的功能，已经走了多远。你能相信已经过去一年了吗？

在 Hacktoberfest 期间，Android 方面一直相当忙碌！我们共收到了来自众多贡献者的 84 个 pull request，对此我们深表感谢，谢谢大家的努力！如果你错过了，我们其实在 2.4.0 版本之后不久又发布了一个版本，但由于当时没有配套的博客文章，我们将在本文中介绍自上次交流以来的新内容。下面列出的所有功能都已在 [Companion](https://companion.home-assistant.io/) 网站上有文档记录，请务必前往查看更多细节。在继续介绍新内容之前，先来看看本次发布的不向后兼容的变更。

## 不向后兼容的变更

在[上一篇博客文章](https://www.home-assistant.io/blog/2020/09/12/android-240-release/)中我们提到，将会拆分一些传感器及其属性。从 3.0.0 开始，我们已完成这项任务，任何传感器都不再包含非静态属性。如果你缺少某些数据，请检查"应用配置"下的"管理传感器"界面，并启用你之前作为属性使用的传感器。

本次发布的另一个重大破坏性变更是，小组件经过了重构以与应用架构保持一致。遗憾的是，这意味着一些现有小组件可能会从你的主屏幕上消失，需要重新创建。对此我们深表歉意，并且无法找回丢失的现有小组件。如果你忘记了那里原本有什么数据，我们确实保存了这些信息，更多内容见[下文](#other-enhancements)。

## 引导流程改进

第一个重大变化是我们的引导界面发生了变化，现在我们会要求用户输入其偏好的设备名称，该名称会附加到应用创建的所有实体上。这对一些用户来说曾是一个令人沮丧的问题，因为这意味着他们每次登录应用后，都需要将实体重命名为他们真正想要的名称。默认情况下，设备名称是设备型号，但这对于某些用户来说并不直观，尤其是当他们拥有多台相同型号的设备时。


<p class='img'>
<img src='/home-assistant/images/blog/2020-11-06-android-300-release/onboarding.png' alt='Screenshot of the new onboarding flow'></a>
新引导流程的截图。
</p>


## 新传感器

我们迎来了几个新传感器，它们默认都是禁用的。第一批传感器实际上是在 2.5.0 中引入的：

- [流量统计传感器](https://companion.home-assistant.io/docs/core/sensors#traffic-stats-sensor) - 其状态表示设备发送和接收的数据量的传感器。移动数据可能不准确，这取决于我们从 API 获取的数据。

以下传感器是 3.0.0 中的新功能：

- [Keyguard 传感器](https://companion.home-assistant.io/docs/core/sensors#keyguard-sensors) - 表示 Keyguard API 各种状态的传感器，例如设备当前是否已锁定或是否设置了密码。这些传感器会在每 15 分钟的周期性间隔内更新。
- [最后通知传感器](https://companion.home-assistant.io/docs/core/sensors#last-notification-sensor) - 一个非常强大的传感器，需要你授予一项特殊权限才能读取设备上发布的所有通知。通知的所有属性都会作为该传感器的属性提供。你可以把这个传感器看作是集成任何向你的设备发送通知的应用的好方法，让你可以围绕它进行自动化。就我个人而言，我一直在用它集成一个外卖应用，以检测我的订单何时送达并围绕它进行自动化。该传感器会在通知发布后立即更新。
- [最后更新触发器](https://companion.home-assistant.io/docs/core/sensors#last-update-trigger-sensor) - 其状态表示发送到你的 Home Assistant 实例的最后一次更新的原因的传感器。每当有更新发送到你的 Home Assistant 实例时，该传感器都会更新。

## 传感器设置

我们不仅仅停留在添加新传感器上，还对整体传感器体验进行了增强。从 2.5.0 版本开始，某些传感器具有自定义设置，可以帮助控制哪些更新实际发送到你的 Home Assistant 实例。


<p class='img'>
<img src='/home-assistant/images/blog/2020-11-06-android-300-release/location_sensor_settings.png' alt='Screenshot of location settings'></a>
位置设置的截图。
</p>

- 下一闹钟 - 该传感器有一个允许列表设置。这意味着，如果你有一个应用会把非常奇怪的时间戳报告为实际闹钟，你现在可以通过告诉应用从哪些包发送报告来忽略它们。默认情况下该列表为空。建议 Tasker 用户使用此设置。
- 最后通知 - 该传感器也有一个允许列表，让用户可以创建一个想要从中获取通知数据的应用列表。默认情况下，所有通知都会发送到你的 Home Assistant 实例。我们强烈建议你一旦想到要允许哪些应用就尽快设置允许列表，以防止大量更新。你会惊讶于短时间内会出现的数据量。
- 最后重启 - 我们发现了一个 bug，有时设备最后重启时间的计算可能出现偏差，导致不必要的更新。现在有一个死区设置，允许你调整忽略更新的时间。默认设置为 1 分钟，你很可能不需要更改它。
- 位置传感器 - 所有 3 个位置传感器现在都有设置，允许你调整向 Home Assistant 实例发送更新所需的最低精度。还有一个设置用于调整更新之间的最短时间间隔。这应该能帮助很多没有获得预期位置结果的用户。我们建议在你评估完 3.0.0 中所有位置修复之后再更改此设置，因为位置跟踪可能已经得到改进，无需调整这些设置。
- WiFi BSSID - 该传感器有一个设置，允许用户为当前连接的 BSSID 提供别名。不是每个人都能记住 MAC 地址，更不用说几十个了。此设置旨在帮助使用该传感器的用户更好地理解这些内容，而无需使用密钥或模板。如果你家中有多台接入点，你可能会发现设置别名有助于实现房间存在检测等功能。默认情况下，该传感器报告已连接的 MAC 地址。


## Android 11 电源菜单

我们现在集成了 Android 11 的电源菜单设备控制功能。以下域[目前受支持](https://companion.home-assistant.io/docs/integrations/android-power-menu)：

-  `automation` 开/关
-  `climate` 温度滑块
-  `cover` 打开/关闭
-  `fan` 开/关、速度滑块
-  `input_boolean` 开/关
-  `input_number` 数字控制滑块
-  `light` 开/关、亮度控制滑块
-  `lock` 锁定/解锁
-  `scene` 开启场景
-  `script` 开启脚本
-  `switch` 开/关


<p class='img'>
<img src='/home-assistant/images/blog/2020-11-06-android-300-release/power_menu.png' alt='Screenshot of power menu'></a>
电源菜单的截图。
</p>


## 通知改进

通知方面也有多项改进。

- 通知被[清除](https://companion.home-assistant.io/docs/notifications/notification-cleared)时会发送一个事件，并附带所有通知数据。
- 通知可以使用闹钟音频流来绕过设备的铃声模式设置。如果发生重要事件（例如触发警报），这会很有用。请务必查看[伴侣网站](https://companion.home-assistant.io/docs/notifications/critical-notifications)上更新后的 Android 示例。
- [文本转语音通知](https://companion.home-assistant.io/docs/notifications/notifications-basic#text-to-speech-notifications)，并可根据需要使用闹钟音频流。默认情况下，它将使用设备的音乐音频流。还有一个额外选项，可以在朗读时临时将音量调到最大，之后恢复到之前的音量。
- 新的设备[命令](https://companion.home-assistant.io/docs/notifications/notification-commands)用于控制你的手机：向另一个应用广播 intent、控制免打扰和铃声模式。
- 通过[可操作通知](https://companion.home-assistant.io/docs/notifications/actionable-notifications#building-automations-for-notification-actions)打开另一个应用，请务必遵循 Android 示例。


## 其他增强

我们还花时间改进了其他所有方面，最显著的是"应用配置"内部：

<p class='img'>
<img src='/home-assistant/images/blog/2020-11-06-android-300-release/settings.png' alt='Screenshot of settings'></a>
设置的截图。
</p>

- 应用语言现在可以被覆盖以匹配用户的偏好，这将影响添加的实体名称以及"应用配置"的外观。默认情况下，你的设备将使用手机的语言，但我们注意到一些用户实际上更希望 Home Assistant 在其设备上始终使用另一种语言。借助此功能，你现在可以将语言设置为应用支持的任何语言。你也可以在 [Lokalise](https://lokalise.com/public/145814835dd655bc5ab0d0.36753359/) 上帮助我们翻译应用。
- 最近收到的通知的历史记录，以及发送的所有数据
- 通知速率限制信息，帮助你了解是否即将超过每日限额。
- 可编辑的小组件，并可以删除缺失的小组件，如[不向后兼容的变更](#backward-incompatible-changes)中所述。如果你曾创建了一个小组件，后来发现还需要再调整一下，这会非常有用。
- 小组件现在会在屏幕点亮时更新，以提供更快的更新
- 一个新的小组件，用于控制任何[媒体播放器](https://companion.home-assistant.io/docs/integrations/android-widgets#media-player)

<p class='img'>
<img src='/home-assistant/images/blog/2020-11-06-android-300-release/media_player_widget.png' alt='Screenshot of media player widget'></a>
媒体播放器小组件的截图。
</p>

- 启用/禁用所有传感器
- 进入或退出地理位置区域的[事件](https://companion.home-assistant.io/docs/integrations/app-events)，并附带所有位置数据
- 链接到 GitHub 上当前版本的更新日志
- 支持为附加组件或个人头像上传文件
- 可以选择不发送崩溃报告，以帮助团队调查崩溃问题。如果你决定选择不发送，请务必在 GitHub 上报告问题，否则我们可能不知道该问题的存在。
- 大量位置修复，以实现更准确的报告
- 大量 bug 修复和其他各种增强


非常感谢所有参与其中的人。希望大家能花时间消化所有新功能。期待大家提出的所有新用例和功能请求。

完整的更新日志可以在 [GitHub](https://github.com/home-assistant/android/releases/tag/3.0.0) 上找到。
