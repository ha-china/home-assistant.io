---
description: 将 Ruuvi BLE 设备集成到 Home Assistant 的说明。
ha_release: '2022.12'
ha_domain: ruuvitag_ble
---

将 [Ruuvi](https://ruuvi.com/) 的 RuuviTag 和 Ruuvi Air BLE 设备集成到 Home Assistant 中。

{% include integrations/config_flow.md %}

一旦 [Bluetooth](/home-assistant/integrations/bluetooth) 集成启用并正常工作，Ruuvi BLE 集成将自动发现受支持的设备。

如果您的 Ruuvi 设备未被发现，请确保将其更新到[最新固件](https://ruuvi.com/software-update/)。

## 受支持的设备

- [RuuviTag](https://ruuvi.com/ruuvitag/) - 环境传感器标签
- [RuuviTag Pro](https://ruuvi.com/ruuvitag-pro/) - 重型环境传感器标签
- [Ruuvi Air](https://ruuvi.com/air/) - 空气质量监测仪（自 Home Assistant 2025.11 起）
