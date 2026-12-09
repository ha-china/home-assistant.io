---
description: 该集成提供功率自动化触发器和条件。
ha_release: 2026.4
ha_domain: power
---

此 {% term integration %} 为具有功率设备类（device class）的实体（如传感器和数字实体）提供自动化触发器和条件。当您想要对设备或电路当前的功率使用情况做出反应时，可以使用它。该集成没有配置选项。

## 功率与电能

- **功率**是某一特定时刻的能量使用速率，通常以 W 或 kW 等单位显示。当您想要对实时负载变化做出反应时，例如洗衣机完成洗涤或加热器启动，请使用此集成中的触发器和条件。
- **电能**是一段时间内使用的总量，通常以 kWh 显示。如果您想跟踪累计用量，请使用电能传感器或[能源仪表盘](/home-assistant/docs/energy/)。

{% include integrations/triggers.md %}

{% include integrations/conditions.md %}

## 功率自动化示例

以下是在 Home Assistant 中使用功率自动化的几种方式。

{% include docs/paste_yaml_tip.md %}

### 自动化：洗衣机完成时发送通知

当洗衣机功率低于 3 W 并持续 5 分钟时，发送通知，让您知道洗涤周期已结束。

- **触发器**：功率越过阈值
  - **目标**：洗衣机功率传感器
  - **阈值类型**：低于 3 W
  - **至少持续**：00:05:00
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）

{% details "洗衣机完成通知的 YAML 示例" %}

{% example %}
automation: |
  alias: "Notify when the washing machine finishes"
  triggers:
    - trigger: power.crossed_threshold
      target:
        entity_id: sensor.washing_machine_power
      options:
        threshold:
          type: below
          value:
            number: 3
            unit_of_measurement: "W"
        for: "00:05:00"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "The washing machine cycle is finished."
{% endexample %}

{% enddetails %}

### 自动化：仅在功率使用足够低时开启热水器增压

在 02:00，仅当当前家庭功率使用低于 2500 W 时，才开启热水器增压开关。

- **触发器**：时间：02:00
- **条件**：功率值（低于 2500 W）
  - **目标**：主功率传感器
- **动作**：开启开关
  - **目标**：switch.water_heater_boost

{% details "开启热水器增压前检查功率的 YAML 示例" %}

{% example %}
automation: |
  alias: "Turn on water heater boost when power use is low enough"
  triggers:
    - trigger: time
      at: "02:00:00"
  conditions:
    - condition: power.is_value
      target:
        entity_id: sensor.main_power
      options:
        threshold:
          type: below
          value:
            number: 2500
            unit_of_measurement: "W"
  actions:
    - action: switch.turn_on
      target:
        entity_id: switch.water_heater_boost
{% endexample %}

{% enddetails %}
