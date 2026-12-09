---
description: 有关如何将 Sensirion BLE 设备集成到 Home Assistant 的说明。
ha_release: '2022.12'
ha_domain: sensirion_ble
---

将使用 [Sensirion](https://sensirion.com/) BLE 协议的传感器集成到 Home Assistant 中。

{% include integrations/config_flow.md %}

一旦 [Bluetooth](/home-assistant/integrations/bluetooth) 集成启用并正常工作，Sensirion BLE 集成将自动发现设备。

## 支持的设备

- [Sensirion MyCO2 Gadget](https://sensirion.com/products/catalog/SCD4x-CO2-Gadget/)
- [Sensirion SHT4x Smart Gadget](https://www.sensirion.com/products/catalog/SHT4x-Smart-Gadget)
- [Sensirion SHT31 Gadget](https://developer.sensirion.com/archive/platforms/sht31-smart-gadget-development-kit/)（未经测试）
