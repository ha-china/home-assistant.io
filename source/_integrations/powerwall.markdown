---
description: 关于如何将 Tesla Powerwall 集成到 Home Assistant 的说明。
ha_release: 0.108
ha_domain: powerwall
---

**Tesla Powerwall** {% term integration %} 集成允许你将 [Tesla Powerwall](https://www.tesla.com/powerwall) 集成到 Home Assistant 中。

## 支持的设备

以下设备已知可被该集成支持：
- Tesla Powerwall 2
- Tesla Powerwall 3（有限支持）

## 不支持的设备

以下设备不被该集成支持：
- Tesla Powerwall 1

## 前提条件

在设置该集成之前，请确保你拥有以下信息：

- IP 地址：分配给你的 Powerwall 或 Backup Gateway 的本地 IP 地址。Home Assistant 可能会自动发现它。如果没有，请检查你的路由器或 DHCP 服务器以找到分配给该设备的地址。
- 密码：
  - 如果 Backup Gateway 内部印有密码，请使用该密码的最后 5 个字符。
  - 如果没有单独的密码，请使用 Backup Gateway 序列号的最后 5 个字符。你可以在 Tesla 应用中找到序列号。

{% include integrations/config_flow.md %}

## 支持的功能

目前 Home Assistant 中支持以下设备类型：

- [二进制传感器](#binary-sensor)
- [传感器](#sensor)
- [开关](#switch)

### 二进制传感器

每个 Backup Gateway 会添加以下二进制传感器：

- Grid Services - 开/关
- Grid Status - 开/关
- Powerwall Charging - 充电中/未充电
- Powerwall Connected to Tesla - 已连接/未连接
- Powerwall Status - 开/关

### 传感器

每个 Backup Gateway 会添加以下传感器，数据为所有 Powerwall 的汇总值：

- Powerwall Backup Reserve - 为电网停电预留的能量（%）
- Powerwall Battery Now - 功率（kW）（充电时为负值）
- Powerwall Charge - 剩余电量百分比（%）
- Powerwall Generator Now - 功率（kW）（如适用）
- Powerwall Load Now - 功率（kW）
- Powerwall Solar Now - 功率（kW）（如适用）
- Powerwall Site Now - 功率（kW）（向电网输出时为负值）
- Powerwall Backup Reserve - 为电网停电预留的电池电量百分比（%）
- Frequency/ Average Current/ Average Voltage Now - 单位分别为赫兹、安培和伏特

以下传感器测量累计能量流动：

- Powerwall Solar Export - 输出的太阳能（kWh）
- Powerwall Solar Import - 输入的太阳能（kWh）（通常接近零）
- Powerwall Site Export - 输出的站点能量（kWh）
- Powerwall Site Import - 输入的站点能量（kWh）
- Powerwall Battery Export - 输出的电池能量（kWh）
- Powerwall Battery Import - 输入的电池能量（kWh）
- Powerwall Load Export - 输出的负载能量（kWh）（通常为零）
- Powerwall Load Import - 输入的负载能量（kWh）
- Powerwall Generator Export - 输出的发电机能量（kWh）
- Powerwall Generator Import - 输入的发电机能量（kWh）

每块连接到 Powerwall Gateway 的电池都会有一个 Powerwall 电池设备，并带有以下传感器：
- Powerwall Battery Capacity - 能量（kWh）
- Powerwall Battery Remaining - 剩余能量（kWh）
- Frequency/ Average Current/ Average Voltage Now - 单位分别为赫兹、安培和伏特
- Powerwall Battery Power - 电池功率（kW）（充电时为负值）
- Powerwall Battery Export - 输出的电池能量（kWh）
- Powerwall Battery Import - 输入的电池能量（kWh）
- Powerwall Grid State - 电池电网合规状态


### 开关

Powerwall Backup Gateway 会添加以下开关：

- Off-Grid operation - 让你的 Powerwall 离网运行（模拟电网停电）

### 设备信息

- 型号
- 固件版本

## 已知限制

### Powerwall 3 支持

Powerwall 3 暴露的本地 HTTP API 比 Powerwall 2 更受限制。因此，当 Home Assistant 连接到其中一种网关时，某些实体和功能不可用：

- Off-Grid operation
- Powerwall Backup Reserve
- 单电池传感器（Powerwall Battery Capacity、Powerwall Battery Remaining、Powerwall Battery Power、Frequency/Average Current/Average Voltage Now、Powerwall Battery Export、Powerwall Battery Import、Powerwall Grid State）
- Powerwall Status 和 Powerwall Connected to Tesla 二进制传感器

汇总传感器（功率流动、电量、累计能量）以及 Grid Status / Grid Services / Powerwall Charging 二进制传感器仍然可用。
