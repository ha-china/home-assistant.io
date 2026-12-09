---
description: 关于如何在 Home Assistant 中集成 Autarco 太阳能系统的说明。
ha_release: 2024.8
ha_domain: autarco
---

**Autarco** {% term integration %} 允许您从 [Autarco](https://www.autarco.com) 的云端 API 收集数据，并在 Home Assistant 中使用。

Autarco 是一家荷兰公司，提供太阳能电池板、逆变器和电池。他们拥有自己的云平台，您可以在其中监控系统的运行情况。

{% include integrations/config_flow.md %}

### 配置参数

{% configuration_basic %}
Email:
  description: 您的 Autarco 账户的电子邮箱地址。
Password:
  description: 您的 Autarco 账户的密码。
{% endconfiguration_basic %}

## 数据更新

该集成将每 5 分钟轮询一次 Autarco 来更新其信息。这确保了 Home Assistant 中的数据是最新的。

## 动作

此集成不提供额外的动作。

## 支持的功能

Autarco 平台主要提供传感器，您可以在[能量仪表盘](/home-assistant/energy)中使用它们。

### 太阳能

了解您的站点产生多少太阳能。

- 功率产出（W）
- 今日能量产出（kWh）
- 本月能量产出（kWh）
- 总能量产出（kWh）

### 逆变器

了解逆变器产生多少能量。该集成会为与您账户关联的每台逆变器创建一个设备。

- 交流输出功率（W）
- 交流输出总能量（kWh）

### 电池

如果您的系统连接了电池，您可以监控电池状态，并查看它充放电的能量。

- 功率流向（W）- 正值表示充电，负值表示放电
- 荷电状态（%）
- 今日放电能量（kWh）
- 本月放电能量（kWh）
- 总放电能量（kWh）
- 今日充电能量（kWh）
- 本月充电能量（kWh）
- 总充电能量（kWh）

## 示例

### 自动化：太阳能产量高时执行操作

此示例在太阳能功率产出持续高于 2 kW 两分钟时发送通知。

```yaml
alias: "Autarco high solar production"
triggers:
  - trigger: numeric_state
    entity_id: sensor.autarco_power_production
    above: 2000
    for:
      minutes: 2
actions:
  - action: notify.send_message
    target:
      entity_id: notify.my_device
    data:
      message: "Autarco solar production has remained above 2 kW for two minutes."
```

### 自动化：电池电量低时执行操作

此示例在电池荷电状态低于 20% 时发送通知。

```yaml
alias: "Autarco low battery charge"
triggers:
  - trigger: numeric_state
    entity_id: sensor.autarco_battery_state_of_charge
    below: 20
actions:
  - action: notify.send_message
    target:
      entity_id: notify.my_device
    data:
      message: "The Autarco battery state of charge is below 20%."
```

## 已知限制

该集成不显示有关您的自给自足率或 CO2 节省量的数据。

## 故障排除

此集成没有常见的已知问题。

## 移除集成

此集成遵循标准的集成移除流程，无需额外步骤。

{% include integrations/remove_device_service.md %}
