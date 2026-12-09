---
layout: post
title: "iOS 伴侣应用 2024.1：CarPlay 来了！"
description: "Home Assistant 登陆 CarPlay；轻点一下即可打开车库门！"
date: 2024-01-29 00:00:02
date_formatted: "January 29, 2024"
author: Bruno Pantaleão
comments: true
categories: iOS Release-Notes
og_image: /images/blog/2024-01-ios-carplay/ios-og.png
---
大家好，我是 Bruno。我最近加入了 Nabu Casa，全职从事 Home Assistant iOS 应用的开发工作（感谢 Home Assistant Link（前身为 Home Assistant Cloud）的订阅者！）。今天我有一个重磅消息：Home Assistant 现已登陆 Apple CarPlay！该版本正在推送中，很快就会到达你的 iOS 设备（版本 2024.1）。

CarPlay 支持让 Home Assistant 用户可以轻松访问他们的设备和区域，并能够创建自定义动作。自定义动作允许用户创建高级动作序列，例如解锁前门并打开门廊灯。所有这些功能都可以在你已在应用中配置的多个 Home Assistant 服务器上使用。

<lite-youtube videoid="u__oD7OhdJI" videotitle="Carplay is here!"></lite-youtube>

<img src="/home-assistant/images/blog/2024-01-ios-carplay/dxspark.png" style="border:none; box-shadow: none; float: right;" height="50"> 非常感谢 DXspark 帮助我们奠定了 CarPlay 的基础并启动了这个项目。

<!--more-->

## CarPlay 功能

应用分为四个标签页，方便访问不同的功能。我们遵循了 Apple 的指南，为用户提供他们在其他 CarPlay 应用中已经熟悉的体验。

你无需单独配置 CarPlay 应用。它会自动获取你在应用中配置的 Home Assistant 服务器。

## 动作

动作是 Home Assistant iOS 应用中的一个概念，允许你在 Home Assistant 中执行自动化。这意味着你可以执行任何你想要的自动化，例如：

- "打开车库并将家中暖气调到 22 摄氏度"
- "关闭车库并在厨房播报我到家了"
- "打开前院灯并解锁前门"

这些动作此前已在适用于 Apple Watch 的 Home Assistant 应用中提供，并且可以从 Home Assistant 小组件中调用。随着今天的发布，你还可以从 CarPlay 仪表盘轻松触发它们。这个功能已经成为我日常生活的一部分。

如果你还没有创建过动作，CarPlay 应用可以向你的手机发送通知，引导你开始使用。

![创建你的第一个 CarPlay 动作](/home-assistant/images/blog/2024-01-ios-carplay/firstaction.png)
![CarPlay 动作](/home-assistant/images/blog/2024-01-ios-carplay/actions.png)

## 控件

控件标签页会按域对设备和实体进行分组。我们从小处着手，首先包含了最实用的域：

- Button（按钮）
- Cover（卷帘）
- Input boolean（输入布尔值）
- Input button（输入按钮）
- Light（灯）
- Lock（锁）
- Scene（场景）
- Script（脚本）
- Switch（开关）

对于这些域，你可以切换灯和开关、激活按钮、脚本和场景动作，当然还可以切换你的车库门或大门。


![创建你的第一个 CarPlay 动作](/home-assistant/images/blog/2024-01-ios-carplay/controls.png)

## 区域

区域标签页允许你根据设备所在区域查找设备和实体。快速滚动浏览某个区域，即可查看当前状态并切换设备。

![CarPlay 区域](/home-assistant/images/blog/2024-01-ios-carplay/areas.png)

## 服务器

当你开车去父母家时，你可能希望能够通知他们，或者在你到达时打开他们的车库门。通过"服务器"标签页，你可以快速切换并控制另一台 Home Assistant 服务器。

此功能建立在 Home Assistant iOS 应用多年来一直支持的多服务器功能之上。

![CarPlay 服务器](/home-assistant/images/blog/2024-01-ios-carplay/servers.png)

希望你会喜欢在 CarPlay 上使用 Home Assistant。请告诉我们你还希望在 CarPlay 上看到哪些功能！

## 发布说明

- 该应用现已支持 iOS 15 及以上版本
- 为 iOS 16 及以上版本添加了 CarPlay 支持
- 新增了保加利亚语
- 改进了 iOS 动作，使其更易于使用
- 在 macOS 上，重新打开应用时将恢复窗口大小
