---
title: "加湿器目标湿度"
condition: humidifier.is_target_humidity
domain: humidifier
description: "测试一个或多个加湿器的目标湿度。"
related_conditions:
  - humidifier.is_on
  - humidifier.is_humidifying
  - humidifier.is_drying
---

当加湿器{% term entity %}的目标湿度设置满足你定义的阈值时，**加湿器目标湿度**条件通过。目标湿度是你在设备上配置的设定值，而不是其传感器读取的实际当前湿度。例如，你可以使用它在加湿器设置为 70% 或更高时打开通风扇。

当你定位多个加湿器时，条件的**满足以下条件时通过**选项控制检查如何合并结果。你可以要求任何被定位的加湿器满足阈值，或要求所有加湿器都满足。

{% include conditions/ui_header.md %}

要在自动化中使用**加湿器目标湿度**：

1. 转到 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**并且如果**部分中，选择**添加条件**。
4. 选择你要检查的内容。在**按目标**下（参见[目标](#targets)），选择你的加湿器所在的区域（如你的卧室或客厅）。你也可以选择设备、特定实体或标签。
5. 从该目标显示的条件中，选择**加湿器目标湿度**。
6. 在**阈值类型**下，设置比较方向（**高于**、**低于**、**在范围内**或**在范围外**）和阈值。
   - 选择**数字**输入 0 到 100 之间的固定湿度百分比，或选择**实体**使用湿度传感器或输入数字作为阈值。
7. 在**满足以下条件时通过**下（参见[行为](#behavior-with-multiple-targets)），选择**任何**或**全部**来控制当定位多个加湿器时检查的行为方式。
8. 在**至少持续**下，设置加湿器必须保持在阈值多长时间后条件才通过。将其保留为零以立即通过。
9. 选择**保存**。

### UI 中的选项

{% options_ui %}
Threshold type:
  description: |
    控制目标湿度如何比较以及阈值来自何处。**高于**和**低于**是排他的：目标湿度等于阈值时不通过。**在范围内**包含两个边界：目标湿度等于任一边界时通过。**在范围外**排除两个边界：目标湿度等于任一边界时不通过。选择**数字**输入 0 到 100 之间的固定百分比，或选择**实体**使用湿度传感器或输入数字作为阈值。
Condition passes if:
  description: 当定位多个加湿器时，控制结果如何合并。选择**任何**以在至少一个被定位的加湿器满足阈值时通过，或选择**全部**以仅当所有被定位的加湿器都满足时才通过。默认为**任何**。
For at least:
  description: 加湿器必须连续满足阈值多长时间后条件才通过。默认为 `0`（立即通过）。
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，**加湿器目标湿度**被称为 `humidifier.is_target_humidity`。一个基本示例如下：

{% example %}
condition: |
  condition: humidifier.is_target_humidity
  target:
    entity_id: humidifier.bedroom
  options:
    threshold:
      type: above
      value:
        number: 50
{% endexample %}

当卧室加湿器的目标湿度设置为高于 50% 时，此条件通过。

### YAML 中的选项

{% options_yaml %}
threshold:
  description: |
    用于检查目标湿度的阈值：

    - `type: above`（排他）：设置最小值。目标湿度必须严格高于 `value` 才能通过。
    - `type: below`（排他）：设置最大值。目标湿度必须严格低于 `value` 才能通过。
    - `type: between`（包含）：定义范围。目标湿度必须介于 `value_min` 和 `value_max` 之间，或等于其中之一，才能通过。
    - `type: outside`（排他）：定义范围外。目标湿度必须低于 `value_min` 或高于 `value_max` 才能通过。

    对于每个值，使用带有 0 到 100 百分比的 `number` 键，或使用带有以 `%` 报告其值的 `input_number`、`number` 或 `sensor` 实体的 `entity` 键。
  required: true
  type: map
behavior:
  description: >
    当定位多个加湿器时，控制结果如何合并。接受 `all` 或 `any`。
  required: false
  type: string
  default: any
for:
  description: >
    加湿器必须连续满足阈值多长时间后条件才通过。接受 `HH:MM:SS` 格式的持续时间字符串。有关所有可接受格式的列表，请参阅[自动化和脚本中的持续时间](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include conditions/targets.md %}

{% include conditions/behavior.md %}

## 须知

- 此条件检查加湿器的_目标湿度_设定值，而不是房间中实际测量的湿度。要对测量的湿度做出反应，请改用基于传感器的数值条件。
{% include conditions/unavailable_targets.md entities="humidifiers" %}
- 目标湿度以百分比表示。有效范围取决于设备，但通常在 20% 到 90% 之间。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：当加湿器设置较高时打开通风扇

当卧室加湿器的目标湿度设置为高于 70% 时，打开通风扇以降低冷凝风险。这样在加湿器以高设置运行时保持空气流通。

- **触发器**：状态变化，针对卧室加湿器的 `humidity` 属性
- **条件**：加湿器目标湿度（高于 70%）
  - **目标**：卧室加湿器
  - **满足以下条件时通过**：任何
- **动作**：打开开关
  - **目标**：通风扇

{% details "当目标较高时打开通风扇的 YAML 示例" %}

{% example %}
automation: |
  alias: "Ventilation fan on when humidifier target is high"
  triggers:
    - trigger: state
      entity_id: humidifier.bedroom
      attribute: humidity
  conditions:
    - condition: humidifier.is_target_humidity
      target:
        entity_id: humidifier.bedroom
      options:
        threshold:
          type: above
          value:
            number: 70
        behavior: any
  actions:
    - action: switch.turn_on
      target:
        entity_id: switch.ventilation_fan
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
