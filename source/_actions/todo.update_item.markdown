---
title: "更新待办事项列表项"
action: todo.update_item
domain: todo
description: "更新待办事项列表上的现有项。"
related_actions:
  - todo.get_items
  - todo.add_item
  - todo.remove_item
---

使用此动作更新待办事项列表上的现有项，例如重命名、标记为已完成，或更改截止日期。

{% include actions/ui_header.md %}

要从自动化或脚本中更新待办事项列表项：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见[目标（Targets）](#targets)），选择包含要更新项的待办事项列表。
6. 在该目标显示的动作中，选择 **Update to-do list item**。
7. 设置该项的 **Item name or UID**，以及您想要更改的值。
8. 选择 **Save**。

### 用户界面中的选项

{% options_ui %}
Item name or UID:
  description: 要更新的项的名称。如果有同名项，请改用该项的 UID。您可以通过[获取待办事项列表项](/home-assistant/actions/todo.get_items/)动作找到 UID。
Rename item:
  description: 该项的新名称。
  required: false
Set status:
  description: 该项的新状态，可以是未完成或已完成。
  required: false
Due date:
  description: 该项预计完成的日期。仅适用于支持截止日期的待办事项列表。
  required: false
Due date and time:
  description: 该项预计完成的日期和时间。仅适用于支持截止日期和时间的待办事项列表。
  required: false
Description:
  description: 比名称更详细的项描述。仅适用于支持描述的待办事项列表。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `todo.update_item`。一个基本示例如下：

{% example %}
action: |
  action: todo.update_item
  target:
    entity_id: todo.personal_tasks
  data:
    item: "Submit income tax return"
    status: completed
{% endexample %}

这会将 `todo.personal_tasks` 上名为 Submit income tax return 的项标记为已完成。

### YAML 中的选项

{% options_yaml %}
item:
  description: 要更新的项的名称。如果有同名项，请改用该项的 UID。您可以通过 `todo.get_items` 动作找到 UID。
  required: true
  type: string
rename:
  description: 该项的新名称。
  required: false
  type: string
status:
  description: 该项的新状态，可以是 needs_action 或 completed。
  required: false
  type: string
due_date:
  description: 该项预计完成的日期，例如 2024-04-10。仅适用于支持截止日期的待办事项列表。
  required: false
  type: string
due_datetime:
  description: 该项预计完成的日期和时间，例如 2024-04-10 23:00:00。仅适用于支持截止日期和时间的待办事项列表。
  required: false
  type: string
description:
  description: 比名称更详细的项描述。仅适用于支持描述的待办事项列表。
  required: false
  type: string
{% endoptions_yaml %}

{% include actions/targets.md %}

## 了解更多

- 至少设置一个您想要更改的字段，例如新名称或新状态。
- 您可以设置截止日期或截止日期和时间，但不能同时设置两者。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：在一天结束时将每日任务标记为已完成

在一天结束时，将您清单上的循环任务标记为已完成。

- **触发器**：时间：23:00
- **动作**：Update to-do list item
  - **目标**：Daily checklist
  - **Item name or UID**：Check the mailbox
  - **Set status**：completed

{% details "Show example YAML" %}

{% example %}
automation: |
  alias: "Mark the mailbox task as done at the end of the day"
  triggers:
    - trigger: time
      at: "23:00:00"
  actions:
    - action: todo.update_item
      target:
        entity_id: todo.daily_checklist
      data:
        item: "Check the mailbox"
        status: completed
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
