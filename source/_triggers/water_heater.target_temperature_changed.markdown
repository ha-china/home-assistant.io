---
title: "热水器目标温度已更改"
trigger: water_heater.target_temperature_changed
domain: water_heater
description: "当一个或多个热水器的温度设定点发生更改时触发。"
related_triggers:
  - water_heater.target_temperature_crossed_threshold
  - water_heater.operation_mode_changed
---

当热水器（water heater）{% term entity %} 的目标温度设置发生更改时，**热水器目标温度已更改**触发器会被触发。目标温度是您希望热水器维持的设定点，而不是当前测量的水温。当您想对任何有意义的设定点更改做出反应时，可以使用此触发器，例如在有人将目标温度调高到超出平常水平时发送警报。

使用阈值类型来决定哪些更改是重要的。您可以在任何更改时触发，也可以仅在新设定点高于或低于某个值时触发，或者仅在新设定点落在某个范围之内或之外时触发。

{% include triggers/ui_header.md %}

要在自动化中使用**热水器目标温度已更改**：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**当**部分，选择**添加触发器**。
4. 选择您要监控的对象。在**按目标**下（参见[目标](#targets)），选择您的热水器所在的区域，或选择设备、特定实体、楼层或标签。
5. 从该目标显示的触发器中，选择**热水器目标温度已更改**。
6. 在**阈值类型**下，选择应触发触发器的设定点更改类型：
   - 选择**任何更改**以在任何设定点更改时触发。
   - 选择**高于**或**低于**以仅在新设定点高于或低于某个值时触发。
   - 选择**在范围内**或**在范围外**以仅在新设定点落在某个范围之内或之外时触发。
   - 您可以使用固定数字，或选择温度传感器、温度数字实体或[数字辅助元素](/home-assistant/integrations/input_number/)作为阈值。
   - 如果您需要辅助元素，请先单独创建该 {% term helper %}，然后再在此处使用。
7. 在**单位**下，选择输入数字时用于比较的温度单位。
8. 选择**保存**。

### 用户界面中的选项

{% options_ui %}
Threshold type:
  description: |
    控制哪些设定点更改会触发触发器：

    - **任何更改**：在任何设定点更改时触发。
    - **高于**或**低于**（不含边界）：仅在新设定点严格高于或低于阈值时触发。设定点等于阈值时不触发触发器。
    - **在范围内**（含边界）：在新设定点介于两个边界之间时触发。设定点等于任一边界时触发触发器。
    - **在范围外**（不含边界）：在新设定点低于下边界或高于上边界时触发。设定点等于任一边界时不触发触发器。

    您可以使用固定数字，或选择温度传感器、温度数字实体或[数字辅助元素](/home-assistant/integrations/input_number/)作为阈值。
Unit:
  description: 用于阈值比较的温度单位。接受 `°C` 或 `°F`。使用数字阈值时必填（使用实体引用时不需要）。默认为 `°C`。
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，**热水器目标温度已更改**被称为 `water_heater.target_temperature_changed`。一个基本示例如下：

{% example %}
trigger: |
  trigger: water_heater.target_temperature_changed
  target:
    entity_id: water_heater.utility_room
  options:
    threshold:
      type: above
      value:
        number: 55
        unit_of_measurement: "°C"
{% endexample %}

当 `water_heater.utility_room` 的目标温度更改为高于 55°C 的值时，此触发器会被触发。

要在设定点落在首选范围之外时触发：

{% example %}
trigger: |
  trigger: water_heater.target_temperature_changed
  target:
    entity_id: water_heater.utility_room
  options:
    threshold:
      type: outside
      value_min:
        entity: input_number.water_heater_min_target
      value_max:
        entity: input_number.water_heater_max_target
{% endexample %}

### YAML 中的选项

{% options_yaml %}
threshold:
  description: |
    定义哪些设定点更改会触发触发器的映射：

    - `type: any`：在任何目标温度更改时触发。
    - `type: above`（不含边界）：在新设定点严格高于 `value` 时触发。设定点等于 `value` 时不触发触发器。
    - `type: below`（不含边界）：在新设定点严格低于 `value` 时触发。设定点等于 `value` 时不触发触发器。
    - `type: between`（含边界）：在新设定点介于 `value_min` 和 `value_max` 之间时触发。设定点等于任一边界时触发触发器。
    - `type: outside`（不含边界）：在新设定点低于 `value_min` 或高于 `value_max` 时触发。设定点等于任一边界时不触发触发器。

    对于 `type: above` 和 `type: below`，请使用 `value`，并搭配 `number` 和 `unit_of_measurement`，或 `entity`。对于 `type: between` 和 `type: outside`，请使用 `value_min` 和 `value_max`，每个都搭配 `number` 和 `unit_of_measurement`，或 `entity`。

    `entity` 值可以引用输入数字、传感器或数字实体。使用辅助元素时，请先单独创建该 {% term helper %}，然后再在此处使用。
  required: true
  type: map
{% endoptions_yaml %}

{% include triggers/targets.md %}

## 了解更多

- 目标热水器实体必须公开目标温度属性。
- 此触发器监控的是目标温度设定点，而不是当前测量的水温。
- 若要仅在设定点越过阈值边界时做出反应，请使用[热水器目标温度越过阈值](/home-assistant/triggers/water_heater.target_temperature_crossed_threshold/)。
- 阈值实体必须提供温度值。支持的阈值来源包括温度传感器、温度数字实体和输入数字辅助元素。
- 当您使用实体作为阈值时，Home Assistant 会在设定点更改时使用该实体的当前值。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：当目标温度被调高到超出安全日常设置时通知

当有人将热水器目标温度调高到超出您平常的日常设置时，发送通知，以便您可以再次确认该更改。

- **触发器**：热水器目标温度已更改
  - **目标**：设备间热水器
  - **阈值类型**：高于（55°C）
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）

{% details "YAML example for a high setpoint notification" %}

{% example %}
automation: |
  alias: "Notify when the water heater target temperature is raised"
  triggers:
    - trigger: water_heater.target_temperature_changed
      target:
        entity_id: water_heater.utility_room
      options:
        threshold:
          type: above
          value:
            number: 55
            unit_of_measurement: "°C"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "The water heater target temperature is now above 55°C."
{% endexample %}

{% enddetails %}

### 自动化：当设定点回到正常范围时切换到节能模式

当目标温度被改回您的正常范围时，将热水器切换回节能模式。

- **触发器**：热水器目标温度已更改
  - **目标**：设备间热水器
  - **阈值类型**：在范围内（50-52°C）
- **动作**：设置热水器运行模式

{% details "YAML example for returning to Eco mode" %}

{% example %}
automation: |
  alias: "Return water heater to Eco mode"
  triggers:
    - trigger: water_heater.target_temperature_changed
      target:
        entity_id: water_heater.utility_room
      options:
        threshold:
          type: between
          value_min:
            number: 50
            unit_of_measurement: "°C"
          value_max:
            number: 52
            unit_of_measurement: "°C"
  actions:
    - action: water_heater.set_operation_mode
      target:
        entity_id: water_heater.utility_room
      data:
        operation_mode: eco
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
