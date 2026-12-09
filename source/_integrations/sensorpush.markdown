---
description: 如何将 SensorPush 设备集成到 Home Assistant 的说明。
ha_release: 2022.8
ha_domain: sensorpush
---

将 [SensorPush](https://www.sensorpush.com/) 设备集成到 Home Assistant。

## 需要激活

在您使用 iOS 或 Android 上的 SensorPush 应用程序激活设备之前，传感器实体（温度、湿度、大气压）将无法在 Home Assistant 中使用。

## 支持的设备

- [HT1 Temperature and Humidity Smart Sensor](https://www.sensorpush.com/products/p/ht1)
- [HT.w Water-Resistant Temperature / Humidity Smart Sensor](https://www.sensorpush.com/products/p/ht-w)
- [HTP.xw Extreme Accuracy Water-Resistant Temperature / Humidity / Barometric Pressure Smart Sensor](https://www.sensorpush.com/products/p/htp-xw)

一旦[蓝牙](/home-assistant/integrations/bluetooth)集成启用并正常工作，SensorPush 集成将自动发现设备。

{% include integrations/config_flow.md %}
