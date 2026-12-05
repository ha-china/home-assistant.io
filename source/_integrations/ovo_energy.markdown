---
description: 将 OVO Energy 与 Home Assistant 集成的说明。
ha_release: 0.114
ha_domain: ovo_energy
---

**OVO Energy** {% term integration %}（集成）允许您在 Home Assistant 中监控您的能源消耗数据。

目前，此集成仅支持英国的 OVO Energy。

{% include integrations/config_flow.md %}

## 传感器

此集成为 OVO Energy 提供了几个传感器：

- Last Electricity Reading - 上一次电表读数消耗量（kWh）。
- Last Gas Reading - 上一次燃气表读数消耗量（kWh）。
- Last Electricity Cost - 上一次电表读数的电费。
- Last Gas Cost - 上一次燃气表读数的燃气费。
