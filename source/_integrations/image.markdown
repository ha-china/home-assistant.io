---
description: 关于如何在 Home Assistant 中集成图像的说明。
ha_release: 2023.7
ha_domain: image
---

**Image** {% term integration %} 集成允许其他集成显示静态图像。

{% include integrations/building_block_integration.md %}

## 图像状态

图像实体（entity）的 {% term state %} 是一个时间戳，显示图像上次更改的日期和时间，例如 `2026-01-01T12:00:00.123456+00:00`。Home Assistant 界面会以您本地的日期和时间格式显示它。

此外，该实体还可以具有以下状态。每一项都显示界面标签，后跟存储的状态：

- **不可用**（`unavailable`）：实体当前不可用。
- **未知**（`unknown`）：状态尚不清楚。

{% include integrations/actions.md %}
