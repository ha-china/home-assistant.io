---
title: "配置 Home Assistant"
description: "如何设置 Home Assistant 的概览：家庭信息、人员和用户、实体和辅助元素、远程访问以及 YAML 配置。"
related:
  - docs: /docs/configuration/basic/
    title: 家庭信息
  - docs: /docs/configuration/
    title: configuration.yaml 文件
---

这些页面介绍如何设置您的 Home Assistant：家庭的详细信息、使用它的人员、实体的命名和显示方式，以及如何从家外访问您的 Home Assistant。您可以在 UI 的 **设置** 下找到其中大部分设置。一些集成和设置也会使用 YAML，这对大多数设置来说是可选的。

## 您的家庭和家庭成员

- [家庭信息](/home-assistant/docs/configuration/basic/)：您家庭的名称、位置、时区和计量单位。
- [网络](/home-assistant/docs/configuration/network/)：系统的主机名、IP 地址和 Wi-Fi 网络设置。
- [人员和用户配置](/home-assistant/docs/configuration/user-configuration/)：您自己的个人资料，以及使用您的 Home Assistant 的人员。

## 实体和辅助元素

- [自定义实体](/home-assistant/docs/configuration/customizing-entities/)：重命名或隐藏实体，并更改它们的图标或其他属性。
- [辅助元素](/home-assistant/docs/configuration/helpers/)：您自己创建的实体，例如开关、定时器，或组合其他传感器的传感器。

## 远程访问和安全

- [远程访问 Home Assistant](/home-assistant/docs/configuration/remote/)：从家庭网络之外访问您的 Home Assistant 的方法。
- [保护您的 Home Assistant](/home-assistant/docs/configuration/securing/)：确保 Home Assistant 安全的设置和做法。

## YAML 配置

一些集成和设置是在 `configuration.yaml` 文件中配置的，而不是在 UI 中。只有当您编辑此文件时才需要这些页面。

- [configuration.yaml 文件](/home-assistant/docs/configuration/)：何时需要它、在哪里找到它，以及如何安全地编辑它。
- [YAML 语法](/home-assistant/docs/configuration/yaml/)：手动编辑 YAML 时需要了解的规则。
- [在 YAML 中存储密钥](/home-assistant/docs/configuration/secrets/)：将密码和 API 密钥保存在单独的 `secrets.yaml` 文件中。
- [拆分配置](/home-assistant/docs/configuration/splitting_configuration/)：将 `configuration.yaml` 拆分为更小的文件。
- [软件包](/home-assistant/docs/configuration/packages/)：将来自多个集成的相关 YAML 配置打包到一个文件中。
- [实体组件平台选项](/home-assistant/docs/configuration/platform_options/)：共享的实体选项，例如轮询间隔。

## Home Assistant 的工作原理

- [实体和域](/home-assistant/docs/configuration/entities_domains/)：设备、传感器和服务如何以实体（entity）的形式呈现，并按域分组。
- [状态和状态对象](/home-assistant/docs/configuration/state_object/)：实体的状态包含哪些内容。
- [事件](/home-assistant/docs/configuration/events/)：Home Assistant 的各部分如何相互告知发生了某些事情。
- [长期统计](/home-assistant/docs/configuration/long-term-statistics/)：Home Assistant 如何在数月和数年内保存传感器的趋势数据。

## 故障排除

- [配置故障排除](/home-assistant/docs/configuration/troubleshooting/)：查找并修复配置中的问题、开启调试日志记录以及下载诊断信息。
