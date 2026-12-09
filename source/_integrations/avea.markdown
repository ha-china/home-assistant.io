---
description: 将 Elgato Avea 与 Home Assistant 集成的说明。
ha_release: 0.97
ha_domain: avea
---

**Elgato Avea** {% term integration %} 允许您通过 Home Assistant 控制 Avea 蓝牙灯泡。

## 支持的设备

- Elgato Avea 灯泡

{% include integrations/config_flow.md %}

启用 [Bluetooth](/home-assistant/integrations/bluetooth) 集成并正常工作后，Elgato Avea 集成会自动发现灯泡。如果灯泡未被自动发现，您可以手动添加该集成，并通过蓝牙地址进行选择。
