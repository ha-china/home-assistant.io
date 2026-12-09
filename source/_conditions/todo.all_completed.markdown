---
title: "所有待办事项已完成"
condition: todo.all_completed
domain: todo
description: "测试一个或多个待办列表中的所有待办事项是否都已完成。"
related_conditions:
  - todo.incomplete
---

**所有待办事项已完成**（All to-do items completed）条件可帮助你在自动化继续之前检查某个列表是否已全部完成。当你希望只有在清单上的每一项都完成后才执行某些操作时，可以使用它，例如在夜间锁门，或发送一条当天工作已收尾的最终提醒。

{% include conditions/ui_header.md %}

要在自动化中使用此条件：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开一个现有的自动化，或选择 **创建自动化** > **创建新自动化**。
3. 在 **并且如果** 部分，选择 **添加条件**。
4. 选择你要检查的内容。在 **按目标** 下（参见[目标](#targets)），选择你要检查的待办列表。如果某个区域、楼层、设备、实体或标签解析为一个或多个待办列表，你也可以选择它们。
5. 在该目标显示的条件中，选择 **所有待办事项已完成**。
6. 在 **条件通过条件** 下（参见[行为](#behavior-with-multiple-targets)），选择 **任意** 或 **全部**。
7. 在 **至少持续** 下，设置列表必须保持完成状态多长时间条件才通过。保持为零则立即通过。
8. 选择 **保存**。

### 用户界面中的选项

{% options_ui %}
Condition passes if:
  description: 当目标为多个待办列表时，控制结果的组合方式。选择 **任意** 表示只要至少一个目标列表没有未完成项即通过，或选择 **全部** 表示只有当所有目标列表都没有未完成项时才通过。
For at least:
  description: 目标待办列表必须保持完成状态多长时间条件才通过。
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，此条件写作 `todo.all_completed`。一个基本示例如下：

{% example %}
condition: |
  condition: todo.all_completed
  target:
    entity_id: todo.evening_checklist
{% endexample %}

当 `todo.evening_checklist` 没有剩余未完成项时，此条件通过。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: >
    当目标为多个待办列表时，控制结果的组合方式。
    接受 `all` 或 `any`。
  required: false
  type: string
  default: any
for:
  description: >
    待办列表必须保持完成状态多长时间条件才通过。
    接受时长值，例如 `00:10:00` 表示 10 分钟。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include conditions/targets.md %}

{% include conditions/behavior.md %}

## 了解更多

- 当待办列表的状态为 `0` 时，即认为该列表已完成，这意味着没有剩余的未完成项。
{% include conditions/unavailable_targets.md entities="to-do lists" %}
- 如果你想检查某个列表是否仍有特定数量的未完成项，请改用[未完成的待办事项](/home-assistant/conditions/todo.incomplete/)。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：仅在晚间清单完成后才锁前门

如果你为一天结束时保留一份清单，此自动化可确保只有当清单上的所有事项都完成后，前门才会锁上。

- **触发器**：时间：22:00
- **条件**：所有待办事项已完成
  - **目标**：晚间清单
- **动作**：上锁锁具

{% details "清单完成后锁前门的 YAML 示例" %}

{% example %}
automation: |
  alias: "Lock the front door when the evening checklist is done"
  triggers:
    - trigger: time
      at: "22:00:00"
  conditions:
    - condition: todo.all_completed
      target:
        entity_id: todo.evening_checklist
  actions:
    - action: lock.lock
      target:
        entity_id: lock.front_door
{% endexample %}

{% enddetails %}

### 自动化：备餐列表保持完成五分钟后关闭厨房灯

如果你在做饭时使用一份简短的清单，此自动化会在该列表保持完成状态五分钟后关闭提醒灯。

- **触发器**：时间模式：每 5 分钟
- **条件**：所有待办事项已完成
  - **目标**：备餐清单
- **至少持续**：00:05:00
- **动作**：关闭灯

{% details "备餐后关闭提醒灯的 YAML 示例" %}

{% example %}
automation: |
  alias: "Turn off the kitchen reminder light after meal prep"
  triggers:
    - trigger: time_pattern
      minutes: "/5"
  conditions:
    - condition: todo.all_completed
      target:
        entity_id: todo.meal_prep_checklist
      options:
        for: "00:05:00"
  actions:
    - action: light.turn_off
      target:
        entity_id: light.kitchen_reminder
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
