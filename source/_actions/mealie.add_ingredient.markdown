---
title: 添加食材
action: mealie.add_ingredient
domain: mealie
description: "向 Mealie 添加一种食材。"
related_actions:
  - mealie.get_recipe
  - mealie.get_shopping_list_items
  - mealie.parse_ingredient
  - todo.add_item
---

使用此动作向 Mealie 添加食材。

{% include actions/ui_header.md %}

要从自动化或脚本中添加食材：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择您要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择您要添加食材的 Mealie 购物清单。
6. 在该目标显示的动作中，在 **Mealie** 下，选择 **添加食材**。
7. 输入您要添加的食材。您可以提供来自 [`Get recipe`](/home-assistant/actions/mealie.get_recipe/) 或 [`Parse ingredient`](/home-assistant/actions/mealie.parse_ingredient/) 动作响应中的 **食材 ID** 和 **单位 ID**，或仅提供备注。
8. 选择 **保存**。

### 界面中的选项

{% options_ui %}
Food ID:
  description: 要添加的食材 ID。如果省略，则必须添加备注。
  required: false
Note:
  description: 要添加的备注。如果省略，则必须添加食材 ID。
  required: false
Unit ID:
  description: 要添加的单位 ID。如果省略，则不会添加单位。
  required: false
Quantity:
  description: 要添加的数量。如果省略，数量将设置为 0。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `mealie.add_ingredient`。

{% example %}
action: |
  action: mealie.add_ingredient
  target:
    entity_id: todo.YOUR_MEALIE_SHOPPING_LIST
  data:
    food_id: "A_VALID_FOOD_ID"
    unit_id: "A_VALID_UNIT_ID"
    quantity: 2
    note: "Good brand"
{% endexample %}

这会将食材、备注、单位和数量添加到购物清单。如果食材 ID 或单位 ID 无效，将引发错误。

### YAML 中的选项

{% options_yaml %}
food_id:
  description: 要添加的 Mealie 食材 ID。如果未提供备注，则为必填。
  required: false
  type: string
unit_id:
  description: 用于数量的 Mealie 单位 ID。
  required: false
  type: string
quantity:
  description: 食材的数量。如果省略，默认为 0。
  required: false
  type: float
note:
  description: 食材的备注。如果未提供食材 ID，则为必填。
  required: false
  type: string
{% endoptions_yaml %}

{% include actions/targets.md domain="todo" %}

## 须知

- 如果食材 ID 或单位 ID 在 Mealie 中无效，动作将失败并显示消息 "An error occurred adding an item to YOUR_GROCERY_LIST."
- 如果既未指定食材 ID 也未指定备注，动作将失败并显示消息 "Provide a food ID or a note to add an ingredient."

{% include actions/stuck.md %}

{% include actions/related.md %}
