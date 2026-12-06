---
description: 将 Twitch 传感器集成到 Home Assistant 的说明。
ha_release: '0.10'
ha_domain: twitch
---

**Twitch** {% term integration %}（集成）允许您在 Home Assistant 中监控 [Twitch](https://www.twitch.tv/) 频道状态，并根据这些信息设置自动化。

## 获取 Twitch 应用凭据

在 [Twitch 开发者门户](https://dev.twitch.tv/console/apps)的 **Register Your Application** 中创建一个新应用：

- 为您的应用输入一个 **Name**（名称）。请注意，该名称在整个 Twitch 中必须是唯一的。
- 在 **OAuth Redirect URL** 字段中输入 `https://my.home-assistant.io/redirect/oauth`。
- 从新应用中获取 **Client ID** 和 **Client secret**，您需要它们来完成 Home Assistant 中的集成设置。

{% include integrations/config_flow.md %}

## 移除集成

此集成遵循标准的集成移除流程，无需额外的步骤。

{% include integrations/remove_device_service.md %}
