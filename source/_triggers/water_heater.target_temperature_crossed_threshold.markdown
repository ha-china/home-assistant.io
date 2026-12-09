---
title: "热水器目标温度越过阈值"
trigger: water_heater.target_temperature_crossed_threshold
domain: water_heater
description: "当一个或多个热水器的温度设定值越过阈值时触发。"
related_triggers:
  - water_heater.target_temperature_changed
  - water_heater.operation_mode_changed
---

当热水器（water heater）{% term entity %}的目标温度越过阈值时，**热水器目标温度越过阈值**触发器会被触发。与[热水器目标温度已更改](/home-assistant/triggers/water_heater.target_temperature_changed/)（它会对任何匹配的落点值作出反应）不同，此触发器仅在设定值越过阈值（进入、离开、高于或低于阈值）的那一刻作出反应。

当您想对"越过"这一动作本身作出反应时可以使用它，例如当目标温度升高超过某个点时打开循环泵。

{% include triggers/ui_header.md %}

要在自动化中使用**热水器目标温度越过阈值**：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开一个现有自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**当**部分，选择**添加触发器**。
4. 选择您要监控的对象。在**按目标**下（参见[目标](#targets)），选择您的热水器所在的区域，或选择设备、特定实体、楼层或标签。
5. 从该目标显示的触发器中，选择**热水器目标温度越过阈值**。
6. 在**阈值类型**下，选择设定值必须以何种方式越过阈值。
7. 如有需要，选择一个固定数字或一个受支持的温度实体作为阈值。
8. 在**单位**下，选择输入数字时用于比较的温度单位。
9. 在**触发条件**下（参见[行为](#behavior-with-multiple-targets)），选择**每个**、**第一个**或**全部**。
10. 在**至少持续**下，输入热水器必须超出阈值多长时间后触发器才会触发。
11. 选择**保存**。

### UI 中的选项

{% options_ui %}
Threshold type:
  description: |
    控制哪些阈值越机会触发触发器：

    - **高于**（不含）：当设定值越过并严格高于阈值时触发。设定值等于阈值时不视为越过。
    - **低于**（不含）：当设定值越过并严格低于阈值时触发。设定值等于阈值时不视为越过。
    - **在范围内**（含）：当设定值越过进入该范围时触发。设定值等于任一边界时视为在范围内。
    - **在范围外**（不含）：当设定值越过离开该范围时触发。设定值等于任一边界时仍视为在范围内。

    您可以使用固定数字，或选择一个温度传感器、温度数字实体或[数字辅助元素](/home-assistant/integrations/input_number/)作为阈值。
Unit:
  description: 用于阈值比较的温度单位。接受 `°C` 或 `°F`。使用数字阈值时必填（使用实体引用时不需要）。默认为 `°C`。
Trigger when:
  description: |
    当目标为多个热水器时，控制触发器何时触发：

    - **每个**（默认）：任何目标热水器每次越过阈值时都触发。
    - **第一个**：仅在第一次越过阈值时触发。
    - **全部**：仅在所有目标热水器都越过阈值后触发。
  required: false
For at least:
  description: 设定值必须超出阈值多长时间后触发器才会触发。默认为 `0`（立即触发）。
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，**热水器目标温度越过阈值**被称为 `water_heater.target_temperature_crossed_threshold`。一个基本示例如下：

{% example %}
trigger: |
  trigger: water_heater.target_temperature_crossed_threshold
  target:
    entity_id: water_heater.utility_room
  options:
    threshold:
      type: above
      value:
        number: 55
        unit_of_measurement: "°C"
{% endexample %}

当 `water_heater.utility_room` 的目标温度越过并高于 55°C 时触发。

要等待跨多个热水器的持续变化：

{% example %}
trigger: |
  trigger: water_heater.target_temperature_crossed_threshold
  target:
    label_id: upstairs_water_heaters
  options:
    threshold:
      type: below
      value:
        number: 48
        unit_of_measurement: "°C"
    behavior: all
    for: "00:10:00"
{% endexample %}

### YAML 中的选项

{% options_yaml %}
threshold:
  description: |
    定义触发器何时应触发的映射：

    - `type: above`：当设定值越过并严格高于 `value` 时触发。
    - `type: below`：当设定值越过并严格低于 `value` 时触发。
    - `type: between`（含）：当设定值越过进入 `value_min` 和 `value_max` 之间的范围时触发。设定值等于任一边界时视为在范围内。
    - `type: outside`（不含）：当设定值越过离开该范围，低于 `value_min` 或高于 `value_max` 时触发。设定值等于任一边界时仍视为在范围内。

    对于 `type: above` 和 `type: below`，使用 `value`，其值为 `number` 和 `unit_of_measurement`，或 `entity`。对于 `type: between` 和 `type: outside`，使用 `value_min` 和 `value_max`，每个的值为 `number` 和 `unit_of_measurement`，或 `entity`。
  required: true
  type: map
behavior:
  description: |
    当目标为多个热水器时，控制触发器何时触发：

    - `each`（默认）：任何目标热水器每次越过阈值时都触发。
    - `first`：仅在第一次越过阈值时触发。
    - `all`：仅在所有目标热水器都越过阈值后触发。
  required: false
  type: string
  default: each
for:
  description: >
    设定值必须超出阈值多长时间后触发器才会触发。接受 `HH:MM:SS` 格式的时长字符串。例如，`00:10:00` 表示等待 10 分钟。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include triggers/targets.md %}

{% include triggers/behavior.md %}

## 须知

- 目标热水器实体必须公开目标温度属性。
- 此触发器监控的是目标温度设定值，而不是当前测量的水温。
- 它仅在设定值越过阈值边界时触发。当设定值保持在阈值之外时，它不会持续触发。
- 要对落在范围之上、之下、之内或之外的任何设定值变化作出反应，请使用[热水器目标温度已更改](/home-assistant/triggers/water_heater.target_temperature_changed/)。
- 当您使用实体作为阈值时，Home Assistant 会在越过发生时使用该实体的当前值。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：当设定值越过 55°C 以上时启动循环

当目标温度升高超过 55°C 时，启动循环泵，以便更快地获得热水。

- **触发器**：热水器目标温度越过阈值
  - **目标**：设备间热水器
  - **阈值类型**：高于（55°C）
- **动作**：打开开关

{% details "启动循环的 YAML 示例" %}

{% example %}
automation: |
  alias: "Start recirculation after a higher setpoint"
  triggers:
    - trigger: water_heater.target_temperature_crossed_threshold
      target:
        entity_id: water_heater.utility_room
      options:
        threshold:
          type: above
          value:
            number: 55
            unit_of_measurement: "°C"
  actions:
    - action: switch.turn_on
      target:
        entity_id: switch.hot_water_recirculation
{% endexample %}

{% enddetails %}

### 自动化：当所有目标热水器保持在最低设定值以下时通知

当每个目标热水器的目标温度低于您的最低舒适设置达 10 分钟时，发送通知。

- **触发器**：热水器目标温度越过阈值
  - **目标**：楼上热水器
  - **阈值类型**：低于（48°C）
  - **触发条件**：全部
  - **至少持续**：00:10:00
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

{% details "低设定值警告的 YAML 示例" %}

{% example %}
automation: |
  alias: "Warn when all water heaters are set too low"
  triggers:
    - trigger: water_heater.target_temperature_crossed_threshold
      target:
        label_id: upstairs_water_heaters
      options:
        threshold:
          type: below
          value:
            number: 48
            unit_of_measurement: "°C"
        behavior: all
        for: "00:10:00"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "All targeted water heaters have stayed below 48°C for 10 minutes."
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
