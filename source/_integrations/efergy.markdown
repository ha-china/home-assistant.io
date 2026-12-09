---
description: 如何在 Home Assistant 中集成 Efergy 设备的说明。
ha_release: pre 0.7
ha_domain: efergy
---

将您的 [Efergy](https://efergy.com) 电表信息集成到 Home Assistant 中。

{% include integrations/config_flow.md %}

## 设置

要获取应用令牌：

1. 登录您的 Efergy 账户
2. 前往设置页面
3. 点击应用令牌
4. 点击“添加令牌”

## 集成实体

将创建以下传感器：

- **用电功率**：显示电力消耗的即时汇总值。对于家庭中连接的每个传感器，也会创建一个实体。如果仅检测到一个传感器，该实体将[默认禁用](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)。
- **每日消耗**：显示当天的能源消耗。（默认禁用）
- **每周消耗**：显示本周的能源消耗。（默认禁用）
- **每月消耗**：显示本月的能源消耗。
- **每年消耗**：显示今年的能源消耗。（默认禁用）
- **能源预算**：显示本月预算的当前状态。
- **每日费用**：显示当天的消耗费用。（默认禁用）
- **每周费用**：显示本周的消耗费用。（默认禁用）
- **每月费用**：显示本月的消耗费用。
- **每年费用**：显示今年的消耗费用。（默认禁用）
