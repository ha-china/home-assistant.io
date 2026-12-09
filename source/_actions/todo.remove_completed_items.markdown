---
title: "移除已完成的待办事项"
action: todo.remove_completed_items
domain: todo
description: "从待办列表中移除所有已完成的条目。"
related_actions:
  - todo.remove_item
  - todo.get_items
---

使用此动作可一次性移除待办列表中所有已完成的条目，例如在购物归来后清理您的购物清单。

{% include actions/ui_header.md %}

要在自动化或脚本中移除已完成的待办事项：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见[目标（Targets）](#targets)），选择您想要清理的待办列表。
6. 在该目标显示的动作中，选择 **Remove completed to-do list items**。
7. 选择 **Save**。

### 界面中的选项

此动作除目标外没有其他附加选项。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `todo.remove_completed_items`。一个基本示例如下：

{% example %}
action: |
  action: todo.remove_completed_items
  target:
    entity_id: todo.personal_tasks
{% endexample %}

这将从 `todo.personal_tasks` 中移除所有已完成的条目。

### YAML 中的选项

此动作除目标外没有其他附加 YAML 选项。

{% include actions/targets.md %}

## 了解更多

- 要按名称或 UID 移除单个条目，请改用[移除待办列表条目](/home-assistant/actions/todo.remove_item/)。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：到家后清空购物清单

当您从商店回到家时，清空所有您已经买到的物品。

- **触发器**：进入地理区域（Zone）
  - **目标**：我
  - **地理区域**：Home
- **动作**：移除已完成的待办事项
  - **目标**：购物清单

{% details "Show example YAML" %}

{% example %}
automation: |
  alias: "Clear completed shopping items when arriving home"
  triggers:
    - trigger: zone.entered
      target:
        entity_id: person.me
      options:
        zone: zone.home
  actions:
    - action: todo.remove_completed_items
      target:
        entity_id: todo.shopping_list
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
