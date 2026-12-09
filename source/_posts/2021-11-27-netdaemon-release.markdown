---
layout: post
title: "NetDaemon 新版本发布：使用 C# 自动化 Home Assistant"
description: "NetDaemon 刚刚发布了其面向 Home Assistant 的 .Net 平台新版本"
date: 2021-11-27 00:00:00
date_formatted: "November 27, 2021"
author: Frank Bakker
comments: true
categories:
- Release-Notes
og_image: /images/blog/2021-11-NetDaemon/NetDaemonLogo.png
---
<img src='/home-assistant/images/blog/2021-11-NetDaemon/NetDaemonLogo.png' style='border: 0;box-shadow: none; width: 25%; height: 25%; float: right;'>

对于喜欢使用 C# 编码的 Home Assistant 用户来说是个好消息：[NetDaemon](https://netdaemon.xyz/) 刚刚发布了其开源平台的新版本，允许您使用面向 .Net 6 的 C# 10 来编写 Home Assistant 的应用或自动化。

此版本包含一个名为 [`HassModel`](https://netdaemon.xyz/docs/hass_model/hass_model) 的新 API，它让从 .Net 与 Home Assistant 交互变得前所未有的简单。它会根据您自己的 Home Assistant 实例中的实体、它们的属性以及所有可用的服务及其参数，生成强类型接口。您可以使用 Intellisense 直接在 IDE 中发现所有实体和可用服务。

[查看文档并了解如何开始使用 NetDaemon](https://netdaemon.xyz/)

_该项目与 Home Assistant 无关联，但使用了我们的[开放 API](https://developers.home-assistant.io/docs/api/websocket)。_
