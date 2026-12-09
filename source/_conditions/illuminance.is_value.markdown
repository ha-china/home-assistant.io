---
title: "照度"
condition: illuminance.is_value
domain: illuminance
description: "测试一个或多个实体的照度。"
related_conditions:
  - illuminance.is_detected
  - illuminance.is_not_detected
---

当光照度读数满足你设定的阈值时，**照度**条件就会通过。你可以检查照度是高于、低于、在某个范围内，还是在某个范围之外。被检查的目标必须是具有照度设备类别的传感器。你可以使用具有照度设备类别的数值实体作为阈值。用它来实现：只在房间已经足够明亮时才调暗灯具，只在露台处于直射阳光下时才关闭百叶窗，或者只在房间确实变暗后才运行晚间例行流程。

{% include conditions/ui_header.md %}

要在自动化中使用**照度**：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开一个现有自动化，或选择**创建自动化** > **创建新自动化**。
3. 在 **And if** 部分，选择**添加条件**。
4. 选择你想要检查的内容。在**按目标**（参见[目标](#targets)）下，选择一个照度传感器。你也可以选择一个区域、一个设备或一个标签。
5. 从该目标显示的条件中，选择**照度**。
6. 在**阈值类型**下，设置条件要检查的光照度：
   1. 选择读数必须是阈值的**高于**、**低于**、**在范围内**还是**在范围外**。
   2. 选择**数值**或**实体**：
      - **数值**：输入一个固定的勒克斯值，例如办公室光照度可输入 `500`。对于**在范围内**或**在范围外**，需要同时输入下限和上限。
      - **实体**：使用传感器实体、数值实体或[数值辅助元素](/home-assistant/integrations/input_number/)实体作为阈值。
        - 如果你没有数值辅助元素，可以选择**创建新的数值辅助元素**来创建一个。
7. 在**条件通过如果**（参见[行为](#behavior-with-multiple-targets)）下，选择**任意**或**全部**。
8. 在**至少持续**下，设置读数必须满足阈值多长时间后条件才会通过。
9. 选择**保存**。

### UI 中的选项

{% options_ui %}
Threshold type:
  description: |
    实体必须达到的光照度，条件才会通过。**高于**和**低于**是排他的：等于阈值的读数不会通过。**在范围内**包含两个边界：等于任一边界的读数都会通过。**在范围外**排除两个边界：等于任一边界的读数不会通过。选择**数值**可输入一个固定的勒克斯值，或选择**实体**以使用传感器、数值实体或数值辅助元素作为动态阈值。
Condition passes if:
  description: |
    当以多个实体为目标时，控制结果的合并方式：

    - **任意**：如果至少有一个目标实体满足阈值，则条件通过（默认）。
    - **全部**：仅当所有目标实体都满足阈值时，条件才通过。
For at least:
  description: 读数必须满足阈值多长时间后条件才会通过。默认值为 `0`（立即通过）。
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，将此条件称为 `illuminance.is_value`。一个基本示例如下：

{% example %}
condition: |
  condition: illuminance.is_value
  target:
    entity_id: sensor.office_illuminance
  options:
    threshold:
      type: below
      value:
        number: 200
{% endexample %}

当办公室照度低于 200 lx 时，此条件通过。

要检查环境光是否处于舒适的阅读范围内：

{% example %}
condition: |
  condition: illuminance.is_value
  target:
    entity_id:
      - sensor.office_illuminance
      - sensor.study_illuminance
  options:
    threshold:
      type: between
      value_min:
        number: 300
      value_max:
        number: 750
    behavior: all
{% endexample %}

当两个照度传感器的读数都介于 300 lx 和 750 lx 之间时，此条件通过。

要使用数值辅助元素作为动态阈值，使你无需编辑自动化即可调整：

{% example %}
condition: |
  condition: illuminance.is_value
  target:
    entity_id: sensor.living_room_illuminance
  options:
    threshold:
      type: below
      value:
        entity: input_number.comfort_brightness_threshold
{% endexample %}

### YAML 中的选项

{% options_yaml %}
threshold:
  description: |
    实体必须达到的光照度，条件才会通过：

    - `type: above`（排他）：设置最小值。读数必须严格高于阈值才会通过。提供 `value`，其中包含 `number` 键（勒克斯值）或 `entity` 键。
    - `type: below`（排他）：设置最大值。读数必须严格低于阈值才会通过。提供 `value`，其中包含 `number` 键（勒克斯值）或 `entity` 键。
    - `type: between`（包含）：定义范围。读数必须介于两个边界之间，或等于其中一个边界，才会通过。提供 `value_min` 和 `value_max`，各自包含 `number` 键或 `entity` 键。
    - `type: outside`（排他）：定义范围外。读数必须超出任一边界才会通过。提供 `value_min` 和 `value_max`，各自包含 `number` 键或 `entity` 键。

    对于 `number` 键，使用以勒克斯为单位的值。对于 `entity` 键，使用 `input_number`、`number` 或 `sensor` 实体。该实体必须使用 `lx` 作为其单位。如果它使用不同的单位，或没有单位，条件不会通过。
  required: true
  type: map
behavior:
  description: |
    当以多个实体为目标时，控制结果的合并方式：

    - `any`（默认）：如果至少有一个目标实体满足阈值，则通过。
    - `all`：仅当所有目标实体都满足阈值时才通过。
  required: false
  type: string
  default: any
for:
  description: 读数必须满足阈值多长时间后条件才会通过。接受 `HH:MM:SS` 格式的持续时间字符串。有关所有可接受格式的列表，请参阅[自动化与脚本中的持续时间](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include conditions/targets.md entity_type="illuminance sensor" example="sensor.living_room_illuminance" %}

{% include conditions/behavior.md %}

## 须知

- 目标必须是具有照度设备类别的传感器。
- 照度以勒克斯（lx）为单位测量。作为参考：明亮的办公室约为 500 lx，间接日光为数千 lx，直射阳光可能超过 100,000 lx。
- 数值实体支持适用于阈值，而不适用于被检查的目标。数值实体必须使用照度设备类别。
- 对于二值的光/暗传感器，请改用[检测到光照度](/home-assistant/conditions/illuminance.is_detected/)或[未检测到光照度](/home-assistant/conditions/illuminance.is_not_detected/)。
{% include conditions/unavailable_targets.md %}
- 当你使用传感器作为动态阈值时，其值会在条件运行的那一刻读取。阈值不会被持续跟踪；每次自动化运行时都会重新评估。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：仅在办公室昏暗时打开台灯

当居家办公日程在 09:00 开始时，仅在办公室当前照度低于 200 lx 时打开台灯，这样当日光已经照亮房间时台灯就不会亮起。

- **触发器**：时间：09:00
- **条件**：照度（低于 200 lx）
  - **目标**：办公室照度传感器
- **动作**：打开灯光
  - **目标**：light.desk_lamp

{% details "受环境光约束的台灯 YAML 示例" %}

{% example %}
automation: |
  alias: "Desk lamp on at 09:00 only if office is dark"
  triggers:
    - trigger: time
      at: "09:00:00"
  conditions:
    - condition: illuminance.is_value
      target:
        entity_id: sensor.office_illuminance
      options:
        threshold:
          type: below
          value:
            number: 200
  actions:
    - action: light.turn_on
      target:
        entity_id: light.desk_lamp
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
