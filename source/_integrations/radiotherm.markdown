---
description: 在 Home Assistant 中集成 Radio Thermostat（3M Filtrete）温控器的说明。
ha_release: 0.7.6
ha_domain: radiotherm
---

**Radio Thermostat** {% term integration %}（集成）可让您控制来自 [Radio Thermostat](https://www.radiothermostat.com/) 或 [3M Filtrete](https://www.filtrete.com/) 的温控器。您的温控器必须已安装 Wi-Fi 模块并连接到您的网络。

{% include integrations/config_flow.md %}

## 时间同步

当集成加载时，如果设备当前不处于保持模式（hold mode），集成会自动同步时间，因为同步时间会禁用保持模式。

## 保持模式

如果您希望来自 Home Assistant 的温度设置覆盖温控器本身的温控计划，可以通过保持模式开关启用保持模式。

## 已知可正常工作的设备

- CT30 v1.75
- CT30 v1.92
- CT30 v1.94
- CT30 v1.99
- CT50 V1.09
- CT50 V1.88
- CT50 V1.92
- CT50 V1.94（也称为 Filtrete 3M50）
- CT80 Rev B1 V1.00
- CT80 Rev B2 V1.00
- CT80 Rev B2 V1.03
- CT80 Rev B2 V1.09

CT30 或 CT80 衍生的新型号应会被自动检测到，并且基本功能应可正常使用。
