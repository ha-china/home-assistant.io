---
description: 如何将 SensorPush Cloud 设备集成到 Home Assistant 的说明。
ha_release: 2025.3
ha_domain: sensorpush_cloud
---

将 [SensorPush Cloud](https://www.sensorpush.com/) 设备集成到 Home Assistant。

## 先决条件

使用 Cloud API 需要 [G1 WiFi Gateway](https://www.sensorpush.com/products/p/g1-gateway)。要激活 API 访问权限，请登录 [Gateway Cloud Dashboard](https://dashboard.sensorpush.com/) 并同意服务条款。

在您使用 iOS 或 Android 上的 SensorPush 应用激活设备之前，传感器实体（温度、湿度、气压）将无法在 Home Assistant 中使用。

## 支持的设备

- [HT1 Temperature and Humidity Smart Sensor](https://www.sensorpush.com/products/p/ht1)
- [HT.w Water-Resistant Temperature / Humidity Smart Sensor](https://www.sensorpush.com/products/p/ht-w)
- [HTP.xw Extreme Accuracy Water-Resistant Temperature / Humidity / Barometric Pressure Smart Sensor](https://www.sensorpush.com/products/p/htp-xw)

{% include integrations/config_flow.md %}

{% configuration_basic %}
Email:
  description: "您用于登录 Gateway Cloud Dashboard 的电子邮件地址。"
Password:
  description: "您用于登录 Gateway Cloud Dashboard 的密码。"
{% endconfiguration_basic %}

## 传感器

对于每个设备，将创建以下*传感器*：

| 传感器                 | 描述                                                   |
| :--------------------- | :------------------------------------------------------------ |
| `altitude`             | 测量海拔。([默认禁用](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity))                  |
| `atmospheric_pressure` | 测量气压。（默认禁用）       |
| `battery_voltage`      | 测量电池电压。（默认禁用）           |
| `dewpoint`             | 测量露点。（默认禁用）                 |
| `humidity`             | 测量相对湿度。                               |
| `signal_strength`      | 测量蓝牙信号强度。（默认禁用） |
| `temperature`          | 测量温度。                                     |
| `vapor_pressure`       | 测量蒸气压亏缺。（默认禁用）    |

## 数据更新

该集成每 60 秒{% term polling polls %}一次 SensorPush 云。 [SensorPush Gateway Cloud API](https://www.sensorpush.com/gateway-cloud-api) 允许每分钟最多请求一次。如果您自定义轮询，请使用至少 60 秒的间隔。

## 已知限制

- `atmospheric_pressure` 在 HT1 和 HT.w 系列设备上不可用。

## 移除集成

此集成遵循标准的集成移除流程。无需额外步骤。

{% include integrations/remove_device_service.md %}
