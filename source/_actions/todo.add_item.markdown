---
title: "添加待办列表项"
action: todo.add_item
domain: todo
description: "向待办列表添加一个新项目。"
related_actions:
  - todo.get_items
  - todo.update_item
  - todo.remove_item
---

使用此动作向待办列表添加一个新项目，例如通过自动化将某项内容添加到您的购物清单中。

{% include actions/ui_header.md %}

要通过自动化或脚本添加待办列表项：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见[目标（Targets）](#targets)），选择您想要添加到的待办列表。
6. 在该目标显示的动作中，选择 **Add to-do list item**。
7. 设置 **Item name** 以及您想要的任何其他选项。
8. 选择 **Save**。

### 用户界面中的选项

{% options_ui %}
Item name:
  description: 待办项目的名称。
Due date:
  description: 预期完成该项目的日期。仅适用于支持截止日期的待办列表。
  required: false
Due date and time:
  description: 预期完成该项目的日期和时间。仅适用于支持截止日期和时间的待办列表。
  required: false
Description:
  description: 比名称更详细的项目描述。仅适用于支持描述的待办列表。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `todo.add_item`。一个基本示例如下：

{% example %}
action: |
  action: todo.add_item
  target:
    entity_id: todo.personal_tasks
  data:
    item: "Submit income tax return"
    due_date: "2024-04-10"
    description: "Collect all the documents and submit the final return."
{% endexample %}

这会向 `todo.personal_tasks` 添加一个带有截止日期和描述的项目。

### YAML 中的选项

{% options_yaml %}
item:
  description: 待办项目的名称。
  required: true
  type: string
due_date:
  description: 预期完成该项目的日期，例如 2024-04-10。仅适用于支持截止日期的待办列表。
  required: false
  type: string
due_datetime:
  description: 预期完成该项目的日期和时间，例如 2024-04-10 23:00:00。仅适用于支持截止日期和时间的待办列表。
  required: false
  type: string
description:
  description: 比名称更详细的项目描述。仅适用于支持描述的待办列表。
  required: false
  type: string
{% endoptions_yaml %}

{% include actions/targets.md %}

## 温馨提示

- 您可以设置截止日期或截止日期和时间，但不能同时设置两者。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：离开公司时向您的列表添加提醒

当您离开公司时，向您的购物清单添加一个购买食品杂货的提醒。

- **触发器**：离开地理位�置区域（Zone left）
  - **目标**：我
  - **地理位置区域**：公司
- **动作**：添加待办列表项
  - **目标**：购物清单
  - **项目名称**：购买食品杂货

{% details "Show example YAML" %}

{% example %}
automation: |
  alias: "Add a groceries reminder when leaving work"
  triggers:
    - trigger: zone.left
      target:
        entity_id: person.me
      options:
        zone: zone.work
  actions:
    - action: todo.add_item
      target:
        entity_id: todo.shopping_list
      data:
        item: "Pick up groceries"
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
