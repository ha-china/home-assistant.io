---
title: "计数器值"
condition: counter.is_value
domain: counter
description: "测试一个或多个计数器的值。"
---

当一个计数器 {% term helper %} 与你定义的阈值匹配时，**计数器值**条件通过。
你可以检查计数器是高于、低于、处于某个值范围内，还是超出该范围。
当你希望自动化仅在计数保持在某个限制以下、达到目标，或处于你设置的范围内时才继续运行时，可以使用此条件。

{% include conditions/ui_header.md %}

要在自动化中使用此条件：

1. 转到 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**并且如果**部分中，选择**添加条件**。
4. 选择要检查的内容。在**按目标**下（参见[目标](#targets)），选择要检查的计数器辅助元素。你还可以选择区域、楼层、设备或标签。
5. 从为该目标显示的条件中，选择**计数器值**。
6. 在**阈值类型**下，设置应如何检查该值：
   1. 选择值必须是**高于**、**低于**、**在范围内**还是**超出范围**。
   2. 选择**数字**或**实体**：
      - **数字**：直接输入固定数字。
      - **实体**：使用 `counter`、`input_number` 或 `number` 实体作为阈值。
      - 对于**在范围内**或**超出范围**，你需要同时提供下限和上限的值或实体。
      - 如果你还没有辅助元素，请先单独创建一个 {% term helper %}，然后再在此处使用。
7. 在**条件通过如果**下（参见[行为](#behavior-with-multiple-targets)），选择**任意**或**全部**。
8. 在**至少持续**下，设置计数器必须在所选阈值内保持多长时间，条件才会通过。
9. 选择**保存**。

### UI 中的选项

{% options_ui %}
阈值类型:
  description: |
    计数器必须满足的值，条件才会通过。**高于**和**低于**是排他的：计数器值等于阈值时不会通过。**在范围内**包含两个边界：计数器值等于任一边界时都会通过。**超出范围**排除两个边界：计数器值等于任一边界时不会通过。选择**数字**以使用固定值，或选择**实体**以使用 `counter`、`input_number` 或 `number` 实体的当前值。
条件通过如果:
  description: 当目标为多个计数器时，控制结果如何组合。选择**任意**，只要至少有一个目标计数器匹配即可通过；选择**全部**，则仅当所有目标计数器都匹配时才通过。默认为**任意**。
至少持续:
  description: 计数器必须在所选阈值内保持多长时间，条件才会通过。默认为 `00:00:00`，因此条件会立即通过。
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，将此条件称为 `counter.is_value`。基本示例如下：

{% example %}
condition: |
  condition: counter.is_value
  target:
    entity_id: counter.exercise_breaks
  options:
    threshold:
      type: below
      value:
        number: 5
{% endexample %}

当 `counter.exercise_breaks` 低于 `5` 时，此条件通过。

要将计数器与另一个实体进行比较：

{% example %}
condition: |
  condition: counter.is_value
  target:
    entity_id: counter.water_reminders
  options:
    threshold:
      type: above
      value:
        entity: input_number.water_reminder_limit
{% endexample %}

当 `counter.water_reminders` 高于 `input_number.water_reminder_limit` 的当前值时，此条件通过。

要检查计数器是否保持在某个范围内：

{% example %}
condition: |
  condition: counter.is_value
  target:
    entity_id: counter.daily_check_ins
  options:
    threshold:
      type: between
      value_min:
        number: 2
      value_max:
        number: 4
{% endexample %}

当 `counter.daily_check_ins` 介于 `2` 和 `4` 之间时，此条件通过。

### YAML 中的选项

{% options_yaml %}
threshold:
  description: |
    计数器必须满足的值，条件才会通过：

    - `type: above`（不包含边界）：设置最小值。计数器值必须严格高于阈值才能通过。
    - `type: below`（不包含边界）：设置最大值。计数器值必须严格低于阈值才能通过。
    - `type: between`（包含边界）：定义范围。计数器值必须位于两个边界之间，或等于其中一个边界，才能通过。
    - `type: outside`（不包含边界）：定义范围外。计数器值必须超出任一边界才能通过。

    对于 `type: above` 和 `type: below`，使用 `value`，并搭配 `number` 或 `entity`。对于 `type: between` 和 `type: outside`，使用 `value_min` 和 `value_max`，每个都搭配 `number` 或 `entity`。实体可以来自 `counter`、`input_number` 或 `number` 域。例如：

    ```yaml
    threshold:
      type: between
      value_min:
        entity: input_number.break_goal_min
      value_max:
        number: 6
    ```

    当你使用实体时，会在评估条件时读取该实体的当前值。
  required: true
  type: map
behavior:
  description: 当目标为多个计数器时，控制结果如何组合。接受 `all` 或 `any`。
  required: false
  type: string
  default: any
for:
  description: 计数器必须在所选阈值内保持多长时间，条件才会通过。接受类似 `00:05:00` 的持续时间字符串，表示五分钟。有关所有可接受格式的列表，请参阅[自动化和脚本中的持续时间](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include conditions/targets.md %}

{% include conditions/behavior.md %}

## 须知

{% include conditions/unavailable_targets.md entities="counters" %}
- 如果计数器在**至少持续**时间结束前离开所选阈值，计时器会重置。
- 当你使用实体作为阈值时，Home Assistant 每次检查条件都会读取该实体的当前值。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：达到每日目标后停止递增休息计数器

如果你使用计数器辅助元素跟踪短暂的运动休息，此条件可以在达到每日目标后停止计数。

- **触发器**：状态变化
  - **实体**：运动休息完成按钮辅助元素
- **条件**：计数器值
  - **目标**：运动休息计数器
  - **阈值类型**：低于 5
- **动作**：递增计数器

{% details "YAML example for limiting a daily break counter" %}

{% example %}
automation: |
  alias: "Increment the break counter only while it is below the daily goal"
  triggers:
    - trigger: state
      entity_id: input_button.exercise_break_done
  conditions:
    - condition: counter.is_value
      target:
        entity_id: counter.exercise_breaks
      options:
        threshold:
          type: below
          value:
            number: 5
  actions:
    - action: counter.increment
      target:
        entity_id: counter.exercise_breaks
{% endexample %}

{% enddetails %}

### 自动化：仅在提醒计数器处于范围内时运行睡前脚本

如果你已为晚间任务创建脚本和计数器辅助元素，可以仅在计数器保持在所选范围内时运行该脚本。

- **触发器**：时间
  - **时间**：`21:00`
- **条件**：计数器值
  - **目标**：晚间提醒计数器
  - **阈值类型**：在 1 到 3 范围内
- **动作**：打开脚本

{% details "YAML example for a counter-based bedtime script" %}

{% example %}
automation: |
  alias: "Run the bedtime script while the reminder counter is in range"
  triggers:
    - trigger: time
      at: "21:00:00"
  conditions:
    - condition: counter.is_value
      target:
        entity_id: counter.evening_reminders
      options:
        threshold:
          type: between
          value_min:
            number: 1
          value_max:
            number: 3
  actions:
    - action: script.turn_on
      target:
        entity_id: script.bedtime_checklist
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
