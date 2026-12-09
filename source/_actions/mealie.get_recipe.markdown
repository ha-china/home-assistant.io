---
title: 获取食谱
action: mealie.get_recipe
domain: mealie
response: required
description: "通过 ID 或 slug 获取 Mealie 食谱。"
related_actions:
  - mealie.get_recipes
  - mealie.import_recipe
  - mealie.get_mealplan
  - mealie.add_ingredient
---

使用此动作通过 ID 或 slug 从 Mealie 获取食谱。响应中包含该食谱的完整详情和步骤。

{% include actions/ui_header.md %}

要从自动化或脚本中获取食谱：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Mealie: 获取食谱**。
6. 选择要使用的 **Mealie 实例**，并设置食谱的 ID 或 slug。
7. 在 **响应变量** 字段中，输入一个用于存储数据的名称，例如 `recipe`。
8. 选择 **保存**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签，而是由您选择 Mealie 实例。

### 用户界面中的选项

{% options_ui %}
Mealie instance:
  description: 要从中获取食谱的 Mealie 实例。
Recipe ID or slug:
  description: 要获取的食谱的 ID 或 slug。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `mealie.get_recipe`。将结果存储在响应变量中，以便在后续步骤中使用：

{% example %}
action: |
  action: mealie.get_recipe
  data:
    config_entry_id: YOUR_MEALIE_CONFIG_ENTRY_ID
    recipe_id: roasted-tomato-soup
  response_variable: recipe
{% endexample %}

这会获取 slug 为 `roasted-tomato-soup` 的食谱，并将其存储在 `recipe` 响应变量中。

### YAML 中的选项

{% options_yaml %}
config_entry_id:
  description: 要从中获取食谱的 Mealie 配置条目的 ID。
  required: true
  type: string
recipe_id:
  description: 要获取的食谱的 ID 或 slug。
  required: true
  type: string
{% endoptions_yaml %}

## 响应数据

{% include actions/response.md %}

此动作返回所请求食谱的完整详情和步骤。

## 其他须知

- 要查找食谱的 ID 或 slug，请使用 [`mealie.get_recipes`](/home-assistant/actions/mealie.get_recipes/) 动作。

{% include actions/stuck.md %}

{% include actions/related.md %}
