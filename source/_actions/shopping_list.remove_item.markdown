---
title: "移除购物清单项目"
action: shopping_list.remove_item
domain: shopping_list
description: "从购物清单中移除第一个名称匹配的项目。"
related_actions:
  - shopping_list.add_item
  - shopping_list.complete_item
  - shopping_list.clear_completed_items
---

使用此动作从您的购物清单中移除一个项目。它会移除第一个名称匹配的项目，因此当您不再需要某样东西时，可以方便地将其从清单中移除。

{% include actions/ui_header.md %}

要从自动化（automation）或脚本（script）中移除一个项目：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器（trigger）。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 搜索并选择 **Shopping list: Remove shopping list item**。
6. 输入要移除项目的 **Name**。
7. 选择 **Save**。

### 界面中的选项

{% options_ui %}
Name:
  description: 要移除项目的名称。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `shopping_list.remove_item`。一个基本示例如下：

{% example %}
action: |
  action: shopping_list.remove_item
  data:
    name: "Milk"
{% endexample %}

### YAML 中的选项

{% options_yaml %}
name:
  description: 要移除项目的名称。
  required: true
  type: string
{% endoptions_yaml %}

## 了解更多

- 如果有多个项目具有相同的名称，则只会移除第一个匹配的项目。
- 要将项目从清单中移除但保留其记录，请改用 [Complete shopping list item](/home-assistant/actions/shopping_list.complete_item/)。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
