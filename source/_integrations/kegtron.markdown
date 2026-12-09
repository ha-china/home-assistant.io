---
description: 关于如何将 Kegtron Smart Keg Monitor（第一代）集成到 Home Assistant 的说明。
ha_release: '2022.10'
ha_domain: kegtron
---

将 [Kegtron](https://kegtron.com/) Smart Keg Monitor（第一代）设备集成到 Home Assistant。

支持的设备：

- KT-100
- KT-200

{% include integrations/config_flow.md %}

启用并正常使用 [Bluetooth](/home-assistant/integrations/bluetooth) 集成后，Kegtron 集成会自动发现设备。

该集成仅支持通过 Bluetooth LE 通信的第一代 Smart Keg Monitor 设备。
