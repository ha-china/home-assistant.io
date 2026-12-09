---
description: 关于如何将在蓝牙模式下配置的 RAPT Pill 比重计集成到 Home Assistant 的说明。
ha_release: 2023.5
ha_domain: rapt_ble
---

将 [RAPT Pill](https://kegland.com.au/products/yellow-rapt-pill-hydrometer-thermometer-wifi-bluetooth) 比重计集成到 Home Assistant。

{% include integrations/config_flow.md %}

一旦 [Bluetooth](/home-assistant/integrations/bluetooth) 集成启用并正常工作，RAPT Pill BLE 集成将自动发现设备。必须在 Settings - Telemetry method 中将 RAPT Pill 切换到蓝牙模式。详细说明请参阅[用户手册](https://cdn.shopify.com/s/files/1/0667/3019/7248/files/KL20596_-_RAPT_Pill_Hydrometer_and_Thermometer_Quick_Start_Guide.pdf)。

## 支持的设备

- [RAPT Pill Hydrometer & Thermometer](https://kegland.com.au/products/yellow-rapt-pill-hydrometer-thermometer-wifi-bluetooth)
