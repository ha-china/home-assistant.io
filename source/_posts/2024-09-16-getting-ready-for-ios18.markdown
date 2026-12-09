---
layout: post
title: "iOS 版 Companion App 2024.9：为 iOS 18 做好准备"
description: "新增控制中心小组件和 Apple Watch 配置。"
date: 2024-09-16 00:00:02
date_formatted: "Sep 16, 2024"
author: Bruno Pantaleão
comments: true
categories: iOS Release-Notes
og_image: /images/blog/2024-09-16/ios-og.jpg
---
![Companion App for iOS 2024.9](/home-assistant/images/blog/2024-09-16/ios-og.jpg)

Bruno 又来啦，为你带来你最喜爱的 iOS 应用的一系列新消息 😉。在本次发布中，我们引入了一些新功能来配合 iOS 18 的发布，同时还带来了一种配置 Home Assistant Apple Watch 应用的新方式。

<!--more-->

## 深色和着色应用图标

在今天推送的 iOS 更新中，Apple 为应用图标引入了主屏幕自定义功能。这包括新的深色模式变体，以及一个着色选项，用户可以为图标选择强调色。当然，Home Assistant 也加入了这一行列。

<p class='img'><img src='/home-assistant/images/blog/2024-09-16/new-icons.png' style='border: 0;box-shadow: none;' alt="Dark and tinted variants are available for the main App Icon and some custom icons">主应用图标及部分自定义图标现已提供深色和着色变体</p>

## 控制中心

新的 iOS 还为控制中心带来了全新级别的自定义功能，为此我们引入了五个新的控制项：Assist、切换灯光、运行脚本、激活场景和打开页面。

![iOS 18 控制中心选项](/home-assistant/images/blog/2024-09-16/control-center.jpg)

借助这些选项，你可以更快地使用 Home Assistant 的功能，从向 Assist 提问到运行完整的脚本流程。

这些控制项也可用于 iPhone 15 Pro 和 16 系列上的操作按钮。在[上一版发布博客](/home-assistant/blog/2024/05/22/companion-app-for-ios-20245-assist/)中，我们曾提到这是访问 Assist 的绝佳方式，与你通过电源按钮触发 Siri 的方式非常相似。而这次发布不再使用快捷指令，大大加快了这一过程。来看看两者的区别吧。

<p class='img'><lite-youtube videoid="v7NXQJMUK2c" videotitle="Comparing Assist launch from Shortcuts and iOS 18 Control"></lite-youtube>在 iOS 18 控制项（右）与通过快捷指令（左）打开 Assist 的对比</p>

## 全新的 Apple Watch 配置

长期以来，我们的 Watch 应用只能显示 [Home Assistant 内置的 iOS 操作](https://companion.home-assistant.io/docs/core/actions/)。在本次发布中，你将能够显示脚本、场景、iOS 操作以及未来会陆续支持的更多内容。更新后，打开 iOS 应用并前往伴侣应用设置，即可找到全新的 Apple Watch 配置界面，你可以在其中选择要显示的项目、它们的顺序，并自定义外观。

一个非常实用的自定义选项是**需要确认**，它会在运行项目前弹出确认提示。如果你和我一样手不太准，曾不小心打开车库门而不是打开电视，这个功能会非常有帮助。

![全新的 Apple Watch 配置](/home-assistant/images/blog/2024-09-16/watch.png)

## 其他值得关注的变更

- 我们引入了新的传感器，包括 Apple Watch 电量与状态、应用版本以及位置权限类别。
- 全新的脚本主屏幕小组件。
- 我们正在开发将 Assist 加入 Apple Watch 的功能，今天就可以试用，但请注意它仍处于测试阶段。
- 本版本包含多项错误修复：
	- 防止小组件在 iOS 15/16 上无法正常工作。
	- 允许 Watch LTE 在远离 iPhone 时运行操作（需要启用位置权限）。
	- 修复运行旧版本 Core 时状态栏显示为黑色的问题。
	- 解决仪表盘和详情锁定屏幕小组件崩溃的问题。

## 需要帮助？加入社区！
Home Assistant 拥有一个出色的用户社区，大家都非常乐于互相帮助。所以，快来加入我们吧！

我们非常活跃的 [Discord 聊天服务器](https://www.home-assistant.io/join-chat)是一个绝佳的去处，别忘了加入我们精彩的[论坛](https://community.home-assistant.io/)。

发现了错误或问题？请在我们的[问题跟踪器](https://github.com/home-assistant/iOS/issues)中报告，以便得到修复！或者，查看[我们的帮助页面](https://www.home-assistant.io/help)，了解更多可以寻求帮助的地方。
