---
title: "清除购物清单中已完成的条目"
action: shopping_list.clear_completed_items
domain: shopping_list
description: "从购物清单中移除已完成的条目。"
related_actions:
  - shopping_list.complete_item
  - shopping_list.complete_all
---

使用此动作从购物清单中移除所有已完成的条目，只保留您仍然需要的条目。一个常见的用法是在购物结束后自动整理清单。

{% include actions/ui_header.md %}

要在自动化或脚本中清除已完成的条目：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 搜索并选择 **Shopping list: Clear completed shopping list items**。
6. 选择 **Save**。

### 界面中的选项

此动作没有选项。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `shopping_list.clear_completed_items`。它不接受任何选项：

{% example %}
action: |
  action: shopping_list.clear_completed_items
{% endexample %}

### YAML 中的选项

此动作没有选项。

{% include actions/more_examples.md %}

### 自动化：离开商店时清理清单

当您一离开超市，就清除您已勾选的条目，让清单为下次购物做好准备。

- **触发器**：离开地理区域（zone）
  - **目标**：我
  - **地理区域（zone）**：Supermarket
- **动作**：Shopping list: Clear completed shopping list items

{% details "Show example YAML" %}

{% example %}
automation: |
  alias: "Tidy shopping list after shopping"
  triggers:
    - trigger: zone.left
      target:
        entity_id: person.me
      options:
        zone: zone.supermarket
  actions:
    - action: shopping_list.clear_completed_items
{% endexample %}

{% enddetails %}

## 需要了解

- 只会移除已完成的条目。您尚未勾选的条目会保留在清单上。

{% include actions/stuck.md %}

{% include actions/related.md %}
