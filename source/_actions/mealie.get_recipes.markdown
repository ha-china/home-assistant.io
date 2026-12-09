---
title: 获取食谱
action: mealie.get_recipes
domain: mealie
response: required
description: "在 Mealie 中搜索与您的搜索词匹配的食谱。"
related_actions:
  - mealie.get_recipe
  - mealie.import_recipe
  - mealie.get_mealplan
---

使用此动作可获取与您的搜索词匹配的食谱列表。您可以用它来查找食谱 ID 或 slug。响应中包含每个食谱的简要描述。要查看某个食谱的完整详情和步骤，请随后使用 [`mealie.get_recipe`](/home-assistant/actions/mealie.get_recipe/) 动作。

{% include actions/ui_header.md %}

要在自动化或脚本中搜索食谱：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Mealie: 获取食谱**。
6. 选择要使用的 **Mealie 实例**，并填写所需的选项。
7. 在 **响应变量** 字段中，输入一个用于存储数据的名称，例如 `recipes`。
8. 选择 **保存**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签，而是由您选择 Mealie 实例。

### 用户界面中的选项

{% options_ui %}
Mealie instance:
  description: 要搜索的 Mealie 实例。
Search terms:
  description: 用于搜索食谱所有属性的搜索词。
  required: false
Result limit:
  description: 返回食谱的最大数量。默认为 10。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `mealie.get_recipes`。请将结果存储在响应变量中，以便在后续步骤中使用：

{% example %}
action: |
  action: mealie.get_recipes
  data:
    config_entry_id: YOUR_MEALIE_CONFIG_ENTRY_ID
    search_terms: tomato soup
    result_limit: 5
  response_variable: recipes
{% endexample %}

这将返回最多五个与 "tomato soup" 匹配的食谱，并将它们存储在 `recipes` 响应变量中。

### YAML 中的选项

{% options_yaml %}
config_entry_id:
  description: 要搜索的 Mealie 配置条目的 ID。
  required: true
  type: string
search_terms:
  description: 用于搜索食谱所有属性的搜索词。
  required: false
  type: string
result_limit:
  description: 返回食谱的最大数量。
  required: false
  type: integer
  default: 10
{% endoptions_yaml %}

## 响应数据

{% include actions/response.md %}

此动作返回与搜索匹配的食谱列表，每个食谱都带有简要描述。使用响应中的食谱 ID 或 slug 配合 [`mealie.get_recipe`](/home-assistant/actions/mealie.get_recipe/) 动作即可获取完整详情。

## 其他须知

- 搜索行为取决于 Mealie 所使用的后端。使用 PostgreSQL 后端时，搜索是模糊搜索；否则为字面搜索。更多信息请参阅 [Mealie 文档](https://docs.mealie.io/documentation/getting-started/faq/#what-is-fuzzy-search-and-how-do-i-use-it)。

{% include actions/stuck.md %}

{% include actions/related.md %}
