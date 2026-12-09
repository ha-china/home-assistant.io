---
title: "后续步骤"
description: "Home Assistant 已经启动并运行。接下来可以看看这些内容：添加家中的其他成员、安装移动应用、设置备份，以及探索语音控制。"
related:
  - docs: configuration/basic/
    title: 更改基本设置
  - docs: /docs/configuration/
    title: configuration.yaml 文件
  - docs: /common-tasks/os/#network-storage
    title: 网络存储
  - docs: /common-tasks/general/backups/
    title: 备份
  - docs: /voice_control/
    title: 语音控制
  - url: https://companion.home-assistant.io/
    title: Android 和 iOS 上的 Home Assistant
---

入门流程让你完成了基础设置：一个可用的 Home Assistant、你家的名称和位置，以及你的第一批集成（integration）。从这里开始，你的智能家居就由你来塑造了。本页面介绍了大多数人在 Home Assistant 运行起来后接下来会做的几件事，你可以挑选对自己最重要的那一件，按自己的节奏来。

## 向 Home Assistant 添加其他人员

你可以向 Home Assistant 添加其他人。他们可以拥有自己的登录账号，在自己的设备上使用 Home Assistant，并创建自己的仪表盘（dashboard）。要添加其他人员，请参阅[向 Home Assistant 添加人员](/home-assistant/integrations/person/#adding-a-person-to-home-assistant)。

## Android 和 iOS 应用

你可以在手机、智能手表上使用 Home Assistant，甚至可以在汽车中使用。

- 要了解如何在 Android 或 iOS 上安装 Home Assistant，请参阅[伴侣应用（Companion Apps）文档](https://companion.home-assistant.io/)。
- 想用语音控制 Home Assistant？
  - 请参阅关于在 [Android 上使用 Assist](/home-assistant/voice_control/android/) 的文档。

## 更改基本设置

要更改位置、单位系统和语言等基本设置，请参阅[更改基本设置](/home-assistant/docs/configuration/basic/)。

## 创建备份

你可以备份 Home Assistant 配置和 Home Assistant 应用数据。备份用于在需要回滚时恢复系统（或系统的部分内容）。备份还用于将你的 Home Assistant 迁移到新硬件。在更新之前创建备份是一个好习惯。

要了解如何为你的 Home Assistant 安装创建备份，请参阅关于[创建备份](/home-assistant/common-tasks/general/backups/)的文档。

## 编辑 configuration.yaml 并配置文件访问

虽然你可以在用户界面中配置 Home Assistant 的大部分内容，但对于某些集成，你需要[编辑 `configuration.yaml` 文件](/home-assistant/docs/configuration/)。该文件包含要加载的集成及其配置。在整个文档中，你会找到可以添加到配置文件中以启用特定功能的代码片段。对于初学者来说，无需编辑 `configuration.yaml` 文件。当需要时，文档会指引你进行操作。

## 设置网络存储

如果你需要更多空间来存储数据，可以配置[网络存储](/home-assistant/common-tasks/os/#network-storage)，例如用于存储备份或访问媒体。

## 语音助手入门

如果你想开始使用语音助手，请参阅关于 [Assist](/home-assistant/voice_control/) 的文档。
