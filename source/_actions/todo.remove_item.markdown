---
title: "移除待办列表项"
action: todo.remove_item
domain: todo
description: "从待办列表中移除一个项目。"
related_actions:
  - todo.get_items
  - todo.remove_completed_items
  - todo.update_item
---

使用此操作可以通过名称或 UID 从待办列表中移除一个项目。

{% include actions/ui_header.md %}

要从自动化或脚本中移除待办列表项：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择您想要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择包含您要移除项目的待办列表。
6. 在该目标显示的动作中，选择 **移除待办列表项**。
7. 设置您要移除项目的 **项目名称或 UID**。
8. 选择 **保存**。

### UI 中的选项

{% options_ui %}
Item name or UID:
  description: 要移除项目的名称。如果存在同名项目，请改用该项目的 UID。您可以通过[获取待办列表项目](/home-assistant/actions/todo.get_items/)操作找到 UID。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此操作引用为 `todo.remove_item`。一个基本示例如下：

{% example %}
action: |
  action: todo.remove_item
  target:
    entity_id: todo.personal_tasks
  data:
    item: "Submit income tax return"
{% endexample %}

这将从 `todo.personal_tasks` 中移除名为 Submit income tax return 的项目。

### YAML 中的选项

{% options_yaml %}
item:
  description: 要移除项目的名称。如果存在同名项目，请改用该项目的 UID。您可以通过 `todo.get_items` 操作找到 UID。
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/targets.md %}

## 了解更多

- 要一次性移除所有已完成的项目，请改用[移除已完成的待办列表项目](/home-assistant/actions/todo.remove_completed_items/)。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：客人离开时清理临时任务

当您的客人离开时，从家庭列表中移除一个临时任务。

- **触发器**：状态改变
  - **实体**：访客模式辅助元素
  - **到**：关闭
- **动作**：移除待办列表项
  - **目标**：家庭列表
  - **项目名称或 UID**：准备客房

{% details "显示示例 YAML" %}

{% example %}
automation: |
  alias: "Remove the guest room task when guests leave"
  triggers:
    - trigger: state
      entity_id: input_boolean.guest_mode
      to: "off"
  actions:
    - action: todo.remove_item
      target:
        entity_id: todo.household_list
      data:
        item: "Prepare guest room"
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
