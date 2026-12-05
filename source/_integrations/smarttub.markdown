---
description: 将 SmartTub 集成到 Home Assistant 的说明。
ha_release: 2021.3
ha_domain: smarttub
---

**SmartTub** {% term integration %} 集成允许您在 Home Assistant 中查看和控制使用 [SmartTub](https://www.jacuzzi.com/en-us/hot-tubs/owners/smarttub-system) 系统的热水浴缸。

## 前提条件

- 带有 SmartTub 模块的热水浴缸
- SmartTub 账户（不支持注册，您可以使用 SmartTub 移动应用）

{% include integrations/config_flow.md %}

{% configuration_basic %}
Email:
  description: "您的 SmartTub 账户的电子邮箱地址。"
Password:
  description: "您的 SmartTub 账户的密码。"
{% endconfiguration_basic %}

{% include integrations/actions.md %}

## 数据更新

该集成 {% term polling polls %} 每 60 秒轮询一次 SmartTub 云端。

## 移除集成

此集成遵循标准的集成移除流程，无需额外步骤。

{% include integrations/remove_device_service.md %}
