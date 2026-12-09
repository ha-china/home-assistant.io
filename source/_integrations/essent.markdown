---
description: 监控来自荷兰 Essent 的动态能源价格
ha_release: 2025.12
ha_domain: essent
---

**Essent** {% term integration %} 集成为荷兰拥有动态合同（Dynamic Contracts）的 Essent 客户监控动态能源价格。

价格数据从 Essent 的公开 API 获取，无需身份验证。该集成提供实时的电力和天然气价格信息。

{% note %}
这是一个使用 Essent 公开 API 的社区集成，并非由 Essent 官方提供。
{% endnote %}

{% include integrations/config_flow.md %}

## 传感器

该集成提供以下传感器：

### 电力

为电力价格创建以下传感器：

- **当前电价** - 当前每小时的电价（每千瓦时，含增值税）
- **下一时段电价** - 下一小时的电价（每千瓦时）（[默认禁用](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)）
- **今日平均电价** - 今日所有小时电价的平均值
- **今日最低电价** - 今日的最低电价（默认禁用）
- **今日最高电价** - 今日的最高电价（默认禁用）
- **当前电价（不含增值税）** - 当前每小时价格（不含增值税）（默认禁用）
- **当前电力增值税** - 当前价格中的增值税部分（默认禁用）
- **当前电力市场价格** - 当前价格中的现货市场部分（默认禁用）
- **当前电力采购费** - 供应商采购费部分（默认禁用）
- **当前电力税** - 当前价格中的税费部分（默认禁用）

### 天然气

为天然气价格创建以下传感器：

- **当前天然气价格** - 当前的每日天然气价格（每立方米，含增值税）
- **下一时段天然气价格** - 下一日的天然气价格（每立方米）（默认禁用）
- **当前天然气价格（不含增值税）** - 当前的每日价格（不含增值税）（默认禁用）
- **当前天然气增值税** - 当前价格中的增值税部分（默认禁用）
- **当前天然气市场价格** - 当前价格中的现货市场部分（默认禁用）
- **当前天然气采购费** - 供应商采购费部分（默认禁用）
- **当前天然气税** - 当前价格中的税费部分（默认禁用）

## 数据更新

API 每小时轮询一次以获取价格数据。每次调用会获取今天和明天（如有）的所有小时价格。明天的价格通常在中欧时间（CET）12:00 之后发布电力价格，19:00 之后发布天然气价格。

传感器在整点使用缓存的 API 数据进行更新，因此它们会推进到当前价格，而无需在轮询之间进行额外的 API 调用。

## 示例

### 智能电动汽车充电

在电价最低时为您的电动汽车充电：

```yaml
alias: Charge EV at lowest price
triggers:
  - trigger: template
    value_template: >-
      {{ states('sensor.essent_current_electricity_price') ==
      states('sensor.essent_lowest_electricity_price_today') }}
actions:
  - action: switch.turn_on
    target:
      entity_id: switch.ev_charger
```

## 故障排除

### 传感器显示“不可用”或“未知”

如果您的传感器显示不可用或未知状态，请检查以下内容：

1. **网络连接**：验证 Home Assistant 是否可以访问 `essent.nl`
   - 检查您的网络和防火墙设置
   - 验证互联网连接

2. **API 服务状态**：Essent 的 API 可能暂时不可用
   - 检查 {% my logs title="Settings → System → Logs" %} 中的错误信息
   - 等待并检查数据是否在一小时内恢复

### 价格与我的 Essent 账户不符

该集成显示的是来自 Essent 公开 API 的基础价格。您的实际账单可能因以下原因而有所不同：

- 个人合同调整
- 您账户特有的额外费用
- 舍入差异

如需与账单一致的价格，请参考您的 Essent 客户门户。

## 移除集成

{% include integrations/remove_device_service.md %}
