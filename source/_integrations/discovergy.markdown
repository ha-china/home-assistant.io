---
description: 如何在 Home Assistant 中集成 inexogy 智能电表的说明。
ha_release: '2023.7'
ha_domain: discovergy
---

**inexogy** {% term integration %} 允许用户将其 [inexogy](https://inexogy.com/) 智能电表集成到 Home Assistant 中。
该集成使用 inexogy 提供的[官方 REST API](https://api.inexogy.com/docs/#/)。

该集成在 Home Assistant 中支持以下电表类型：

- [电表](#electricity-meter)
- [燃气表](#gas-meter)

## 前提条件

使用此 {% term integration %}，您需要一台 inexogy 智能电表、一个 [inexogy 账户](https://my.inexogy.com/)以及您的凭据。

{% include integrations/config_flow.md %}
{% configuration_basic %}
"Email address":
  description: "用于将 Home Assistant 连接到您的 inexogy 账户的电子邮件地址"
Password:
  description: "用于将 Home Assistant 连接到 inexogy 的账户密码"
{% endconfiguration_basic %}

## 电表

系统会为当前有功功率用量和历史总消耗量添加传感器 {% term entities %}。
默认情况下，分相当前有功功率用量的传感器处于禁用状态，但可以在实体设置中启用。

如果您使用的是用于消耗和发电的双向电表，系统还会添加历史总发电量。

## 燃气表

系统会为总燃气消耗量添加一个传感器 {% term entity %}。

## 提供的传感器

根据您的电表类型，可用的传感器有所不同：

### 电力 - 主要传感器
- `sensor.electricity_<street>_<number>_total_power`：当前功率消耗，单位为瓦特
- `sensor.electricity_<street>_<number>_total_consumption`：总能耗，单位为 kWh
- `sensor.electricity_<street>_<number>_total_production`：总发电量，单位为 kWh（仅限双向电表）

### 电力 - 可选传感器（默认禁用）
- `sensor.electricity_<street>_<number>_phase_1_power`：第 1 相功率消耗，单位为瓦特
- `sensor.electricity_<street>_<number>_phase_2_power`：第 2 相功率消耗，单位为瓦特
- `sensor.electricity_<street>_<number>_phase_3_power`：第 3 相功率消耗，单位为瓦特
- `sensor.electricity_<street>_<number>_phase_1_voltage`：第 1 相电压，单位为伏特
- `sensor.electricity_<street>_<number>_phase_2_voltage`：第 2 相电压，单位为伏特
- `sensor.electricity_<street>_<number>_phase_3_voltage`：第 3 相电压，单位为伏特

### 燃气
- `sensor.gas_<street>_<number>_total_gas_consumption`：总燃气消耗量，单位为立方米

## 数据更新

传感器每 30 秒更新一次。这会从 inexogy API 拉取最新的可用数据。
请注意，这并不意味着电表数据本身每 30 秒都是新的。您的电表向 inexogy 发送新数据的频率取决于您的电表型号和计量方案。

## 使用场景和示例

### 能源仪表盘

此集成提供的总消耗量和总发电量传感器完全兼容 [Home Assistant 能源仪表盘](/home-assistant/docs/energy/)。

- `sensor.electricity_example_street_11_total_consumption`（总消耗量）可以添加到“电网消耗”字段。
- `sensor.electricity_example_street_11_total_production`（总发电量）可以添加到“回馈电网”字段。

### 自动化

您可以使用当前功率传感器（`sensor.electricity_example_street_11_total_power`）根据用电情况触发自动化。

示例：当功率消耗超过 3000&nbsp;W 持续 5 分钟时发送通知。


```yaml
automation:
  - alias: High Power Consumption Detected
    trigger:
      - trigger: numeric_state
        entity_id: sensor.electricity_example_street_11_total_power
        above: 3000
        for:
          minutes: 5
    actions:
      - action: notify.send_message
        target:
          entity_id: notify.my_device
        data:
          message: "High power consumption detected: {{ states('sensor.electricity_example_street_11_total_power') }} W"
```


示例：当光伏发电量不足时关闭高功率设备（适用于双向电表）。


```yaml
automation:
  - alias: Consumption Control Based on PV Output
    trigger:
      - trigger: state
        entity_id: sensor.electricity_example_street_11_total_power
    condition:
      - condition: numeric_state
        entity_id: sensor.electricity_example_street_11_total_power
        above: 0  # Positive value means grid consumption
    actions:
      - action: switch.turn_off
        target:
          entity_id: switch.high_power_device
```


## 故障排查

### 无数据或传感器数据陈旧

如果您的传感器未显示数据或数值陈旧，请检查以下内容：

1. **inexogy 门户**：登录 [inexogy 网页门户](https://my.inexogy.com/)，检查其是否显示来自您电表的当前数据。如果没有，您的电表或与 inexogy 的连接可能存在问题。

2. **Home Assistant 日志**：检查 Home Assistant 日志中与 `inexogy` 集成相关的错误消息。身份验证错误（`Authentication failed`）表示您的电子邮件地址或密码不正确。

3. **API 速率限制**：inexogy API 设有速率限制。虽然该集成设计为保持在这些限制之内，但频繁重启 Home Assistant 或其他使用该 API 的工具可能会导致临时封禁。

### 缺少传感器

- **发电量传感器**：电力发电量传感器仅适用于双向电表。如果您有此类电表但看不到它，请在 inexogy 门户中检查您的数据。
- **分相传感器**：分相功率和电压传感器[默认禁用](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)，且并非所有电表都可用。您可以在集成页面的“实体”下启用它们。

### 网络问题

如果您看到连接错误，请确保 Home Assistant 具有稳定的互联网连接。该集成需要通过 HTTPS（端口 443）访问 `api.inexogy.com`。

## 移除集成

此集成遵循标准的集成移除流程。无需额外步骤。

{% include integrations/remove_device_service.md %}
