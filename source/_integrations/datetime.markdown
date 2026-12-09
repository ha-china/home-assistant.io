---
description: 在 Home Assistant 中设置日期/时间实体的说明。
ha_release: '2023.6'
ha_domain: datetime
---

**日期/时间**（Date/Time）{% term integration %} 用于控制和监控设备上的时间戳。

{% include integrations/building_block_integration.md %}

如果您正在寻找创建日期/时间实体的方法，请查看[日期/时间辅助元素](/home-assistant/integrations/input_datetime)。

## 日期/时间状态

日期/时间实体的状态是实际的日期和时间值。状态值采用 UTC 格式 YYYY-MM-DDTHH:MM:SS+00:00。例如，`2020-01-01T12:00:00+00:00`。Home Assistant 界面会以您本地的日期和时间格式显示日期和时间。

此外，该实体还可以具有以下状态。每一项都显示界面标签，后跟存储的状态：

- **不可用**（`unavailable`）：实体当前不可用。
- **未知**（`unknown`）：状态尚不清楚。

{% include integrations/actions.md %}
