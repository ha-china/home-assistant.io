---
title: 获取购物清单项目
action: mealie.get_shopping_list_items
domain: mealie
response: required
description: "获取 Mealie 购物清单上的项目。"
related_actions:
  - mealie.get_recipes
  - mealie.get_mealplan
---

使用此动作获取 Mealie 购物清单上的项目，包括标签、单位和食材的结构化数据。当您想朗读清单内容或通过通知发送时，这非常实用。

{% include actions/ui_header.md %}

要从自动化或脚本中获取购物清单项目：

1. 进入 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见[目标（Targets）](#targets)），选择您想要读取的 Mealie 购物清单。
6. 在该目标显示的动作中，在 **Mealie** 下，选择 **Get shopping list items**。
7. 在 **Response variable** 字段中，输入一个用于存储数据的名称，例如 `shopping_list`。
8. 选择 **Save**。

### 界面中的选项

此动作在界面中没有额外选项。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `mealie.get_shopping_list_items`。将结果存储在响应变量中，以便在后续步骤中使用：

{% example %}
action: |
  action: mealie.get_shopping_list_items
  target:
    entity_id: todo.mealie_shopping_list
  response_variable: shopping_list
{% endexample %}

这会获取目标购物清单上的项目，并将其存储在 `shopping_list` 响应变量中。

### YAML 中的选项

此动作在 YAML 中没有额外选项。

## 响应数据

{% include actions/response.md %}

此动作返回您指定的每个购物清单上的项目，包括标签、单位和食材的结构化数据。

{% include actions/targets.md domain="todo" %}

## 注意事项

- Mealie 购物清单以待办列表实体（entity）的形式呈现，因此您可以像对待其他待办列表一样指定它们。

{% include actions/stuck.md %}

{% include actions/related.md %}
