---
description: 有关如何在 Home Assistant 中集成 EnergyZero 的说明。
ha_release: 2023.2
ha_domain: energyzero
---

**EnergyZero** {% term integration %} 集成将 [EnergyZero](https://www.energyzero.nl/) API 平台与 Home Assistant 集成在一起。

该集成可以从 EnergyZero 获取动态电价/燃气价格，帮助您了解当天的价格走势，并据此调整您的用电量。

作为 EnergyZero 经销商的合作伙伴：

- [ANWB Energie](https://www.anwb.nl/huis/energie/anwb-energie)
- [Energie van Ons](https://www.energie.vanons.org)
- [GroeneStroomLokaal](https://www.groenestroomlokaal.nl)
- [Mijndomein Energie](https://www.mijndomein.nl/energie)
- [SamSam](https://www.samsam.nu)
- [ZonderGas](https://www.zondergas.nu)

{% include integrations/config_flow.md %}

{% include integrations/option_flow.md %}

{% configuration_basic %}
Electricity price interval:
  description: "电价按小时显示请选择 **Hourly**（默认），按 15 分钟显示请选择 **Quarter-hourly**。"
{% endconfiguration_basic %}

所选的时间间隔适用于今天和明天的市场电价与全包电价及其传感器。更改此选项会自动重新加载集成。燃气价格和轮询间隔不受影响。

[Get energy prices 动作](/home-assistant/actions/energyzero.get_energy_prices/) 有自己的 **Price type** 和 **Interval** 选项。无论此处选择的时间间隔如何，它默认返回每小时的市场价格。

## 使用场景

使用[能源仪表盘](/home-assistant/energy)通过这些传感器跟踪费用：

- **Current all-in price**：基于 EnergyZero 全包价格的电费
- **Current market price**：仅电费中的市场成分
- **Current hour**：基于燃气市场价格的燃气费用

要在仪表盘图表中显示价格，请使用带有[模板传感器](#prices-sensor-with-response-data)的动作之一。

## 数据更新

该集成每 10 分钟轮询一次 EnergyZero API，以更新 Home Assistant 中的数据。

## 已知限制

市场价格包含增值税（VAT），但不包含能源税和采购成本。燃气传感器仅提供市场价格。

全包电价传感器使用 EnergyZero 的费率。如果您的合同使用不同的费率，可以使用[模板传感器](#all-in-price-sensor)自行计算价格。集成中没有配置合同费率的选项。

## 传感器

EnergyZero 集成为燃气和电价创建多个传感器实体。

### 电力市场价格

每天 **UTC 时间 14:00** 左右，会发布次日的电力价格。

市场电价传感器提供：

- **Current market price** 和 **Next market price**
- 当天的 **Average market price**
- 当天的 **Minimum market price**
- 当天的 **Maximum market price**
- **Highest market price time**
- **Lowest market price time**
- **Market percentage of maximum**
- **Market periods priced equal or lower**

**Current market price** 传感器显示当前电价时段的价格。**Next market price** 传感器显示一小时或 15 分钟后的价格，具体取决于所选的 **Electricity price interval**。

**Market periods priced equal or lower** 传感器统计今天价格低于或等于当前市场价格的价格时段数量。它报告一个无单位的计数。

现有的市场传感器保留其实体 ID，因此您的自动化和模板在传感器重命名后仍可继续使用。

### 全包电价

该集成还提供五个传感器，用于显示 EnergyZero 包含增值税的全包电价：

- **Current all-in price**
- **Next all-in price**
- 当天的 **Average all-in price**
- 当天的 **Minimum all-in price**
- 当天的 **Maximum all-in price**

当前和下一个价格与市场传感器遵循相同的时间间隔。这两组传感器都显示在 **Electricity price** 设备上。

### 燃气市场价格

对于动态燃气价格，由于价格在 24 小时内始终固定，因此仅创建显示 `current` 和 `next hour` 价格的实体；新价格每天早上 **UTC 时间 05:00** 发布。

{% include integrations/actions.md %}

## 示例

### 自动化：当电价较低时运行动作

此示例在当前电价低于 €0.10/kWh 时运行动作。

```yaml
alias: "EnergyZero low electricity price"
triggers:
  - trigger: numeric_state
    entity_id: sensor.energyzero_today_energy_current_hour_price
    below: 0.10
actions:
  - action: notify.send_message
    target:
      entity_id: notify.my_device
    data:
      message: "The current electricity price is below €0.10/kWh."
```

### 自动化：在最低价格时刻运行动作

此示例在到达今天的最低电价时刻时运行动作。

```yaml
alias: "EnergyZero lowest electricity price time"
triggers:
  - trigger: time
    at: sensor.energyzero_today_energy_lowest_price_time
actions:
  - action: notify.send_message
    target:
      entity_id: notify.my_device
    data:
      message: "The lowest electricity price time for today has started."
```

## 模板

您可以选择创建模板传感器，以便在图表中显示价格，或使用自己的合同费率计算电价。

### 带响应数据的价格传感器

要使用动作的响应数据，您可以创建一个每小时更新的模板传感器。

`energyzero.get_energy_prices` 动作为每个小时的电价时段返回一个条目。`energyzero.get_gas_prices` 动作为每个 24 小时的燃气价格时段返回一个条目。

每个价格条目包含 `price`、`timestamp`、`start` 和 `end`。`start` 为包含边界，`end` 为不包含边界。为了向后兼容，`timestamp` 等于 `start`。

```yaml
template:
  - trigger:
      - trigger: time_pattern
        hours: "*"
    action:
      - action: energyzero.get_energy_prices
        response_variable: prices
        data:
          config_entry: 1b4a46c6cba0677bbfb5a8c53e8618b0
          incl_vat: true
    sensor:
      - name: Energy prices
        device_class: timestamp
        state: "{{ now() }}"
        attributes:
          prices: '{{ prices }}'
```

### 全包价格传感器

对于 EnergyZero 的全包价格，请直接使用 **Current all-in price**。如果您的合同使用不同的费率，此可选模板会将您的能源税和采购成本加到 **Current market price** 上。

使用模板之前：

- 将两个 `PUT_HERE_THE_PRICE` 值替换为您每千瓦时的费率（含增值税）。
- 使用您的 **Current market price** 实体 ID 作为基础，以避免重复添加成本。
- 选择一个尚未被其他模板传感器使用的 `unique_id`。

```yaml
template:
  - sensor:
      - name: EnergyZero all-in current price
        unique_id: allin_current_price
        icon: mdi:cash
        unit_of_measurement: "€/kWh"
        state_class: measurement
        state: >
          {% set energy_tax = PUT_HERE_THE_PRICE %}
          {% set purch_costs = PUT_HERE_THE_PRICE %}
          {% set current_price = states('sensor.energyzero_today_energy_current_hour_price') | float(0) %}
          {{ (current_price + energy_tax + purch_costs) | round(2) }}
```

## 移除集成

此集成遵循标准的集成移除步骤。如果您还使用了模板传感器，则需要手动删除它们。

{% include integrations/remove_device_service.md %}
