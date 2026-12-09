---
description: 关于如何在 Home Assistant 中设置日期（date）实体的说明。
ha_release: '2023.6'
ha_domain: date
---

**Date**（日期）{% term integration %} 用于控制和监控设备上的日期。

{% include integrations/building_block_integration.md %}

如果您正在寻找创建类似实体的方法，请查看[日期/时间辅助元素](/home-assistant/integrations/input_datetime)。

## 日期状态

日期实体的状态是日期，以 YYYY-MM-DD 格式存储，例如 `2020-01-01`。Home Assistant 界面会以您本地的日期格式显示该日期。

此外，该实体还可以具有以下状态。每一项都显示界面标签，其后是存储的状态：

- **不可用**（`unavailable`）：实体当前不可用。
- **未知**（`unknown`）：状态尚不可知。

{% include integrations/actions.md %}
