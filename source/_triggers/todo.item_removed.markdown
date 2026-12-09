---
title: "待办事项已移除"
trigger: todo.item_removed
domain: todo
description: "当一个或多个待办事项从列表中移除时触发。"
related_triggers:
  - todo.item_added
  - todo.item_completed
---

当你希望 Home Assistant 在某个事项从列表中消失后做出反应时，**待办事项已移除**触发器（trigger）非常有用。你可以用它来通知某人、刷新相关的例行任务，或让另一个系统与你的待办事项列表保持同步。

{% include triggers/ui_header.md %}

要在自动化（automation）中使用此触发器：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化，或选择 **创建自动化** > **创建新自动化**。
3. 在 **当** 部分，选择 **添加触发器**。
4. 选择你想要监控的对象。在 **按目标** 下（参见[目标](#targets)），选择你想要关注的待办事项列表。如果该目标解析为一个或多个待办事项列表，你也可以选择区域、楼层、设备、实体（entity）或标签。
5. 从该目标显示的触发器中，选择 **待办事项已移除**。
6. 选择 **保存**。

### 界面中的选项

除目标之外，此触发器没有其他附加选项。

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `todo.item_removed`。一个基本示例如下：

{% example %}
trigger: |
  trigger: todo.item_removed
  target:
    entity_id: todo.shopping_list
{% endexample %}

每当有事项从 `todo.shopping_list` 中移除时，它都会触发。

### YAML 中的选项

除目标之外，此触发器没有其他 YAML 选项。

{% include triggers/targets.md custom_trigger_variables="true" %}

### 触发器变量

当触发器做出反应时，`trigger` 变量包含以下数据：

- `trigger.entity_id`：待办事项列表的实体 ID。
- `trigger.item_ids`：被移除的待办事项的唯一 ID（`uid`）列表。

此触发器不包含待办事项列表的先前状态或新状态。被移除的事项已不在列表中，因此只有它们的 ID 可用。

有关所有触发器都包含的数据，请参阅[模板中的触发器数据](/home-assistant/docs/automation/trigger-data/#properties-of-all-triggers)。

## 背景知识

- 此触发器在 Home Assistant 从目标待办事项列表中移除一个或多个事项之后触发。
- 状态变为 `unavailable` 或 `unknown` 不算作事项被移除。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：当购物事项被移除时通知全家人

如果你使用共享购物清单，此自动化可以让每个人知道某个事项已被移除，这通常意味着它已经被买好了。

- **触发器**：待办事项已移除
- **目标**：购物清单
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

{% details "购物事项移除通知的 YAML 示例" %}

{% example %}
automation: |
  alias: "Notify me when a shopping item is removed"
  triggers:
    - trigger: todo.item_removed
      target:
        entity_id: todo.shopping_list
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: >
          An item was removed from the shopping list.
{% endexample %}

{% enddetails %}

### 自动化：当事项从差事列表中移除时关闭提醒灯

如果你用一盏灯来提醒还有差事未完成，此自动化会在某个事项从列表中移除后将其关闭。

- **触发器**：待办事项已移除
- **目标**：差事列表
- **动作**：关闭灯

{% details "关闭提醒灯的 YAML 示例" %}

{% example %}
automation: |
  alias: "Turn off the errands reminder light"
  triggers:
    - trigger: todo.item_removed
      target:
        entity_id: todo.errands_list
  actions:
    - action: light.turn_off
      target:
        entity_id: light.hallway_reminder
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
