---
description: 通过 Bluetooth LE 设置 Airthings 设备的说明。
ha_release: '2022.11'
ha_domain: airthings_ble
---

将 Airthings BLE {% term sensors %} 集成到 Home Assistant 中。

[Airthings](https://www.airthings.com/) 提供多种用于测量空气质量的 {% term devices %}。最初专注于氡气传感器，每台设备都提供多个不同的传感器，用于监测家中常见的、会导致空气质量变差的污染物。

## 前提条件

- 一台受支持的 Airthings 设备（参见[支持的设备](#supported-devices)），位于您的 Home Assistant 主机或支持主动连接的 [Bluetooth 代理](/home-assistant/connectivity/bluetooth/#remote-adapters-bluetooth-proxies)的蓝牙范围内。
- 一个正常工作的 [Bluetooth](/home-assistant/integrations/bluetooth) 集成。
- 设备必须使用蓝牙连接。除 Wave Gen. 1 外，所有受支持的设备都可以改用 SmartLink 连接，以附近的 Airthings 设备作为集线器。
  - 此时，只有在您向设备挥手或按下其按钮后，蓝牙才会短暂开启，Home Assistant 无法读取它。
  - 尚未设置连接方式的 Wave Enhance 或 Corentium Home 2 也是如此。参见[从 SmartLink 切换到蓝牙](#switching-from-smartlink-to-bluetooth)。
- 设备固件为最新版本。在添加设备之前，请先在 Airthings 应用中更新固件。

### 从 SmartLink 切换到蓝牙

设备只能使用 SmartLink 或蓝牙其中一种方式，不能同时使用。如果设备当前通过 SmartLink 向 Airthings 应用发送实时读数，切换到蓝牙将停止实时读数。

如果在添加设备时 Airthings 应用提供了 SmartLink 选项，请选择 **I prefer to connect with Bluetooth**。对于已添加的设备：

1. 在 Airthings 应用中，打开设备的设置。**Connectivity** 会显示设备使用的是 SmartLink 还是蓝牙。
2. 选择 **Reset connectivity**。
3. 确保设备已通电，并靠近设备。向 Wave Plus、Wave Radon 或 Wave Mini 挥手，或按下 Wave Enhance 或 Corentium Home 2 上的按钮，以便应用能够通过蓝牙连接到它。
4. 再次选择 **Reset connectivity**。这将清除 SmartLink 配置并将设备切换到蓝牙，而不会影响您的传感器数据。在 Wave Plus、Wave Radon 或 Wave Mini 上，请取出电池，并在应用提示时重新装入。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Device:
  description: "要添加的 Airthings 设备。设备按型号和序列号显示。"
{% endconfiguration_basic %}

一旦 [Bluetooth](/home-assistant/integrations/bluetooth) 集成启用并正常工作，Airthings BLE 集成将自动发现设备。其中包括设备名称及其序列号。

有两种方法可以获取 Airthings 设备的 10 位序列号：
1. 在设备背面，位于磁性背板下方。
2. 在 Airthings 应用中，打开设备的设置。序列号列在那里。

此集成使用序列号的后 6 位数字。

## 支持的设备

- Wave Gen. 1
- Wave Radon
- Wave Mini
- Wave Plus
- Wave Enhance
- Corentium Home 2

## 传感器

根据设备型号添加到 Home Assistant 的传感器实体：
- 湿度
- 照度
- 气压（相对气压，取决于住宅海拔）
- 氡 1 天和长期平均值，以及等级
- 氡 7 天、30 天和 1 年平均值，以及等级（Corentium Home 2）。7 天和 30 天传感器默认禁用。
- 温度
- VOC
- Co2
- 电池电量

## 移除集成

{% include integrations/remove_device_service.md %}
