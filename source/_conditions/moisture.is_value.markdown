---
title: "湿度水平"
condition: moisture.is_value
domain: moisture
description: "测试湿度值是高于阈值、低于阈值，还是在某个数值范围内。"
related_conditions:
  - moisture.is_detected
  - moisture.is_not_detected
---

当湿度读数满足您定义的阈值时，**湿度水平**条件通过。您可以检查湿度是高于、低于、在某个特定范围内，还是在范围之外。它适用于具有 **moisture** 设备类别的传感器，例如土壤湿度探头。使用它可以在植物土壤干燥到需要浇水时才运行自动化，或者只在材料潮湿到需要干燥时才运行。

{% include conditions/ui_header.md %}

要在自动化中使用**湿度水平**：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**并且如果**部分，选择**添加条件**。
4. 选择您要检查的内容。在**按目标**下（参见[目标](#targets)），选择一个湿度传感器（例如土壤湿度探头）。您也可以选择区域、设备或标签。
5. 在该目标显示的条件中，选择**湿度水平**。
6. 在**阈值类型**下，设置条件所依据的湿度水平：
   1. 选择读数必须**高于**、**低于**、**在范围内**还是**在范围外**阈值。
   2. 选择**数字**或**实体**：
      - **数字**：直接输入固定百分比，例如 `25` 表示 25%。对于**在范围内**或**在范围外**，请输入下限和上限。
      - **实体**：使用传感器实体或[数字辅助元素](/home-assistant/integrations/input_number/)实体作为阈值。
        - 如果您没有数字辅助元素，可以通过选择**创建新的数字辅助元素**来创建一个。
7. 在**条件通过条件**下（参见[行为](#behavior-with-multiple-targets)），选择**任意**或**全部**。
8. 在**至少持续**下，设置读数必须满足阈值多长时间后条件才通过。
9. 选择**保存**。

### 用户界面中的选项

{% options_ui %}
Threshold type:
  description: |
    条件通过时实体必须满足的湿度水平。**高于**和**低于**是排他的：等于阈值的读数不会通过。**在范围内**包含两个边界：等于任一边界的读数都会通过。**在范围外**排除两个边界：等于任一边界的读数不会通过。选择**数字**以输入固定百分比（0–100），或选择**实体**以使用传感器或数字辅助元素作为动态阈值。
Condition passes if:
  description: |
    当目标为多个实体时，控制结果的组合方式：

    - **任意**：只要至少一个目标实体满足阈值，条件即通过（默认）。
    - **全部**：只有当所有目标实体都满足阈值时，条件才通过。
For at least:
  description: 读数必须满足阈值多长时间后条件才通过。默认为 `0`（立即通过）。
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，此条件写作 `moisture.is_value`。一个基本示例如下：

{% example %}
condition: |
  condition: moisture.is_value
  target:
    entity_id: sensor.fiddle_leaf_soil_moisture
  options:
    threshold:
      type: below
      value:
        number: 25
{% endexample %}

当琴叶榕的土壤湿度低于 25% 时，此条件通过。

要检查土壤湿度是否在健康范围内：

{% example %}
condition: |
  condition: moisture.is_value
  target:
    entity_id:
      - sensor.tomato_soil_moisture
      - sensor.basil_soil_moisture
  options:
    threshold:
      type: between
      value_min:
        number: 40
      value_max:
        number: 70
    behavior: all
{% endexample %}

当两个植物土壤传感器的读数都在 40% 到 70% 之间时，此条件通过。

要使用数字辅助元素作为动态阈值，无需编辑自动化即可调整：

{% example %}
condition: |
  condition: moisture.is_value
  target:
    entity_id: sensor.fiddle_leaf_soil_moisture
  options:
    threshold:
      type: below
      value:
        entity: input_number.plant_dry_threshold
{% endexample %}

### YAML 中的选项

{% options_yaml %}
threshold:
  description: |
    条件通过时实体必须满足的湿度水平：

    - `type: above`（排他）：设置一个最小值。读数必须严格高于阈值才能通过。提供 `value`，使用 `number` 键（0–100）或 `entity` 键。
    - `type: below`（排他）：设置一个最大值。读数必须严格低于阈值才能通过。提供 `value`，使用 `number` 键（0–100）或 `entity` 键。
    - `type: between`（包含）：定义一个范围。读数必须介于两个边界之间或等于其中一个边界才能通过。提供 `value_min` 和 `value_max`，各自使用 `number` 键或 `entity` 键。
    - `type: outside`（排他）：定义一个范围外区间。读数必须超出任一边界才能通过。提供 `value_min` 和 `value_max`，各自使用 `number` 键或 `entity` 键。

    对于 `number` 键，使用百分比值（0–100）。对于 `entity` 键，使用 `input_number`、`number` 或 `sensor` 实体。该实体必须使用 `%` 作为单位。如果单位不同或没有单位，条件不会通过。
  required: true
  type: map
behavior:
  description: |
    当目标为多个实体时，控制结果的组合方式：

    - `any`（默认）：只要至少一个目标实体满足阈值即通过。
    - `all`：只有当所有目标实体都满足阈值时才通过。
  required: false
  type: string
  default: any
for:
  description: 读数必须满足阈值多长时间后条件才通过。接受 `HH:MM:SS` 格式的时长字符串。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include conditions/targets.md entity_type="moisture sensor" example="sensor.plant_moisture" %}

{% include conditions/behavior.md %}

## 了解更多

- 此条件适用于具有 **moisture** 设备类别的传感器，例如土壤湿度探头。对于干湿泄漏传感器，请改用[检测到湿度](/home-assistant/conditions/moisture.is_detected/)或[未检测到湿度](/home-assistant/conditions/moisture.is_not_detected/)。
{% include conditions/unavailable_targets.md %}
- 当您使用传感器作为动态阈值时，其值在条件运行时读取。阈值不会被持续跟踪；它会在每次自动化运行时重新评估。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：仅在土壤干燥时给植物浇水

当每日浇水计划运行时，只有在土壤湿度低于 30% 时才启动水泵，以避免在雨天过后浇水过多。

- **触发器**：时间：08:00
- **条件**：湿度水平（低于 30%）
  - **目标**：番茄土壤湿度传感器
- **动作**：打开开关
  - **目标**：植物浇水泵

{% details "YAML example for a watering routine guarded by soil moisture" %}

{% example %}
automation: |
  alias: "Water tomatoes only when soil is dry"
  triggers:
    - trigger: time
      at: "08:00:00"
  conditions:
    - condition: moisture.is_value
      target:
        entity_id: sensor.tomato_soil_moisture
      options:
        threshold:
          type: below
          value:
            number: 30
  actions:
    - action: switch.turn_on
      target:
        entity_id: switch.plant_pump
    - delay: "00:00:10"
    - action: switch.turn_off
      target:
        entity_id: switch.plant_pump
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
