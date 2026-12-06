---
description: 有关如何在 Home Assistant 中集成 Wolf Smart-Set 云的说明。
ha_release: 0.114
ha_domain: wolflink
---

**Wolf SmartSet Service** {% term integration %} 集成使用 [Wolf Smart-Set](https://www.wolf-smartset.com/) 网络服务作为数据源，获取您的 Wolf 供暖、热泵和太阳能热系统的状态。

该 {% term integration %} 集成可以收集各种 Wolf 设备的信息，例如温度、压力和系统状态，包括燃气加热器、热泵和太阳能热系统。

请注意，要将您的 Wolf 设备与 Home Assistant 集成，您需要将 Wolf ISM7 或 Wolf Link Home 设备连接到您的供暖或能源系统。

该 {% term integration %} 集成根据您的设备所暴露的参数获取所有数据。

## 已测试的设备

- 连接到 FGB-28 设备的 Wolf Link Home Pro
- 连接到 COB-20 设备的 Wolf ISM7e / Link Pro
- 连接到 CGB-2-14 设备的 Wolf ISM7（HW v1.0，SW v2.10.47）
- 连接到 CGB-2 设备（燃气加热器）的 Wolf ISM7 / Link Home

{% include integrations/config_flow.md %}

{% configuration_basic %}
Username:
  description: "您的 Wolf SmartSet 账户的用户名。"
Password:
  description: "您的 Wolf SmartSet 账户的密码。"
{% endconfiguration_basic %}

## 数据更新

该集成 {% term polling polls %} 每 60 秒轮询一次 Wolf Smart-Set 网络服务。

## 移除集成

此集成遵循标准的集成移除流程，无需额外步骤。

{% include integrations/remove_device_service.md %}
