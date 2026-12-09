---
title: "将购物清单中的所有项目标记为已完成"
action: shopping_list.complete_all
domain: shopping_list
description: "将购物清单中的所有项目标记为已完成。"
related_actions:
  - shopping_list.incomplete_all
  - shopping_list.complete_item
  - shopping_list.clear_completed_items
---

使用此动作可以一次性将购物清单中的所有项目标记为已完成，而不会将它们从清单中移除。一个常见的用法是购物结束后勾选整个清单，稍后再清除。

{% include actions/ui_header.md %}

要在自动化或脚本中完成所有项目：

1. 转到 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 搜索并选择 **Shopping list: Complete all shopping list items**。
6. 选择 **Save**。

### 界面中的选项

此动作没有任何选项。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `shopping_list.complete_all`。它不接受任何选项：

{% example %}
action: |
  action: shopping_list.complete_all
{% endexample %}

### YAML 中的选项

此动作没有任何选项。

## 了解更多

- 项目会保留在清单中。之后若要移除已完成的项目，请使用 [Clear completed shopping list items](/home-assistant/actions/shopping_list.clear_completed_items/)。

{% include actions/stuck.md %}

{% include actions/related.md %}
