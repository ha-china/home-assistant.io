---
title: "Nuki Matter"
description: 通过 Matter 集成控制您的 Nuki Matter 设备。
ha_categories:
  - security_safety.locks_access
ha_domain: nuki_matter
ha_release: '2025.5'
ha_codeowners:
  - '@home-assistant/matter'
ha_config_flow: true
ha_platforms:
  - lock
ha_iot_class: Local Push
ha_integration_type: virtual
ha_iot_standard:
  - matter
works_with:
  - matter
---

{% include integrations/wwha.md url="https://nuki.io" name="Nuki" %}

## 通过 Matter 集成设置您的 Nuki 需要 Thread

要使用此集成，您需要一个支持 Matter 的 Thread 边界路由器。更多信息请参阅 [Thread 文档](/home-assistant/integrations/thread/)。您可以将您的 Home Assistant 安装转变为 Thread 边界路由器，例如使用 [Home Assistant Connect ZBT-2](/home-assistant/connect/zbt-2/)。有关设置的更多信息，请前往[将 Home Assistant 转变为 Thread 边界路由器部分](/home-assistant/integrations/thread/#turning-home-assistant-into-a-thread-border-router)。

有关使用 Nuki 设备设置 Matter 的更多信息，请参阅 [Nuki Matter 设置指南](https://help.nuki.io/hc/en-001/articles/14596875392017-Setting-up-your-Matter-integration)。

## 经 Works with Home Assistant 认证的设备

{% include integrations/device_list.html brand="nuki" %}
