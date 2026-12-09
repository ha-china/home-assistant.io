---
description: 将 NexBlue EV 充电桩和智能电表与 Home Assistant 集成的说明。
ha_release: 2026.9
ha_domain: nexblue
---

**NexBlue** {% term integration %} 通过 NexBlue 云服务将 NexBlue EV 充电桩和智能电表连接到 Home Assistant。它提供充电桩状态、充电测量数据、能耗以及诊断信息。

## 支持的设备

该集成支持与您的 NexBlue 账户关联的 NexBlue EV 充电桩和 NexBlue Zen 智能电表。

## 前提条件

要使用 NexBlue 集成，您需要：

- 一个 NexBlue 账户。
- 至少一台与您的 NexBlue 账户关联的受支持的 NexBlue 充电桩或智能电表。
- 如果您使用充电桩，则需要一台在线的充电桩以接收当前的充电桩数据。

{% include integrations/config_flow.md %}

### 配置参数

{% configuration_basic %}
Username:
  description: 用于登录您的 NexBlue 账户的电子邮件地址或用户名。
Password:
  description: 您的 NexBlue 账户的密码。
{% endconfiguration_basic %}

## 本地 Modbus TCP

兼容的 NexBlue 充电桩也可以使用 Home Assistant 内置的 [Modbus](/home-assistant/integrations/modbus/) 集成进行本地配置。这是一个独立的 YAML 配置，不会为 NexBlue 云集成添加本地控制或发现功能。

有关支持的型号、固件要求、设置说明和配置示例，请参阅 [NexBlue Modbus TCP YAML 示例](https://github.com/NexBlue-AB/home-assistant-nexblue/tree/main/examples/modbus)。

对于多台充电桩，请为每台充电桩使用保留的 IP 地址，而不是依赖自动分配的 mDNS 主机名后缀。

## 支持的功能

NexBlue 集成为您账户中的每台充电桩提供传感器、二进制传感器、充电开关和电流限制控制。它还为受支持的智能电表提供家庭用电量传感器。

### 传感器

该集成提供以下充电桩信息：

- **充电状态**：当前的充电桩状态，例如准备充电、正在充电、充电完成或等待可用电力。
- **充电功率**：当前以千瓦（kW）为单位的充电功率。
- **会话电量**：当前充电会话期间使用的电量，以千瓦时（kWh）为单位。
- **累计电量**：充电桩输送的总电量，以千瓦时（kWh）为单位。此传感器可用于 [Home Assistant 能源仪表盘](/home-assistant/home-energy-management/)。
- **电流和电压**：充电桩上报时 L1、L2 和 L3 的测量值。
- **最大充电电流**：已配置的最大充电电流。
- **电缆额定值**和**熔断器**：充电桩上报的电气限制。
- **充电桩诊断**：电缆锁模式、访问级别、充电阶段、网络状态和 LED 亮度。

对于每台受支持的智能电表，该集成提供以千瓦时（kWh）为单位的今日、本月和今年家庭用电量传感器。这些值是来自 NexBlue 的周期总量，而不是持续递增的电量读数。

### 二进制传感器

该集成提供以下二进制传感器：

- **电缆锁状态**：充电电缆是否被充电桩锁定。
- **已启用充电**：充电桩上是否已启用充电。

### 开关

该集成为每台充电桩提供一个充电开关：

- 打开开关以开始充电。
- 关闭开关以停止充电。

如果充电桩处于离线状态或拒绝命令，Home Assistant 会报告命令失败。

### 数字

**电流限制**控件可在受支持的充电桩上调整 6 至 32 A 之间的动态充电电流限制。它只能在活动充电会话期间更改，并且不会更改已配置的最大充电电流。

动态限制在充电会话结束后仍然保留，并在充电桩重启时被清除。如果充电桩未上报动态电流限制，则该控件不可用。

## NexBlue 与自动化

在此初始版本中，NexBlue 不提供集成特定的触发器、条件或动作。您仍然可以将其传感器实体与标准的 Home Assistant 自动化一起使用，例如在充电完成时发送通知。

## 数据更新

NexBlue 集成使用云{% term polling %}。充电桩数据每分钟更新一次，智能电表用电量数据每五分钟更新一次。

## 已知限制

- 该集成需要 Home Assistant 与 NexBlue 云服务之间的互联网连接。
- 家庭用电量统计目前适用于 NexBlue Zen 智能电表，但不适用于 Zen CT 设备。
- 离线的充电桩仍然可见，但其实体将变为不可用，直到充电桩可以再次被访问。

## 故障排除

### 未显示任何充电桩

请确保充电桩在 NexBlue 应用中可见，并且已分配给用于配置该集成的同一 NexBlue 账户。

### 充电桩实体不可用

请检查充电桩在 NexBlue 应用中是否在线。如果在线，请验证 Home Assistant 是否可以访问互联网，并尝试重新加载 NexBlue 集成。

## 移除集成

此集成遵循标准的集成移除流程。

{% include integrations/remove_device_service.md %}
