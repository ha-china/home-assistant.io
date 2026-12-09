---
description: 有关如何在 Home Assistant 中集成 EPH Controls EMBER 温控器的说明。
ha_release: 0.57
ha_domain: ephember
ha_config_flow: true
---

**EPH Controls** {% term integration "integration 集成" %} 让您可以控制 [EPH Controls](https://emberapp.ephcontrols.com/) 的温控器和热水区域。

## 前提条件

您需要一个连接到 EPH 系统的 EPH Wi-Fi 网关，以及一个 EMBER 应用账户。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Email:
  description: 您用于登录 EMBER 应用的电子邮箱地址。
Password:
  description: 您用于登录 EMBER 应用的密码。
{% endconfiguration_basic %}

## 实体

EPH 系统的每个区域都会成为一个气候实体。单个网关最多可以处理 32 个已连接的设备。

热水区域会显示水缸温度，并且可以在不同模式之间切换，但其目标温度无法更改。

支持的操作模式对应您的时间开关 / EMBER 应用中的开启/关闭时段选择：

- **Heat/Cool**（`heat_cool`）：遵循您的 EPH 计划；时间开关每天运行 3 个开启/关闭时段。
- **Heat**（`heat`）：时间开关永久开启。
- **Off**（`off`）：时间开关永久关闭。

如果在 EMBER 应用中选择了 **All Day**，则在 Home Assistant 中会显示为 **Heat/Cool**。

## 数据更新

**EPH Controls** 集成与 EPH Ember 云保持实时连接。在 EMBER 应用、温控器或 Home Assistant 中所做的更改会在几秒钟内显示出来。

该集成还会每 2 分钟{% term polling "polling 轮询" %}一次云端。如果无法建立实时连接或连接中断，轮询可以保持您的实体处于最新状态，但更改可能需要长达 2 分钟才能显示。

如果轮询无法连接到云端，实体将变为不可用，直到云端再次响应。

## 移除集成

此集成遵循标准的集成移除流程，无需执行任何额外步骤。

{% include integrations/remove_device_service.md %}
