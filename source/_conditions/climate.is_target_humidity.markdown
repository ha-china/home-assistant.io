---
title: "恒温器目标湿度"
condition: climate.is_target_humidity
domain: climate
description: "测试一个或多个恒温器的目标湿度。"
related_conditions:
  - climate.is_on
  - climate.is_cooling
  - climate.is_heating
  - climate.is_drying
  - climate.is_hvac_mode
  - climate.is_target_temperature
---

当恒温器 {% term entity %} 的目标湿度设置满足你定义的阈值时，**恒温器目标湿度**条件将通过。目标湿度是你在设备上配置的设定值，而不是当前实际湿度读数。例如，你可以在自动化中使用此条件，仅当恒温器的湿度设定值高于 60% 时才打开除湿机。

{% include conditions/ui_header.md %}

要在自动化中使用**恒温器目标湿度**：

1. 转到 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**并且如果**部分，选择**添加条件**。
4. 选择你要检查的内容。在**按目标**下（参见[目标](#targets)），选择恒温器所在的区域（例如卧室或客厅）。你也可以选择设备、特定实体或标签。
5. 从该目标显示的条件中，选择**恒温器目标湿度**。
6. 在**阈值类型**下，设置比较方向（**高于**、**低于**、**在范围内**或**在范围外**）以及阈值。
   - 选择**数字**以输入 0 到 100 之间的固定湿度百分比，或选择**实体**以使用湿度传感器或输入数字作为阈值。
7. 在**条件通过如果**下（参见[行为](#behavior-with-multiple-targets)），选择**任意**或**全部**，以控制当目标为多个恒温器时检查的行为方式。
8. 在**至少持续**下，设置恒温器在条件通过前必须保持在阈值的时间。将其保留为零可立即通过。
9. 选择**保存**。

### 界面中的选项

{% options_ui %}
阈值类型:
  description: |
    控制目标湿度如何比较以及阈值来自何处。**高于**和**低于**为排他性：设定值等于阈值时不会通过。**在范围内**包含两个边界：设定值等于任一边界时通过。**在范围外**排除两个边界：设定值等于任一边界时不会通过。选择**数字**以输入 0 到 100 之间的固定百分比，或选择**实体**以使用湿度传感器或输入数字作为阈值。
条件通过如果:
  description: 当目标为多个恒温器时，控制结果如何组合。选择**任意**以在至少一个目标恒温器满足阈值时通过，或选择**全部**以仅在所有目标恒温器都满足时通过。默认值为**任意**。
至少持续:
  description: 恒温器在条件通过前必须连续满足阈值多长时间。默认值为零（立即通过）。
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，**恒温器目标湿度**称为 `climate.is_target_humidity`。一个基本示例如下：

{% example %}
automation: |
  alias: "Turn on dehumidifier when thermostat humidity setpoint is high"
  triggers:
    - trigger: state
      entity_id: climate.bedroom
      attribute: humidity
  conditions:
    - condition: climate.is_target_humidity
      target:
        entity_id: climate.bedroom
      options:
        threshold:
          type: above
          value:
            number: 55
  actions:
    - action: switch.turn_on
      target:
        entity_id: switch.dehumidifier
{% endexample %}

当卧室恒温器的目标湿度设置为高于 55% 时，此条件通过。

### YAML 中的选项

{% options_yaml %}
threshold:
  description: |
    要用于检查目标湿度的阈值。使用 `type` 设置比较方向：

    - `type: above`（排他）：设置最小值。设定值必须严格高于阈值才能通过。提供一个带有 `number` 键（0–100）或 `entity` 键的 `value`。
    - `type: below`（排他）：设置最大值。设定值必须严格低于阈值才能通过。提供一个带有 `number` 键（0–100）或 `entity` 键的 `value`。
    - `type: between`（包含）：定义一个范围。设定值必须位于两个边界之间，或等于其中一个边界，才能通过。提供 `value_min` 和 `value_max`，每个都带有 `number` 键或 `entity` 键。
    - `type: outside`（排他）：定义范围外。设定值必须超出任一边界才能通过。提供 `value_min` 和 `value_max`，每个都带有 `number` 键或 `entity` 键。

    对于 `number` 键，使用百分比值（0–100）。对于 `entity` 键，使用 `input_number`、`number` 或 `sensor` 实体。该实体必须使用 `%` 作为其单位。如果使用不同单位或没有单位，条件不会通过。
  required: true
  type: map
behavior:
  description: >
    当目标为多个恒温器时，控制结果如何组合。接受 `all` 或 `any`。
  required: false
  type: string
  default: any
for:
  description: >
    恒温器在条件通过前必须连续满足阈值多长时间。接受 `HH:MM:SS` 格式的持续时间字符串。有关所有可接受格式的列表，请参阅[自动化和脚本中的持续时间](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include conditions/targets.md %}

{% include conditions/behavior.md %}

## 须知

- 目标恒温器必须支持目标湿度，并向 Home Assistant 公开目标湿度属性。
- 此条件检查恒温器的_目标湿度_设定值，而不是房间内实际测量的湿度。要对测量湿度做出反应，请改用[相对湿度](/home-assistant/conditions/humidity.is_value/)条件。
{% include conditions/unavailable_targets.md entities="thermostats" %}
- 目标湿度以百分比表示。有效范围取决于设备，但通常在 30% 到 70% 之间。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：当湿度设定值较高时打开除湿机

当卧室恒温器的目标湿度设置为高于 60% 时，打开独立的除湿机以帮助达到目标。此自动化会在恒温器的湿度设定值发生变化时触发。

- **触发器**：状态变化，针对卧室恒温器的 `humidity` 属性
- **条件**：恒温器目标湿度
  - **目标**：卧室恒温器
  - **阈值类型**：高于 `60` %
- **动作**：打开开关
  - **目标**：除湿机

{% example %}
automation: |
  alias: "Dehumidifier assist"
  triggers:
    - trigger: state
      entity_id: climate.bedroom
      attribute: humidity
  conditions:
    - condition: climate.is_target_humidity
      target:
        entity_id: climate.bedroom
      options:
        threshold:
          type: above
          value:
            number: 60
  actions:
    - action: switch.turn_on
      target:
        entity_id: switch.dehumidifier
{% endexample %}
