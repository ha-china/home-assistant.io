---
description: 有关如何在 Home Assistant 中集成 Hypontech Cloud 太阳能逆变器的说明。
ha_release: 2026.3
ha_domain: hypontech
---

**Hypontech Cloud** {% term integration %} 允许您通过 [Hypontech Cloud](https://www.hypon.cloud) 平台监控您的 Hypontech 太阳能逆变器系统，并将数据集成到您的 Home Assistant 安装中。

## 支持的设备

此集成支持连接到 Hypontech Cloud 平台的所有逆变器和微型逆变器，包括 Hypontech 的设备以及 Nexen 等第三方制造商的设备。

## 前提条件

要使用此集成，您需要：

- 一个可以访问您的太阳能逆变器系统的 Hypontech Cloud 账户
- 您的 Hypontech Cloud 用户名和密码

{% include integrations/config_flow.md %}

要设置此集成，您需要以下信息：

{% configuration_basic %}
Username:
  description: "您的 Hypontech Cloud 账户用户名。"
Password:
  description: "您的 Hypontech Cloud 账户密码。"
Manufacturer (dropdown):
  description: "制造商（OEM），默认为 Hypontech。"
{% endconfiguration_basic %}

## 支持的功能

### 传感器

此集成为每个位置（例如，阳台、花园、家、办公室）提供一个 **Plant**（电站）设备，以及一个 **Overview**（汇总）设备。建议禁用 Overview 设备，因为电站可能会在多个账户之间共享，或被临时添加到您的个人资料中，这可能导致数据汇总不准确。

Plant 和 Overview 具有以下传感器：

- **Total power**（总功率）（W）：您的太阳能系统和电池的当前功率
- **Today energy**（今日发电量）（kWh）：今日产生的总电量
- **Lifetime energy**（累计发电量）（kWh）：自安装以来产生的总电量

Plant 还有其他传感器：

- **PV power**（光伏功率）（W）：太阳能系统的当前发电功率
- **Load power**（负载功率）（W）：您的家庭当前使用的功率（如果您的安装中有电流互感器）
- **Grid power**（电网功率）（W）：当前从电网获取的功率负载（可以为负值）（如果您的安装中有电流互感器）

如果电站配有电池，则还有其他传感器：

- **Battery power**（电池功率）（W）：当前放电功率，如果为负值，则表示电池正在充电
- **Battery state of charge**（电池充电状态）（百分比）：电池当前的充电状态

所有传感器每分钟更新一次。如果您的应用场景中没有电流互感器也没有电池，则 Total power = PV power = Load power，且 Grid power = 0。如果有电池，则：

- Total power = PV power + Battery power
- Load power = Total power + Grid power

### 二进制传感器

每个 Plant 设备都有以下诊断二进制传感器：

- **Status**（状态）：当 Hypontech Cloud 报告该电站在线时为开启，否则为关闭。

## 数据更新

此集成每 60 秒从 Hypontech Cloud 轮询一次数据。

## 动作

此集成不提供额外的动作。

## 移除集成

此集成可以按照以下步骤移除：

{% include integrations/remove_device_service.md %}
