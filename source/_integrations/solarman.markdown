---
description: 将您的 Solarman 设备与 Home Assistant 集成的说明。
ha_release: 2026.4
ha_domain: solarman
---

Solarman {% term integration %} 支持 Home Assistant 与您的 [Solarman](https://www.solarmanpv.com/) 设备之间进行直接的本地通信。该方案通过安全的本地通信，提供对能源生产与消耗的实时监测，并支持设备控制。

## 使用场景

- 实时监测能源使用情况。
- 远程控制设备。
- 为您的电器自动化定时计划。

## 支持的设备

目前，该集成支持以下设备：

- SP-2W-EU：用于能源监测（功耗、电压、电流）和远程插座控制的智能插头。
- P1-2W：用于监测 P1 电表运行状态和用电数据的 P1 电表读取器。
- MR1-D5-W/MR1-D5-WR：适用于住宅及小型商业和工业场景的双向电能计量智能电表。

## 前提条件

1. 将您的 Solarman 设备和 Home Assistant 连接到同一本地网络。
2. 确保 Solarman 设备已通电并获取了网络 IP 地址。您可以从应用程序或路由器中获取该 IP 地址。
3. 通过应用程序启用设备的 API。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Host:
  description: "您设备的 IP 地址。您可以在路由器或应用程序中找到它。"
{% endconfiguration_basic %}

## 支持的功能

Solarman 集成主要提供关于设备所测量数据的传感器。

### SP-2W-EU

SP-2W-EU 提供以下传感器：

- 功率（W）
- 电压（V）
- 电流（A）
- 正向有功电能（kWh）
- 反向有功电能（kWh）

### P1-2W

P1-2W 提供以下传感器：

- SN：P1 电表的序列号
- 设备版本：P1 电表的版本
- 总实际电能 - 低费率（kWh）
- 总实际电能 - 普通费率（kWh）
- 总实际回馈电能 - 低费率（kWh）
- 总实际回馈电能 - 普通费率（kWh）
- AC A 相电流（A）
- AC B 相电流（A）
- AC C 相电流（A）
- AC A 相电压（V）
- AC B 相电压（V）
- AC C 相电压（V）
- 总实际功率（kW）
- 总实际回馈功率（kW）
- A 相有功功率（kW）
- B 相有功功率（kW）
- C 相有功功率（kW）
- A 相有功回馈功率（kW）
- B 相有功回馈功率（kW）
- C 相有功回馈功率（kW）
- 总燃气消耗量（m³）

### MR1-D5-W/MR1-D5-WR

MR1-D5-W/MR1-D5-WR 提供以下传感器：

- SN：电表的序列号
- 电压（V）
- 电流（A）
- 有功功率（W）
- 视在功率（W）
- 无功功率（W）
- 功率因数：有功功率与视在功率之比
- 频率（Hz）
- 总实际电能（kWh）
- 总实际回馈电能（kWh）

## Solarman 自动化示例

### 自动化：电压超过阈值时通知

当 Solarman 电压传感器的读数在 5 分钟内持续高于您选择的阈值时，此蓝图会创建一条持久通知。导入蓝图后，请选择一个单位为 V 的电压传感器并设置您的阈值。

{% blueprint_example blueprint="solarman/solarman_voltage_threshold_notification.yaml" %}

## 数据更新

**Solarman 集成**每 30 秒{% term polling "polling 轮询" %}一次设备数据。

## 已知限制

该集成不提供配置设备的功能，此项操作可以通过制造商的应用程序完成。

## 故障排除

### 无法添加设备或获取数据

1. 确保设备已通电且运行正常。
2. 确认设备和 Home Assistant 都连接到同一本地网络。
3. 确保设备的 IP 地址正确且未发生变化。
4. 在应用程序中检查设备设置，确保 API 已启用。

查看 Home Assistant 日志以获取更多信息。

## 移除集成

此集成遵循标准的集成移除流程。

{% include integrations/remove_device_service.md %}
