---
title: "热水器目标温度"
condition: water_heater.is_target_temperature
domain: water_heater
description: "测试一个或多个热水器的温度设定值。"
related_conditions:
  - water_heater.is_on
  - water_heater.is_off
  - water_heater.is_operation_mode
---

当热水器（water heater）{% term entity %} 的目标温度设置满足你定义的阈值时，**热水器目标温度**条件通过。目标温度是你希望热水器维持的设定值，而不是当前测得的水温。当你希望自动化仅在某设定值已高于、低于、处于或超出某个范围时运行，可以使用此条件。

当你针对多个热水器时，条件的**条件通过条件**选项控制检查结果的组合方式。你可以要求任意一个目标热水器满足阈值，也可以要求所有热水器都满足。

{% include conditions/ui_header.md %}

要在自动化中使用**热水器目标温度**：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**并且如果**部分，选择**添加条件**。
4. 选择要检查的内容。在**按目标**下（参见[目标](#targets)），选择热水器所在的区域，或选择设备、特定实体、楼层或标签。
5. 从该目标显示的条件中，选择**热水器目标温度**。
6. 在**阈值类型**下，选择哪些设定值应通过该条件：
   - 选择**高于**或**低于**以将设定值与一个阈值进行比较。
   - 选择**在范围内**或**在范围外**以将设定值与下限和上限进行比较。
   - 你可以使用固定数字，或选择温度传感器、温度数字实体或[数字辅助元素](/home-assistant/integrations/input_number/)作为阈值。
7. 在**单位**下，选择输入数字时用于比较的温度单位。
8. 在**条件通过条件**下（参见[行为](#behavior-with-multiple-targets)），选择**任意**或**全部**。
9. 在**至少持续**下，输入设定值必须保持在阈值多长时间后条件才通过。
10. 选择**保存**。

### UI 中的选项

{% options_ui %}
Threshold type:
  description: |
    目标温度设定值必须满足此阈值，条件才能通过。**高于**和**低于**是排他的：等于阈值的设定值不会通过。**在范围内**包含两个边界：等于任一边界的设定值都会通过。**在范围外**排除两个边界：等于任一边界的设定值不会通过。默认为**高于**。

    你可以使用固定数字，或选择温度传感器、温度数字实体或[数字辅助元素](/home-assistant/integrations/input_number/)作为阈值。
Unit:
  description: 用于阈值比较的温度单位。接受 `°C`、`°F` 或 `K`。使用数字阈值时必填（使用实体引用时不需要）。
Condition passes if:
  description: 当针对多个热水器时，控制结果的组合方式。选择**任意**表示只要至少一个目标热水器满足阈值即通过，或选择**全部**表示只有所有目标热水器都满足时才通过。默认为**任意**。
For at least:
  description: 设定值必须持续满足阈值多长时间后条件才通过。默认为 `0`（立即通过）。
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，**热水器目标温度**被称为 `water_heater.is_target_temperature`。一个基本示例如下：

{% example %}
condition: |
  condition: water_heater.is_target_temperature
  target:
    entity_id: water_heater.utility_room
  options:
    threshold:
      type: above
      value:
        number: 55
        unit_of_measurement: "°C"
{% endexample %}

当 `water_heater.utility_room` 的目标温度高于 55°C 时，此条件通过。

要检查设定值是否保持在首选范围内：

{% example %}
condition: |
  condition: water_heater.is_target_temperature
  target:
    entity_id: water_heater.utility_room
  options:
    threshold:
      type: between
      value_min:
        entity: input_number.water_heater_min_target
      value_max:
        entity: input_number.water_heater_max_target
{% endexample %}

### YAML 中的选项

{% options_yaml %}
threshold:
  description: |
    目标温度设定值必须满足此阈值，条件才能通过：

    - `type: above`（排他）：设置一个最小值。设定值必须严格高于阈值才能通过。
    - `type: below`（排他）：设置一个最大值。设定值必须严格低于阈值才能通过。
    - `type: between`（包含）：定义一个范围。设定值必须介于两个边界之间或等于其中一个边界才能通过。
    - `type: outside`（排他）：定义一个范围外区间。设定值必须超出任一边界才能通过。

    对于 `type: above` 和 `type: below`，使用 `value`，并搭配 `number` 和 `unit_of_measurement`，或 `entity`。对于 `type: between` 和 `type: outside`，使用 `value_min` 和 `value_max`，每个都搭配 `number` 和 `unit_of_measurement`，或 `entity`。

    使用 `entity` 时，在条件求值的时刻，该实体的当前读数将用作阈值。Home Assistant 会将值从实体的单位进行转换。如果实体没有单位，或其单位 Home Assistant 无法转换，则条件不通过。
  required: true
  type: map
behavior:
  description: >
    当针对多个热水器时，控制结果的组合方式。接受 `all` 或 `any`。
  required: false
  type: string
  default: any
for:
  description: >
    设定值必须持续满足阈值多长时间后条件才通过。接受 `HH:MM:SS` 格式的时长字符串。例如，`00:10:00` 表示等待 10 分钟。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include conditions/targets.md %}

{% include conditions/behavior.md %}

## 须知

- 目标热水器实体必须公开目标温度属性。
- 阈值实体必须提供温度值。支持的阈值来源包括温度传感器、温度数字实体和数字输入辅助元素。
- 此条件检查的是目标温度设定值，而不是当前测得的水温。
{% include conditions/unavailable_targets.md entities="water heaters" %}
- 要检查当前测得的温度而不是设定值，请使用[温度值](/home-assistant/conditions/temperature.is_value/)。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：仅当目标温度已经较低时启用离家模式

当你离开家时，仅当热水器目标温度已经低于你正常的白天设置时，才启用离家模式。

- **触发器**：状态改变：Person 变为 not_home
- **条件**：热水器目标温度
  - **目标**：设备间热水器
  - **阈值类型**：低于（50°C）
- **动作**：设置热水器离家模式

{% details "YAML example for enabling away mode from a lower setpoint" %}

{% example %}
automation: |
  alias: "Enable away mode when the setpoint is already low"
  triggers:
    - trigger: state
      entity_id: person.alex
      to: "not_home"
  conditions:
    - condition: water_heater.is_target_temperature
      target:
        entity_id: water_heater.utility_room
      options:
        threshold:
          type: below
          value:
            number: 50
            unit_of_measurement: "°C"
  actions:
    - action: water_heater.set_away_mode
      target:
        entity_id: water_heater.utility_room
      data:
        away_mode: true
{% endexample %}

{% enddetails %}

### 自动化：当目标温度持续超出首选范围时发送通知

每小时检查一次目标温度是否已持续超出首选范围 10 分钟。如果是，则发送通知。

- **触发器**：时间模式：每小时
- **条件**：热水器目标温度
  - **目标**：设备间热水器
  - **阈值类型**：在范围外（50-55°C）
  - **至少持续**：00:10:00
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）

{% details "YAML example for a target temperature reminder" %}

{% example %}
automation: |
  alias: "Check whether the target temperature stays outside range"
  triggers:
    - trigger: time_pattern
      hours: "/1"
  conditions:
    - condition: water_heater.is_target_temperature
      target:
        entity_id: water_heater.utility_room
      options:
        threshold:
          type: outside
          value_min:
            number: 50
            unit_of_measurement: "°C"
          value_max:
            number: 55
            unit_of_measurement: "°C"
        for: "00:10:00"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "The water heater target temperature has stayed outside 50-55°C for 10 minutes."
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
