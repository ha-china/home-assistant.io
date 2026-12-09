---
title: "将购物清单项标记为未完成"
action: shopping_list.incomplete_item
domain: shopping_list
description: "将购物清单中第一个名称匹配的项标记为未完成。"
related_actions:
  - shopping_list.complete_item
  - shopping_list.incomplete_all
---

使用此动作将已完成的项重新标记为未完成。它会标记第一个名称匹配的项，因此当你需要再次购买已经勾选过的物品时，这个动作非常有用。

{% include actions/ui_header.md %}

要在自动化或脚本中将某个项标记为未完成：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果你正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 搜索并选择 **Shopping list: Incomplete shopping list item**。
6. 输入要标记为未完成的项的 **Name**。
7. 选择 **Save**。

### 界面中的选项

{% options_ui %}
Name:
  description: 要标记为未完成的项的名称。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `shopping_list.incomplete_item`。一个基本示例如下：

{% example %}
action: |
  action: shopping_list.incomplete_item
  data:
    name: "Milk"
{% endexample %}

### YAML 中的选项

{% options_yaml %}
name:
  description: 要标记为未完成的项的名称。
  required: true
  type: string
{% endoptions_yaml %}

## 了解更多

- 这是[将购物清单项标记为已完成](/home-assistant/actions/shopping_list.complete_item/)的对应操作。
- 要一次性将所有项标记为未完成，请使用[将所有购物清单项标记为未完成](/home-assistant/actions/shopping_list.incomplete_all/)。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
