---
title: "添加购物清单项目"
action: shopping_list.add_item
domain: shopping_list
description: "将一个项目添加到购物清单。"
related_actions:
  - shopping_list.remove_item
  - shopping_list.complete_item
  - shopping_list.clear_completed_items
---

使用此动作（action）向您的购物清单添加项目。一个常见的用途是当 Home Assistant 检测到您的物品不足时自动添加，例如当设备报告电量低时将电池添加到清单中。

{% include actions/ui_header.md %}

要从自动化（automation）或脚本（script）中添加项目：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加触发器（trigger）。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 搜索并选择 **Shopping list: Add shopping list item**。
6. 输入要添加项目的 **Name**。
7. 选择 **Save**。

### 界面中的选项

{% options_ui %}
Name:
  description: 要添加项目的名称。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `shopping_list.add_item`。一个基本示例如下：

{% example %}
action: |
  action: shopping_list.add_item
  data:
    name: "Milk"
{% endexample %}

### YAML 中的选项

{% options_yaml %}
name:
  description: 要添加项目的名称。
  required: true
  type: string
{% endoptions_yaml %}

## 值得了解

- 该项目会被添加到此集成（integration）提供的唯一购物清单中。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：当设备电量不足时添加电池

当设备报告电量低时，自动将电池添加到您的购物清单中。

- **Trigger**: Numeric state crossed threshold
  - **Entity**: Remote battery
  - **Below**: `10`
- **Action**: Shopping list: Add shopping list item
  - **Name**: `Batteries`

{% details "Show example YAML" %}

{% example %}
automation: |
  alias: "Buy batteries when the remote is low"
  triggers:
    - trigger: numeric_state
      entity_id: sensor.remote_battery
      below: 10
  actions:
    - action: shopping_list.add_item
      data:
        name: "Batteries"
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
