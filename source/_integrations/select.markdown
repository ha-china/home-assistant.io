---
description: 有关如何使用 Home Assistant 管理选择（Select）实体的说明。
ha_release: 2021.7
ha_domain: select
---

**Select** {% term integration %} 管理选择实体的状态，并允许您对其进行控制。此集成允许其他集成为实体提供一组有限的可选选项。

{% include integrations/building_block_integration.md %}

## 选择状态

选择实体的 {% term state %} 是当前选中的选项。Home Assistant 界面显示该选项的标签。如果集成对其选项进行了翻译，标签可能与存储的选项不同。如果您编写模板或在 YAML 中编辑自动化，请使用存储的选项。

此外，实体还可以具有以下状态。每一项都显示界面标签，后跟存储的状态：

- **不可用**（`unavailable`）：实体当前不可用。
- **未知**（`unknown`）：状态尚不清楚。

{% include integrations/triggers_conditions_actions.md %}
