---
description: 此集成为门提供自动化触发器和条件。
ha_release: 2026.4
ha_domain: door
---

**门（Door）**{% term integration %} 为表示门的实体提供自动化触发器和条件。使用它可以在前门打开时做出反应、检查露台门是否仍然打开，或围绕车库门构建自动化。

它适用于使用 `door` 设备类别的 `binary_sensor` 和 `cover` 实体。此集成无需任何设置或配置。当其他集成提供受支持的门实体时，它会自动可用。

## 支持的实体

门集成适用于以下使用 `door` 设备类别的实体类型：

- `binary_sensor`，例如入口门、露台门或室内门上的门磁传感器
- `cover`，例如能够报告其打开或关闭状态的车库门

## 配置

门集成不需要任何配置。

{% include integrations/triggers_conditions_actions.md %}

## 已知限制

只有使用 `door` 设备类别的实体才会出现在这些触发器和条件中。如果您的设备以其他实体类型或设备类别呈现，则它在此处将不可用。
