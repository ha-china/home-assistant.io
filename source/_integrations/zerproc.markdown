---
description: 在 Home Assistant 中集成 Zerproc 蓝牙灯的说明。
ha_release: '0.110'
ha_domain: zerproc
---

此{% term integration %}会发现附近的 Zerproc 灯并将其添加到 Home Assistant。

{% include integrations/config_flow.md %}

该{% term integration %}会扫描附近的设备，如果找到任何设备即完成配置。无需额外配置。该集成将每 60 秒执行一次 BLE 扫描以搜索新设备。
