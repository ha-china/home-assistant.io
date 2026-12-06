---
description: 如何在 Home Assistant 中集成 UpCloud 的说明。
ha_release: 0.65
ha_domain: upcloud
---

**UpCloud** {% term integration %} 集成允许您从 Home Assistant 访问 [UpCloud](https://upcloud.com/) 服务器的信息。

目前 Home Assistant 支持以下设备类型：

- [二进制传感器](#binary-sensor)
- [开关](#switch)

## 设置

在您的 [UpCloud 控制面板](https://hub.upcloud.com/) 中设置 API 用户凭据。

{% include integrations/config_flow.md %}

## 二进制传感器

系统会为所有发现的服务器设置一个二进制传感器 {% term entity %} 实体。

## 开关

系统会为所有发现的服务器设置一个开关 {% term entity %} 实体。您可以使用该开关来控制（启动/停止）它们。
