---
title: 解析食材
action: mealie.parse_ingredient
domain: mealie
response: required
description: "解析来自 Mealie 的食材，尝试匹配食品项目、数量和单位。"
related_actions:
  - mealie.add_ingredient
  - mealie.get_recipe
  - mealie.get_shopping_list_items
  - todo.add_item
---

使用此动作解析来自 Mealie 的食材，使用选项中设置的识别方法，尝试在您的食品项目中找到匹配项并识别数量和单位。

{% include actions/ui_header.md %}

要从自动化或脚本中解析食材：

1. 转到 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器。它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中，搜索并选择 **Mealie: Parse ingredient**。
6. 选择您要使用的 **Mealie 实例**，并输入您要解析的食材，例如 `1 kg bananas`。
7. 在 **响应变量** 字段中，输入一个名称来存储数据，例如 `ingredient`。
8. 选择 **保存**。

### UI 中的选项

{% options_ui %}
Mealie instance:
  description: 用于解析食材的 Mealie 实例。
Ingredient:
  description: 要在您的食品项目中查找匹配项并识别数量和单位的食材。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作称为 `mealie.parse_ingredient`。将结果存储在响应变量中，以便您可以在后续步骤中使用它：

{% example %}
action: |
  action: mealie.parse_ingredient
  data:
    config_entry_id: YOUR_MEALIE_CONFIG_ENTRY_ID
    ingredient: "1 kg bananas"
  response_variable: ingredient
{% endexample %}

这将解析与 `1 kg bananas` 匹配的食品、单位和数量，并附带匹配准确度的置信度评分，然后将其存储在 `ingredient` 响应变量中。

### YAML 中的选项

{% options_yaml %}
config_entry_id:
  description: 用于解析食材的 Mealie 配置条目的 ID。
  required: true
  type: string
ingredient:
  description: 要在您的食品项目中查找匹配项并识别数量和单位的食材。
  required: true
  type: string
{% endoptions_yaml %}

## 响应数据

{% include actions/response.md %}

此动作返回解析后的食材、Mealie 对匹配的置信度，以及您发送的文本。最有用的键包括：
- `input`：您发送的文本，例如 `1 kg bananas`。
- `ingredient.quantity`：数量，例如 `1.0`。
- `ingredient.unit.name`：单位，例如 `kg`。
- `ingredient.food.name`：匹配的食品，例如 `bananas`。
- `ingredient.display`：Mealie 显示的完整食材。
- `confidence.average`：Mealie 对匹配的置信度，范围从 `0` 到 `1`。
- `confidence.acceptable_confidence`：如果置信度足够高，Mealie 待办事项列表会将该项目作为食品而不是备注添加，则为 `true`。

## 了解更多

- 此动作使用 Mealie 集成选项中设置的 **识别方法**。
- `acceptable_confidence` 使用与 Mealie 待办事项列表相同的检查。当 **识别新项目中的食品** 开启时，只有当 `acceptable_confidence` 为 `true` 时，项目才会作为带有单独数量和单位的食品添加。否则，它将作为备注添加。
- 如果 Mealie 完全无法解析文本，此动作将失败并显示消息“Mealie could not parse the ingredient.”。

{% include actions/stuck.md %}

{% include actions/related.md %}
