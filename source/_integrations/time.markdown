---
description: 在 Home Assistant 中设置时间实体的说明。
ha_release: '2022.12'
ha_domain: time
---

**Time**（时间）{% term integration %} 用于控制和监测设备上的时间。

{% include integrations/building_block_integration.md %}

如果您想创建类似的实体，请查看[日期/时间辅助元素](/home-assistant/integrations/input_datetime)。

## 时间状态

时间{% term entity %}的{% term state %}是一个时间，以 HH:MM:SS 格式存储，例如 `07:30:00`。如果时间包含秒的小数部分，则跟在秒之后，例如 `07:30:00.500000`。Home Assistant 界面会以您的本地时间格式显示时间。

此外，该实体还可以具有以下状态。每一项都显示界面标签，后跟存储的状态：

- **不可用**（`unavailable`）：实体当前不可用。
- **未知**（`unknown`）：状态尚不清楚。

{% include integrations/actions.md %}
