---
title: "恒温器目标温度"
condition: climate.is_target_temperature
domain: climate
description: "测试一个或多个恒温器的目标温度。"
related_conditions:
  - climate.is_on
  - climate.is_cooling
  - climate.is_heating
  - climate.is_drying
  - climate.is_hvac_mode
  - climate.is_target_humidity
---

当恒温器{% term entity %}的目标温度设置满足你定义的阈值时，**恒温器目标温度**条件通过。目标温度是你在设备上配置的设定点，而不是实际当前温度读数。例如，你可以在自动化中使用此条件，仅在恒温器被设置为异常高或低的温度时才开启除湿机。

当你以多个恒温器为目标时，条件的 **Condition passes if** 选项控制检查如何合并结果。你可以要求任意一个目标恒温器满足阈值，或要求所有目标恒温器都满足。

{% include conditions/ui_header.md %}

要在自动化中使用**恒温器目标温度**：

1. 转到 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开一个现有自动化，或选择 **Create automation** > **Create new automation**。
3. 在 **And if** 部分中，选择 **Add condition**。
4. 选择你要检查的内容。在 **By target** 下（见[目标](#targets)），选择你的恒温器所在的区域（例如卧室或客厅）。你也可以选择设备、特定实体或标签。
5. 从该目标显示的条件中，选择**恒温器目标温度**。
6. 在 **Threshold type** 下，设置条件要检查的温度水平：
   1. 选择设定点必须**高于**、**低于**、**在范围内**还是**在范围外**阈值。
   2. 选择 **Number** 或 **Entity**：
      - **Number**：直接输入固定温度，例如 `20` 表示 20°C。对于**在范围内**或**在范围外**，输入下限和上限。
      - **Entity**：使用传感器实体或[数字辅助元素](/home-assistant/integrations/input_number/)实体作为阈值。你可以将设定点与另一个温度值进行比较，或使用无需编辑自动化即可调整的数字辅助元素。
7. 在 **Unit** 下，选择用于阈值比较的温度单位（°C 或 °F）。
8. 在 **Condition passes if** 下（见[行为](#behavior-with-multiple-targets)），选择 **Any** 或 **All**。
9. 在 **For at least** 下，设置恒温器必须处于阈值状态多长时间后条件才通过。保留为零则立即通过。
10. 选择 **Save**。

### UI 中的选项

{% options_ui %}
Threshold type:
  description: |
    恒温器设定点必须满足的温度水平，条件才会通过。**Above** 和 **Below** 是排他的：设定点等于阈值不会通过。**In range** 包含两个边界：设定点等于任一边界都会通过。**Outside range** 排除两个边界：设定点等于任一边界都不会通过。选择 **Number** 输入固定温度值，或选择 **Entity** 使用传感器或数字辅助元素作为动态阈值。
Unit:
  description: 用于阈值比较的温度单位。接受 `°C` 或 `°F`。使用数值阈值时必需（使用实体引用时不需要）。
  default: °C
Condition passes if:
  description: 当以多个恒温器为目标时，控制结果如何合并。选择 **Any** 表示至少有一个目标恒温器满足阈值时通过，选择 **All** 表示仅当所有目标恒温器都满足时才通过。默认值为 **Any**。
For at least:
  description: 恒温器必须持续满足阈值多长时间后条件才通过。默认值为零（立即通过）。
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，**恒温器目标温度**被称为 `climate.is_target_temperature`。一个基本示例如下：

{% example %}
automation: |
  alias: "Close window covers when heating setpoint is high"
  triggers:
    - trigger: state
      entity_id: climate.living_room
      attribute: temperature
  conditions:
    - condition: climate.is_target_temperature
      target:
        entity_id: climate.living_room
      options:
        threshold:
          type: above
          value:
            number: 22
            unit_of_measurement: "°C"
  actions:
    - action: cover.close_cover
      target:
        entity_id: cover.living_room_blinds
{% endexample %}

当客厅恒温器的目标温度设置为高于 22°C 时，此条件通过。

要检查设定点保持在某个水平以下：

{% example %}
automation: |
  alias: "Open windows when cooling setpoint is very low"
  triggers:
    - trigger: state
      entity_id: climate.bedroom
      attribute: temperature
  conditions:
    - condition: climate.is_target_temperature
      target:
        entity_id: climate.bedroom
      options:
        threshold:
          type: below
          value:
            number: 18
            unit_of_measurement: "°C"
  actions:
    - action: cover.open_cover
      target:
        area_id: bedroom
{% endexample %}

当卧室恒温器的目标温度设置为低于 18°C 时，此条件通过。

### YAML 中的选项

{% options_yaml %}
threshold:
  description: |
    恒温器设定点必须满足的温度水平，条件才会通过：

    - `type: above`（排他）：设置最小值。设定点必须严格高于阈值才会通过。
    - `type: below`（排他）：设置最大值。设定点必须严格低于阈值才会通过。
    - `type: between`（包含）：定义范围。设定点必须位于两个边界之间，或等于其中一个边界，才会通过。
    - `type: outside`（排他）：定义范围外。设定点必须超出任一边界才会通过。

    对于 `type: above` 和 `type: below`，使用 `value`，搭配 `number` 和 `unit_of_measurement`，或搭配 `entity`。对于 `type: between` 和 `type: outside`，使用 `value_min` 和 `value_max`，各自搭配 `number` 和 `unit_of_measurement`，或搭配 `entity`。例如：

    ```yaml
    threshold:
      type: between
      value_min:
        number: 20
        unit_of_measurement: °C
      value_max:
        number: 24
        unit_of_measurement: °C
    ```

    当使用 `entity` 时，其当前读数会在评估条件时作为阈值。Home Assistant 会从实体的单位转换该值。如果实体没有单位，或单位是 Home Assistant 无法转换的，则条件不会通过。
  required: true
  type: map
behavior:
  description: >
    当以多个恒温器为目标时，控制结果如何合并。接受 `all` 或 `any`。
  required: false
  type: string
  default: any
for:
  description: >
    恒温器必须持续满足阈值多长时间后条件才通过。接受 `HH:MM:SS` 格式的持续时间字符串。有关所有可接受格式的列表，请参阅[自动化与脚本中的持续时间](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include conditions/targets.md %}

{% include conditions/behavior.md %}

## 须知

- 目标恒温器必须在其被检查的模式下支持目标温度。
- 目标恒温器必须向 Home Assistant 公开目标温度属性。
- 在具有双设定点的 **Heat/Cool** 模式下，目标恒温器必须公开单个目标温度属性。
- 此条件检查恒温器的*目标温度*设定点，而不是房间中的实际测量温度。要响应测量温度，请改用[温度值](/home-assistant/conditions/temperature.is_value/)条件。
{% include conditions/unavailable_targets.md entities="thermostats" %}
- 对于支持双设定点的 heat-cool 模式恒温器，此条件检查单个目标温度属性。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：供暖设定点较高时关闭窗户遮盖

当客厅恒温器的目标温度设置为高于 22°C 时，关闭窗户遮盖以帮助保温。此自动化在恒温器的温度设定点变化时触发。

- **触发器**：状态已更改，针对客厅恒温器的 `temperature` 属性
- **条件**：恒温器目标温度
  - **目标**：客厅恒温器
  - **阈值类型**：高于 `22`°C
- **动作**：关闭遮盖
  - **目标**：客厅百叶窗

{% example %}
automation: |
  alias: "Close blinds for efficient heating"
  triggers:
    - trigger: state
      entity_id: climate.living_room
      attribute: temperature
  conditions:
    - condition: climate.is_target_temperature
      target:
        entity_id: climate.living_room
      options:
        threshold:
          type: above
          value:
            number: 22
            unit_of_measurement: "°C"
  actions:
    - action: cover.close_cover
      target:
        entity_id: cover.living_room_blinds
{% endexample %}

### 自动化：根据温度设定点调整风扇速度

当卧室恒温器的目标温度设置在 20-22°C 的舒适范围内时，将吊扇设置为低速。这样可以提供轻柔的空气循环，而不会产生气流。

- **触发器**：状态已更改，针对卧室恒温器的 `temperature` 属性
- **条件**：恒温器目标温度
  - **阈值类型**：在范围内，从 `20`°C 到 `22`°C
- **动作**：设置风扇速度
  - **目标**：卧室吊扇
  - **百分比**：`20` %

{% example %}
automation: |
  alias: "Fan speed for comfort range"
  triggers:
    - trigger: state
      entity_id: climate.bedroom
      attribute: temperature
  conditions:
    - condition: climate.is_target_temperature
      target:
        entity_id: climate.bedroom
      options:
        threshold:
          type: between
          value_min:
            number: 20
            unit_of_measurement: "°C"
          value_max:
            number: 22
            unit_of_measurement: "°C"
  actions:
    - action: fan.set_percentage
      target:
        entity_id: fan.bedroom_ceiling
      data:
        percentage: 20
{% endexample %}
