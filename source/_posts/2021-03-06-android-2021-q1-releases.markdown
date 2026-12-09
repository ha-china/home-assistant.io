---
title: "Home Assistant Companion Android App 2021 Q1 版本发布"
description: "Home Assistant Companion Android App 的 2021 Q1 更新"
date: 2021-03-04 00:00:00
date_formatted: "March 4, 2021"
comments: true
author: Daniel Shokouhi
categories: Release-Notes
og_image: /images/blog/2021-03-06-android-q1-releases/Companion.png
---
大家好！距离我们上次介绍 Android 应用的新功能已经有一段时间了。你可能已经注意到，我们将发布版本号改为与 Home Assistant Core 一致。事实上，我们将尝试让我们的发布与 Core 的发布更加紧密地保持同步。这样我们就能快速支持全新的功能，例如最近发布的 [My Home Assistant](https://my.home-assistant.io)。

## 安全检查

自 Home Assistant Core 2021.1.5 起，一些[安全漏洞](https://www.home-assistant.io/blog/2021/01/23/security-disclosure2/)已被修复，所有用户务必将其实例至少更新到该版本。应用现在会每 24 小时进行一次检查，以确保实例至少处于安全警报中提到的版本。每当发布新的安全警报时，此检查都会随之更新。

## 位置权限禁用检查

某些依赖已连接 WiFi 网络（SSID）的应用功能，不仅要求授予应用位置权限，还要求在设备上启用该权限。否则，应用将无法读取已连接的 SSID，从而影响内部 URL 以及任何基于 WiFi 的传感器的使用。以前，应用会继续运行并静默失败，同时为传感器显示错误数据。虽然应用仍能运行，但某些部分因静默失败而出现了问题。

从 android-2021.1 开始，应用会在用户与 Home Assistant 前端交互之前显示一个提示。我们收到反馈，用户认为这个弹窗过于打扰。从 `android-2021.2` 开始，该弹窗已改为一条持久的 Android 通知，并拥有独立的通知渠道。这让用户可以完全控制它在设备上的显示方式，包括关闭该渠道。此通知的新渠道名称为 `Location disabled`。

<p class='img'>
<img src='/home-assistant/images/blog/2021-03-06-android-q1-releases/location_disabled.png' alt='Screenshot of the location disabled notification'></a>
位置权限禁用通知的截图。
</p>

## 高精度模式

高精度模式是 android-2021.2 中的新功能，让用户能够以额外的电池消耗为代价获得更快的定位更新。后台定位更新通常每 30 秒到几分钟上报一次。这个新功能允许用户指定更新间隔，默认为每 5 秒。启用后，将显示一条包含部分位置数据的持久通知。此功能是对后台位置传感器的增强，你可以从传感器设置界面访问它。你还可以通过一个新的通知命令来即时启用/禁用此功能。你可以在[文档](https://companion.home-assistant.io/docs/core/location#high-accuracy-mode)中了解更多关于此功能的信息。

<p class='img'>
<img src='/home-assistant/images/blog/2021-03-06-android-q1-releases/high_accuracy.png' alt='Screenshot of the high accuracy mode notification'></a>
高精度模式通知的截图。
</p>

## 新传感器

我们为应用带来了几个新传感器，它们默认都是禁用的：

- [活动通知](https://companion.home-assistant.io/docs/core/sensors#active-notification) - 用户可见的活动通知总数。属性将包含所有通知数据。

- [应用数据传感器](https://companion.home-assistant.io/docs/core/sensors#app-data-sensors) - 用于确定自上次设备重启以来应用使用了多少数据的传感器。

- [应用重要性传感器](https://companion.home-assistant.io/docs/core/sensors#app-importance-sensor) - 用于确定应用处于 `foreground`、`background` 还是任何其他重要性级别的传感器。

- [应用内存传感器](https://companion.home-assistant.io/docs/core/sensors#app-memory-sensor) - 用于确定应用使用了多少内存的传感器。

- [应用使用情况传感器](https://companion.home-assistant.io/docs/core/sensors#app-usage-sensors) - 帮助用户排查应用是否被视为不活跃以及当前应用待机分组的传感器。

- [BLE 发射器传感器](https://companion.home-assistant.io/docs/core/sensors#bluetooth-sensors) - 用于控制应用是否主动发送信标，以支持 [Room Assistant](https://www.room-assistant.io/) 等服务的传感器。

- [睡眠传感器](https://companion.home-assistant.io/docs/core/sensors#activity-sensors) - 基于 Google 为运行完整版本的设备提供的新 API 的传感器。这些传感器可用于确定用户是否正在睡觉。传感器会在我们从 Google 获取到数据时更新，所以不要指望你一入睡它们就立即更新。


## 通知增强

通知方面有多项新增和改进：

- 控制 Bluetooth
- 广播 intent 命令已更新，允许用户发送 intent extras
- 启动 activity 的命令，详见[下文](#intents-and-activities)
- 一个新命令，可直接启动应用并跳转到任意仪表盘或视图，无需点击任何内容
- 一种新的可操作通知类型 `REPLY`，它会在通知上添加回复按钮，回复内容将通过 `mobile_app_notification_action` 事件发回
- 用于控制 BLE 发射器传感器是否启用的命令

## Intent 与 Activity

我们进行了多项增强，以进一步将 Home Assistant 融入 Android 生态系统。首先，[最后更新触发器传感器](https://companion.home-assistant.io/docs/core/sensors#last-update-trigger-sensor)在 2021.2 中进行了更新，允许用户注册任意他们想要的 intent。[Intent](https://developer.android.com/guide/components/intents-filters) 是应用程序之间相互通信、来回发送数据的一种方式。事实上，应用本身就使用了 Android 提供的许多 intent，这也是某些传感器比其他传感器更新更快的原因。这意味着用户现在可以从具有 Intent API 的应用获取数据。你需要知道想要注册的 intent action 字符串。一旦接收到 intent，应用将以 `android.intent_received` 的形式向 Home Assistant 触发一个事件，并附带 intent action 以及 intent 提供的任何额外数据。就我个人而言，我将我的小米手环 5 与 [Notify for Mi Band](https://play.google.com/store/apps/details?id=com.mc.miband1) 应用配合使用，该应用会在我入睡、记录步数甚至心率时发送 intent。

我们新增了一个通知命令，允许用户在其 Android 设备上启动一个 activity。此命令需要授予一项新权限才能从后台启动 activity，即"显示在其他应用上层"。首次使用此通知时，会将用户带到权限页面，以便用户授予相应的访问权限。需要注意的是，如果应用不被视为活跃状态，则由于缺少权限，该权限页面将不会显示。请尝试在应用打开的情况下进行测试，或者你可以在设备设置中手动授予该权限。此功能有很多用例，例如启动 Google Maps 驾驶模式，甚至在设备上设置闹钟。

遗憾的是，要确定应用支持哪些 intent 和 activity 并不简单。你确实需要知道要找什么，而应用在这方面提供的文档并不多。可以尝试联系你喜欢的应用的开发者，看看他们是否有可供使用的 intent。我们在[伴侣应用文档](https://companion.home-assistant.io/docs/notifications/notification-commands#activity)中提供了几个实际示例。我还在论坛开了一个新帖子，以维护我们所能找到的所有内容的列表，见[这里](https://community.home-assistant.io/t/android-intents-sending-receiving-list-starting-activities-too/276192)。我会尽量保持第一篇帖子及时更新。

## 其他增强

我们还在其他所有方面进行了改进：

- 支持来自 [My Home Assistant](https://my.home-assistant.io) 的链接
- 电源菜单的修复和增强，包括对吸尘器实体的支持
- 前端中的触觉反馈支持
- 从前端覆盖某些 URL 类型以启动应用或 intent
- 三指下滑手势以触发[快速栏](https://www.home-assistant.io/docs/tools/quick-search/)

<p class='img'>
<img src='/home-assistant/images/blog/2021-03-06-android-q1-releases/3_finger_swipe_gesture.gif' alt='3 finger swipe gesture to trigger Quick Bar' height='550'></a>
触发快速栏的三指下滑手势
</p>

非常感谢所有参与其中的人。请继续提交错误报告和功能请求！

## 更新日志

- 2021.1.1 - https://github.com/home-assistant/android/releases/tag/2021.1.1
- 2021.1.2 - https://github.com/home-assistant/android/releases/tag/2021.1.2
- 2021.2.1 - https://github.com/home-assistant/android/releases/tag/2021.2.1
- 2021.2.2 - https://github.com/home-assistant/android/releases/tag/2021.2.2
- 2021.3.1 - https://github.com/home-assistant/android/releases/tag/2021.3.1
