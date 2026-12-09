---
title: "待办事项已完成"
trigger: todo.item_completed
domain: todo
description: "当一个或多个待办事项被标记为完成时触发。"
related_triggers:
  - todo.item_added
  - todo.item_removed
---

当你希望在某人在清单上完成任务后运行自动化时，**待办事项已完成**（To-do item completed）触发器非常有用。你可以用它来在夜间锁门、清理已完成的项目，或发送家务已完成的确认通知。

{% include triggers/ui_header.md %}

要在自动化中使用此触发器：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**当**部分，选择**添加触发器**。
4. 选择你想要监控的对象。在**按目标**下（参见[目标](#targets)），选择你想要监视的待办事项清单。如果该目标解析为一个或多个待办事项清单，你也可以选择区域、楼层、设备、实体或标签。
5. 从该目标显示的触发器中，选择**待办事项已完成**。
6. 选择**保存**。

### 界面中的选项

除目标外，此触发器没有其他附加选项。

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `todo.item_completed`。一个基本示例如下：

{% example %}
trigger: |
  trigger: todo.item_completed
  target:
    entity_id: todo.evening_checklist
{% endexample %}

每当 `todo.evening_checklist` 中的项目被标记为完成时，此触发器就会触发。

### YAML 中的选项

除目标外，此触发器没有其他 YAML 选项。

{% include triggers/targets.md custom_trigger_variables="true" %}

### 触发器变量

当触发器响应时，`trigger` 变量包含以下数据：

- `trigger.entity_id`：待办事项清单的实体 ID。
- `trigger.item_ids`：已完成的待办事项的唯一 ID（`uid`）列表。

此触发器不包含待办事项清单的先前状态或新状态。要获取项目的详细信息（例如其摘要），请使用[获取待办事项清单项目](/home-assistant/actions/todo.get_items/)动作，并将**状态**设置为**已完成**，然后通过 `uid` 匹配项目。

有关所有触发器都包含的数据，请参阅[模板中的触发器数据](/home-assistant/docs/automation/trigger-data/#properties-of-all-triggers)。

## 了解更多

- 当项目变为已完成状态时，此触发器会触发。
- 变为 `unavailable` 或 `unknown` 不算作项目完成。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：在最后一个晚间任务完成后锁上前门

如果你使用晚间清单，此自动化可以在最后一个任务被标记为完成后立即锁上前门。

- **触发器**：待办事项已完成
- **目标**：晚间清单
- **条件**：所有待办事项已完成
- **动作**：上锁

{% details "晚间清单完成后锁上前门的 YAML 示例" %}

{% example %}
automation: |
  alias: "Lock the front door after the evening checklist"
  triggers:
    - trigger: todo.item_completed
      target:
        entity_id: todo.evening_checklist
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

### 自动化：每晚清除已完成的家务

如果你想保持家务清单整洁，此自动化可以在有人于晚间较晚时完成任务后，移除已完成的项目。

- **触发器**：待办事项已完成
- **目标**：家务清单
- **条件**：时间在 21:00 之后
- **动作**：移除已完成的待办事项清单项目

{% details "夜间清除已完成家务的 YAML 示例" %}

{% example %}
automation: |
  alias: "Clear completed chores at night"
  triggers:
    - trigger: todo.item_completed
      target:
        entity_id: todo.chore_list
  conditions:
    - condition: time
      after: "21:00:00"
  actions:
    - action: todo.remove_completed_items
      target:
        entity_id: todo.chore_list
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
