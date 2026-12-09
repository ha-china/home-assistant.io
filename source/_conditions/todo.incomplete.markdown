---
title: "未完成的待办事项"
condition: todo.incomplete
domain: todo
description: "测试一个或多个待办列表中未完成待办事项的数量。"
related_conditions:
  - todo.all_completed
---

**未完成的待办事项**条件可帮助您检查某个列表是否还有未完成的工作。您可以测试未完成事项的数量是高于、低于、在某个范围内还是范围外，并利用该结果发送提醒，或在列表达到您想要的状态之前阻止另一个自动化运行。

{% include conditions/ui_header.md %}

要在自动化中使用此条件：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化，或选择 **创建自动化** > **创建新自动化**。
3. 在 **并且如果** 部分，选择 **添加条件**。
4. 选择您要检查的内容。在 **按目标** 下（参见[目标](#targets)），选择您要检查的待办列表。如果该目标解析为一个或多个待办列表，您也可以选择区域、楼层、设备、实体或标签。
5. 在该目标显示的条件中，选择 **未完成的待办事项**。
6. 在 **阈值类型** 下，设置条件所检查的未完成事项数量：
   1. 选择列表应 **高于**、**低于**、**在范围内** 还是 **在范围外** 该阈值。
   2. 选择 **数字** 或 **实体**：
      - **数字**：直接输入固定的事项数量。
      - **实体**：使用 `input_number`、`number` 或 `sensor` 实体作为阈值。
      - 如果使用 **在范围内** 或 **在范围外**，请输入下限和上限两个值。
7. 在 **条件通过条件** 下（参见[行为](#behavior-with-multiple-targets)），选择 **任意** 或 **全部**。
8. 在 **至少持续** 下，设置列表必须保持匹配数量多长时间后条件才通过。保持为零则立即通过。
9. 选择 **保存**。

### UI 中的选项

{% options_ui %}
Threshold type:
  description: 列表的未完成事项数量必须高于、低于、处于或超出该数量。使用 **数字** 表示固定值，或使用 **实体** 从 `input_number`、`number` 或 `sensor` 实体读取阈值。
Condition passes if:
  description: 当目标为多个待办列表时，控制结果的组合方式。选择 **任意** 表示至少有一个目标列表匹配阈值即通过，或选择 **全部** 表示只有所有目标列表都匹配才通过。
For at least:
  description: 目标待办列表必须保持匹配数量多长时间后条件才通过。
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，此条件写作 `todo.incomplete`。一个基本示例如下：

{% example %}
condition: |
  condition: todo.incomplete
  target:
    entity_id: todo.shopping_list
  options:
    threshold:
      type: above
      value:
        number: 3
{% endexample %}

当 `todo.shopping_list` 有超过 3 个未完成事项时，此条件通过。

### YAML 中的选项

{% options_yaml %}
threshold:
  description: |
    列表必须匹配的未完成事项数量，条件才能通过：

    - `above`：设置最小值
    - `below`：设置最大值
    - `between`：定义一个范围
    - `outside`：定义一个范围外区间

    对于 `above` 和 `below`，使用 `value`，其值为 `number` 或 `entity`。对于 `between` 和 `outside`，使用 `value_min` 和 `value_max`，每个值可以是 `number` 或 `entity`。
  required: true
  type: map
behavior:
  description: >
    当目标为多个待办列表时，控制结果的组合方式。
    接受 `all` 或 `any`。
  required: false
  type: string
  default: any
for:
  description: >
    未完成事项数量必须保持在匹配范围内多长时间后条件才通过。
    接受时长格式，例如 `00:10:00` 表示 10 分钟。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include conditions/targets.md %}

{% include conditions/behavior.md %}

## 良好实践

- 此条件检查待办列表实体的当前状态，即未完成事项的数量。
{% include conditions/unavailable_targets.md entities="to-do lists" %}
- 如果您只需要知道列表是否已全部完成，请改用[所有待办事项已完成](/home-assistant/conditions/todo.all_completed/)。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：当购物清单过长时发送提醒

如果购物清单在一周内不断增长，当未完成事项超过五个时，此自动化会发送提醒。

- **触发器**：时间：18:00
- **条件**：未完成的待办事项
  - **目标**：购物清单
- **阈值类型**：高于 5
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

{% details "YAML example for a long shopping list reminder" %}

{% example %}
automation: |
  alias: "Remind me when the shopping list gets long"
  triggers:
    - trigger: time
      at: "18:00:00"
  conditions:
    - condition: todo.incomplete
      target:
        entity_id: todo.shopping_list
      options:
        threshold:
          type: above
          value:
            number: 5
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: >
          Your shopping list has more than 5 incomplete items.
{% endexample %}

{% enddetails %}

### 自动化：当差事列表仍有未完成事项时打开入口灯

如果您希望在出门前有一个视觉提醒，当差事列表仍有 1 到 3 个未完成事项时，此自动化会打开一盏灯。

- **触发器**：时间：07:00
- **条件**：未完成的待办事项
  - **目标**：差事列表
- **阈值类型**：在 1 到 3 范围内
- **动作**：打开灯

{% details "YAML example for an errands reminder light" %}

{% example %}
automation: |
  alias: "Turn on the entry light when errands are still pending"
  triggers:
    - trigger: time
      at: "07:00:00"
  conditions:
    - condition: todo.incomplete
      target:
        entity_id: todo.errands_list
      options:
        threshold:
          type: between
          value_min:
            number: 1
          value_max:
            number: 3
  actions:
    - action: light.turn_on
      target:
        entity_id: light.entryway
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
