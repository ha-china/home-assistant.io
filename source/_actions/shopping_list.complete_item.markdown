---
title: "完成购物清单项目"
action: shopping_list.complete_item
domain: shopping_list
description: "将购物清单中所有名称匹配的未完成项目标记为已完成。"
related_actions:
  - shopping_list.incomplete_item
  - shopping_list.complete_all
  - shopping_list.clear_completed_items
---

使用此动作可以将项目标记为已完成，而不会将其从清单中移除。它会标记所有名称匹配的项目，因此当你把某样东西放进购物篮时可以将其勾选为完成，同时将其保留在清单中以备下次使用。已经标记为已完成的项目不会被更新。

{% include actions/ui_header.md %}

要在自动化或脚本中完成一个项目：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 搜索并选择 **购物清单：完成购物清单项目**。
6. 输入要标记为已完成的项目 **名称**。
7. 选择 **保存**。

### 界面中的选项

{% options_ui %}
Name:
  description: 要标记为已完成的项目名称。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `shopping_list.complete_item`。一个基本示例如下：

{% example %}
action: |
  action: shopping_list.complete_item
  data:
    name: "Milk"
{% endexample %}

### YAML 中的选项

{% options_yaml %}
name:
  description: 要标记为已完成的项目名称。
  required: true
  type: string
{% endoptions_yaml %}

## 了解更多

- 此动作会将项目保留在清单中。如果要将其移除，请使用 [移除购物清单项目](/home-assistant/actions/shopping_list.remove_item/)。
- 要一次性清除所有已完成的项目，请使用 [清除已完成的购物清单项目](/home-assistant/actions/shopping_list.clear_completed_items/)。
- 此动作会触发一个 [`shopping_list_updated` 事件](/home-assistant/integrations/shopping_list/#using-in-automations)，其 `action` 属性设置为 `complete`。
  其他所有修改特定项目状态的动作则使用 `update` 作为 `action` 值。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
