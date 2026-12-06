---
description: 将 V2C Trydan EVSE 与 Home Assistant 集成的说明。
ha_release: '2023.12'
ha_domain: v2c
---

**V2C** {% term integration %} 允许在 Home Assistant 中监控和控制本地的 [V2C](https://v2charge.com/trydan/) Trydan EVSE。

Home Assistant 目前支持以下平台：

- [二进制传感器](#binary-sensor)
- [传感器](#sensor)
- [数字](#number)
- [选择](#select)
- [灯](#light)
- [开关](#switch)

## 前提条件

要配置 V2C 集成，您需要输入 Trydan EVSE 的 IP 地址。

{% include integrations/config_flow.md %}

## 二进制传感器

V2C 集成目前提供以下二进制传感器：

- connected：指示 EVSE 是否已连接到车辆
- charging：指示正在进行的充电会话
- ready：指示您可以断开与车辆的连接

## 传感器

V2C 集成目前提供以下传感器：

- charge_power：当前为车辆充电的功率。
- charge_energy：当前充电会话中传输到车辆的电能。
- charge_time：当前充电会话所花费的时间。
- meter_error：来自 EVSE 的关于动态功率控制模式相关错误的信息。在不使用该模式时可以忽略。
- house_power：您家庭消耗的功率。如果您安装并配置了 V2C 应用中随您的 <abbr title="electric vehicle supply equipment">EVSE</abbr>（电动汽车供电设备）附带的 <abbr title="current transformer">CT</abbr>（电流互感器）钳形表的设置，则此数据可用。
- fv_power：您的光伏系统产生的功率。如果您安装并配置了 V2C 应用中随您的 <abbr title="electric vehicle supply equipment">EVSE</abbr>（电动汽车供电设备）附带的 <abbr title="current transformer">CT</abbr>（电流互感器）钳形表的设置，则此数据可用。
- battery_power：输送至家用电池的功率。如果您安装并配置了 V2C 应用中随您的 <abbr title="electric vehicle supply equipment">EVSE</abbr>（电动汽车供电设备）附带的 <abbr title="current transformer">CT</abbr>（电流互感器）钳形表的设置，则此数据可用。

## 数字

V2C 集成目前提供以下数字实体（entity）：

- intensity：用于为车辆充电的电流
- voltage_installation：安装电压

## 选择

V2C 集成目前提供以下选择实体：

- charge_mode：将充电模式设置为单相或三相。
## 灯

V2C 集成目前提供以下灯：

- Logo LED：指示 V2C 标志背后的灯。
- Light LED：指示充电器的灯。

## 开关

V2C 集成目前提供以下开关：

- pause session：暂停充电会话
- lock EVSE：禁用 EVSE
- charge point timer：仅允许在预定义时间段内充电（在移动应用中设置）
- dynamic intensity modulation：启用动态电流调制
- pause dynamic control modulation：暂停动态控制调制
